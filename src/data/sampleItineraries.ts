import { Itinerary } from "../types";

export const TOKYO_MOCK_ITINERARY: Itinerary = {
  destination: "Tokyo, Japan",
  dateRange: "Oct 12–16",
  budget: "$$",
  vibe: "Relaxed",
  summaryNote: "Tokyo demands a slow pace amidst its speed. Don't rush the transition from the quiet of Meiji Jingu to the intensity of Shibuya; let the contrast settle.",
  days: [
    {
      dayNumber: 1,
      title: "Historic Asakusa & Neon Nights",
      activities: [
        {
          id: "act-1",
          time: "09:00 AM",
          duration: "2.5 hrs",
          title: "Senso-ji Temple",
          description: "Tokyo's oldest temple. Wander through the Kaminarimon Gate and the bustling Nakamise shopping street. Arrive early to experience the spirituality before the crowds.",
          category: "Culture",
          tags: ["Culture", "Free"],
          cost: "Free",
          imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwDT5wB9yV6banTIiUBv9n5yULSPSDk6KJQwogLVNYU9BUESvOl4SipdPmHmbfdLidO04g0EpFZ3z0TyUonU_BeIPsKmA_xAeo59EFBl3QTUKAWkpnmnr-vrCXY3HWc7oosppR9sNW0Vvy_YVPFPvqwIj8qKr74bhmCQh5SNHr8Mx2wPCGzbDVEBOTJIhxRP3HbzeKgXFtvM_As4vUY0gkNmFRwMiZ_XVyjhbxPdSMbuGr0YqCSdiWJkul5DNzYKQRLxOgUfAfdco"
        },
        {
          id: "act-2",
          time: "12:30 PM",
          duration: "1.5 hrs",
          title: "Lunch at Asakusa Imahan",
          description: "Established in 1895, renowned for its exquisite Sukiyaki and Shabu-Shabu using premium Wagyu beef. A refined, historic dining experience.",
          category: "Dining",
          tags: ["Dining", "$$$"],
          cost: "$$$"
        },
        {
          id: "act-3",
          time: "06:00 PM",
          duration: "3 hrs",
          title: "Shinjuku Omoide Yokocho & Golden Gai",
          description: "Stroll through narrow atmospheric alleyways lined with tiny yakitori stalls and retro 1950s昭和 charm under red lanterns.",
          category: "Nightlife",
          tags: ["Nightlife", "$$"],
          cost: "$$"
        }
      ]
    },
    {
      dayNumber: 2,
      title: "Contemporary Shibuya & Forest Silence",
      activities: [
        {
          id: "act-4",
          time: "10:00 AM",
          duration: "3 hrs",
          title: "Meiji Jingu Shrine",
          description: "A serene Shinto shrine set within a vast, forested park in the heart of the city. A stark, peaceful contrast to the surrounding urban density.",
          category: "Nature",
          tags: ["Nature", "Culture"],
          cost: "Free",
          imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "act-5",
          time: "02:00 PM",
          duration: "2 hrs",
          title: "Daikanyama T-Site & Architectural Walk",
          description: "Browse curated design journals, rare vinyl, and artisanal coffee in one of Tokyo's most elegant, tree-lined residential neighborhoods.",
          category: "Culture",
          tags: ["Architecture", "Design"],
          cost: "Free"
        }
      ]
    },
    {
      dayNumber: 3,
      title: "Artistic Roppongi & Modern Horizons",
      activities: [
        {
          id: "act-6",
          time: "11:00 AM",
          duration: "2.5 hrs",
          title: "Mori Art Museum & Tokyo City View",
          description: "Contemporary international artwork perched atop Roppongi Hills, offering panoramic 360-degree vistas stretching to Mount Fuji on clear days.",
          category: "Culture",
          tags: ["Art", "Views"],
          cost: "$$"
        },
        {
          id: "act-7",
          time: "03:30 PM",
          duration: "2 hrs",
          title: "Traditional Matcha Tea Ceremony in Hamarikyu Gardens",
          description: "Sip whisked ceremonial grade matcha inside a wooden teahouse floating on a tidal pond surrounded by modern skyscrapers.",
          category: "Culture",
          tags: ["Tea", "Relaxed"],
          cost: "$"
        }
      ]
    }
  ]
};

export const POPULAR_DESTINATIONS = [
  { name: "Tokyo", country: "Japan", days: 5, budget: "$$", vibe: "Relaxed", emoji: "⛩️" },
  { name: "Paris", country: "France", days: 4, budget: "$$$", vibe: "Cultural", emoji: "🥐" },
  { name: "Amalfi Coast", country: "Italy", days: 5, budget: "$$$", vibe: "Relaxed", emoji: "🍋" },
  { name: "Kyoto", country: "Japan", days: 3, budget: "$$", vibe: "Cultural", emoji: "🍁" },
  { name: "Reykjavik", country: "Iceland", days: 4, budget: "$$", vibe: "Adventure", emoji: "🌋" },
  { name: "Barcelona", country: "Spain", days: 4, budget: "$$", vibe: "Foodie", emoji: "🎨" }
];
