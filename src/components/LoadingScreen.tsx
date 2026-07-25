import React, { useEffect, useState } from "react";

interface LoadingScreenProps {
  destination?: string;
}

const SERENE_QUOTES = [
  "Mapping hidden teahouses and serene gardens...",
  "Balancing high energy with moments of quiet reflection...",
  "Curating authentic culinary spots and local stories...",
  "Structuring day-by-day morning, afternoon, and evening flows...",
  "Drafting your personalized AI curation note...",
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ destination }) => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % SERENE_QUOTES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-grow flex flex-col justify-center items-center px-6 max-w-xl mx-auto w-full py-24 text-center animate-stamp">
      {/* Animated Compass / Sparkle Loader */}
      <div className="relative mb-8 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border-2 border-[#D96B43]/20 border-t-[#D96B43] animate-spin"></div>
        <span
          className="material-symbols-outlined text-3xl text-[#D96B43] absolute animate-pulse"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          auto_awesome
        </span>
      </div>

      <div className="inline-block px-4 py-1.5 bg-[#efeee9] rounded-full text-xs font-semibold uppercase tracking-widest text-[#7b766f] mb-4">
        AI Travel Curator
      </div>

      <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#000000] mb-4">
        Crafting {destination ? `your ${destination} journey` : "your custom itinerary"}...
      </h2>

      <p className="font-serif italic text-lg md:text-xl text-[#4a4640] min-h-[56px] transition-all duration-500">
        “{SERENE_QUOTES[quoteIndex]}”
      </p>

      {/* Decorative progress track */}
      <div className="w-48 h-1 bg-[#ccc5bd]/30 rounded-full overflow-hidden mt-8 mx-auto">
        <div className="h-full bg-[#D96B43] rounded-full animate-pulse w-3/4"></div>
      </div>
    </div>
  );
};
