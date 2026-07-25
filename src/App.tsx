import { useState } from "react";
import { Header } from "./components/Header";
import { InputScreen } from "./components/InputScreen";
import { ItineraryScreen } from "./components/ItineraryScreen";
import { CopilotModal } from "./components/CopilotModal";
import { LoadingScreen } from "./components/LoadingScreen";
import { Itinerary, ItineraryRequest } from "./types";
import { TOKYO_MOCK_ITINERARY } from "./data/sampleItineraries";

export default function App() {
  const [viewState, setViewState] = useState<"input" | "loading" | "itinerary">("input");
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [loadingDestination, setLoadingDestination] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCreateItinerary = async (req: ItineraryRequest) => {
    setLoadingDestination(req.destination);
    setViewState("loading");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate itinerary");
      }

      const data: Itinerary = await response.json();
      setItinerary(data);
      setViewState("itinerary");
    } catch (err: any) {
      console.warn("API Error, utilizing fallback generator:", err);
      // Fallback: If destination matches Tokyo, use mock, else generate client-side structured fallback
      if (req.destination.toLowerCase().includes("tokyo")) {
        setItinerary(TOKYO_MOCK_ITINERARY);
      } else {
        setItinerary({
          destination: req.destination,
          dateRange: `${req.days} Days`,
          budget: req.budget,
          vibe: req.vibe,
          summaryNote: `${req.destination} offers a harmonious blend of culture, history, and modern leisure. Allow yourself to wander slowly and absorb the local rhythm.`,
          days: Array.from({ length: req.days }, (_, idx) => ({
            dayNumber: idx + 1,
            title: `Day ${idx + 1}: Discovering ${req.destination}`,
            activities: [
              {
                time: "09:30 AM",
                duration: "2 hrs",
                title: `Historic Center of ${req.destination}`,
                description: `Begin your morning exploring the celebrated historic landmarks and charming architecture of ${req.destination}.`,
                category: "Culture",
                tags: ["Culture", "Must-See"],
              },
              {
                time: "01:00 PM",
                duration: "1.5 hrs",
                title: `Local Culinary Experience`,
                description: `Savor seasonal regional specialties at a revered local eatery with a ${req.budget} budget profile.`,
                category: "Dining",
                tags: ["Dining", req.budget],
              },
              {
                time: "04:30 PM",
                duration: "2 hrs",
                title: `Sunset Stroll & Panoramic Views`,
                description: `Relax and watch the city transform in dusk light from scenic viewpoints or tranquil parks.`,
                category: "Nature",
                tags: [req.vibe, "Scenic"],
              },
            ],
          })),
        });
      }
      setViewState("itinerary");
    }
  };

  const handleRefineItinerary = async (tweakPrompt: string) => {
    if (!itinerary) return;
    setIsRefining(true);

    try {
      const response = await fetch("/api/refine-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentItinerary: itinerary,
          userPrompt: tweakPrompt,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to refine itinerary");
      }

      const updatedData: Itinerary = await response.json();
      setItinerary(updatedData);
      setCopilotOpen(false);
    } catch (err: any) {
      console.warn("Refining error:", err);
      setErrorMessage("Could not refine itinerary at this time. Please try again.");
    } finally {
      setIsRefining(false);
    }
  };

  const handleOpenCopilot = (initialPrompt?: string) => {
    setCopilotOpen(true);
  };

  const handleNewJourney = () => {
    setViewState("input");
    setItinerary(null);
    setCopilotOpen(false);
    setErrorMessage(null);
  };

  const handleSelectSample = (destinationName: string) => {
    if (destinationName === "Tokyo") {
      setItinerary(TOKYO_MOCK_ITINERARY);
      setViewState("itinerary");
    } else {
      handleCreateItinerary({
        destination: destinationName,
        days: 4,
        budget: "$$",
        vibe: "Relaxed",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f4] text-[#1b1c19] font-sans flex flex-col relative overflow-x-hidden selection:bg-[#fe875d] selection:text-[#722200]">
      {/* Top Navbar */}
      <Header
        itinerary={viewState === "itinerary" ? itinerary : null}
        onNewJourney={handleNewJourney}
        onShare={() => {
          if (itinerary) {
            navigator.clipboard.writeText(
              `Warm Horizon Itinerary for ${itinerary.destination} (${itinerary.dateRange})\n` +
                itinerary.days
                  .map(
                    (d) =>
                      `\nDay ${d.dayNumber}: ${d.title}\n` +
                      d.activities.map((a) => `- ${a.time}: ${a.title}`).join("\n")
                  )
                  .join("\n")
            );
          }
        }}
      />

      {/* Main Content Router */}
      <main className="flex-grow flex flex-col">
        {errorMessage && (
          <div className="bg-[#ba1a1a] text-white px-4 py-2 text-center text-sm font-medium">
            {errorMessage}
          </div>
        )}

        {viewState === "input" && (
          <InputScreen
            onSubmit={handleCreateItinerary}
            onSelectSample={handleSelectSample}
            isLoading={false}
          />
        )}

        {viewState === "loading" && (
          <LoadingScreen destination={loadingDestination} />
        )}

        {viewState === "itinerary" && itinerary && (
          <ItineraryScreen
            itinerary={itinerary}
            onOpenCopilot={handleOpenCopilot}
          />
        )}
      </main>

      {/* Copilot Modal / Refine Drawer */}
      <CopilotModal
        isOpen={copilotOpen}
        onClose={() => setCopilotOpen(false)}
        onApplyTweak={handleRefineItinerary}
        isLoading={isRefining}
      />
    </div>
  );
}
