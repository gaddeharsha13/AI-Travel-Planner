import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily/safely
  const getGeminiAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not configured in process.env");
    }
    return new GoogleGenAI({
      apiKey: apiKey || "dummy-key-fallback",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  const itinerarySchema = {
    type: Type.OBJECT,
    properties: {
      destination: { type: Type.STRING, description: "Formatted destination name, e.g. Tokyo, Japan" },
      dateRange: { type: Type.STRING, description: "Estimated date range or duration label, e.g. Oct 12–16 or 5 Days" },
      budget: { type: Type.STRING, description: "Budget indicator, e.g. $, $$, or $$$" },
      vibe: { type: Type.STRING, description: "Trip vibe, e.g. Relaxed, Cultural, Foodie, Adventure" },
      summaryNote: { type: Type.STRING, description: "An insightful AI curation note capturing the spirit of slow travel in this city." },
      days: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            dayNumber: { type: Type.INTEGER, description: "Day number starting at 1" },
            title: { type: Type.STRING, description: "Evocative theme for the day, e.g. Historic Asakusa & Neon Nights" },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING, description: "Time of day, e.g. 09:00 AM" },
                  duration: { type: Type.STRING, description: "Duration, e.g. 2.5 hrs" },
                  title: { type: Type.STRING, description: "Name of place or activity" },
                  description: { type: Type.STRING, description: "2-3 sentences of evocative, editorial travel advice and context." },
                  category: { type: Type.STRING, description: "Primary category: Culture, Dining, Nature, Adventure, Shopping, Wellness, or Nightlife" },
                  tags: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "2-3 short tags, e.g. ['Culture', 'Free'] or ['Dining', '$$$']"
                  },
                  imageQuery: { type: Type.STRING, description: "A specific search phrase for high quality photography of this venue/activity" }
                },
                required: ["time", "duration", "title", "description", "category", "tags"]
              }
            }
          },
          required: ["dayNumber", "title", "activities"]
        }
      }
    },
    required: ["destination", "dateRange", "budget", "vibe", "summaryNote", "days"]
  };

  // API Endpoint: Generate Itinerary
  app.post("/api/generate-itinerary", async (req, res) => {
    try {
      const { destination, days = 3, budget = "$$", vibe = "Relaxed", dateRange } = req.body;

      if (!destination || !destination.trim()) {
        return res.status(400).json({ error: "Destination is required" });
      }

      const promptText = `Create a ${days}-day travel itinerary for ${destination} with a ${budget} budget. Trip vibe: ${vibe}. Format it as a day-by-day plan with morning, afternoon, and evening activities. Include specific authentic places, culinary highlights, and a thoughtful AI curation note about slow travel in ${destination}.`;

      const ai = getGeminiAI();

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction: "You are Warm Horizon's lead AI travel curator, specializing in luxury, slow travel and editorial travel guides. Provide authentic, highly specific local recommendations for each day, thoughtfully structured by time.",
          responseMimeType: "application/json",
          responseSchema: itinerarySchema,
        },
      });

      const jsonText = response.text;
      if (!jsonText) {
        throw new Error("No response generated from Gemini");
      }

      const parsedData = JSON.parse(jsonText);
      return res.json(parsedData);
    } catch (err: any) {
      console.error("Error generating itinerary:", err);
      return res.status(500).json({
        error: err.message || "Failed to generate itinerary",
      });
    }
  });

  // API Endpoint: Refine Itinerary
  app.post("/api/refine-itinerary", async (req, res) => {
    try {
      const { currentItinerary, userPrompt } = req.body;

      if (!currentItinerary || !userPrompt) {
        return res.status(400).json({ error: "Missing current itinerary or user prompt" });
      }

      const promptText = `Here is an existing travel itinerary for ${currentItinerary.destination}:\n${JSON.stringify(currentItinerary, null, 2)}\n\nThe traveler requested the following modification: "${userPrompt}".\nRefine the itinerary according to this request while keeping the same day-by-day structure, high visual quality, and editorial tone.`;

      const ai = getGeminiAI();

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction: "You are Warm Horizon's lead AI travel curator. Carefully adjust the provided itinerary according to the user's tweak prompt while maintaining the day-by-day layout and editorial elegance.",
          responseMimeType: "application/json",
          responseSchema: itinerarySchema,
        },
      });

      const jsonText = response.text;
      if (!jsonText) {
        throw new Error("No response generated from Gemini");
      }

      const parsedData = JSON.parse(jsonText);
      return res.json(parsedData);
    } catch (err: any) {
      console.error("Error refining itinerary:", err);
      return res.status(500).json({
        error: err.message || "Failed to refine itinerary",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Warm Horizon server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
