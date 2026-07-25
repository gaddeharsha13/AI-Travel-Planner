import React, { useState } from "react";
import { Itinerary, Activity } from "../types";

interface ItineraryScreenProps {
  itinerary: Itinerary;
  onOpenCopilot: (initialPrompt?: string) => void;
}

export const ItineraryScreen: React.FC<ItineraryScreenProps> = ({
  itinerary,
  onOpenCopilot,
}) => {
  const [quickTweakText, setQuickTweakText] = useState("");
  const [expandedActivityId, setExpandedActivityId] = useState<string | null>(null);

  const getCategoryIcon = (category: string = "") => {
    const cat = category.toLowerCase();
    if (cat.includes("culture") || cat.includes("art") || cat.includes("temple")) return "account_balance";
    if (cat.includes("dining") || cat.includes("food") || cat.includes("lunch") || cat.includes("dinner")) return "restaurant";
    if (cat.includes("nature") || cat.includes("park") || cat.includes("garden")) return "park";
    if (cat.includes("shopping") || cat.includes("market")) return "shopping_bag";
    if (cat.includes("night") || cat.includes("bar")) return "nightlife";
    if (cat.includes("tea") || cat.includes("wellness")) return "spa";
    return "explore";
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTweakText.trim()) {
      onOpenCopilot();
      return;
    }
    onOpenCopilot(quickTweakText);
    setQuickTweakText("");
  };

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-16 py-12 pb-36 animate-stamp">
      {/* Timeline Container */}
      <div className="relative before:content-[''] before:absolute before:left-[15px] md:before:left-[27px] before:top-4 before:bottom-0 before:w-[1px] before:bg-[#7b766f]/20">
        {itinerary.days.map((day, dayIndex) => (
          <div key={day.dayNumber} className="mb-16 relative">
            {/* Day Header */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`w-8 h-8 md:w-14 md:h-14 rounded-full flex items-center justify-center font-serif font-bold text-lg md:text-2xl shrink-0 relative z-10 shadow-[0_0_0_4px_theme(colors.faf9f4,#faf9f4)] ${
                  dayIndex === 0
                    ? "bg-[#000000] text-white"
                    : "bg-[#e3e3de] text-[#000000]"
                }`}
              >
                {day.dayNumber}
              </div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#000000] tracking-tight">
                {day.title}
              </h2>
            </div>

            {/* Activities Container */}
            <div className="pl-10 md:pl-20 flex flex-col gap-6">
              {day.activities.map((act, actIdx) => {
                const actKey = `${day.dayNumber}-${actIdx}-${act.title}`;
                const isExpanded = expandedActivityId === actKey;

                return (
                  <div
                    key={actKey}
                    className="bg-[#ffffff] border border-[#1c1b1a]/10 rounded-xl p-5 md:p-6 relative group hover:border-[#1c1b1a]/30 transition-all duration-300 shadow-xs"
                  >
                    {/* Node Dot */}
                    <div className="absolute -left-[46px] md:-left-[67px] top-6 w-3 h-3 rounded-full bg-[#faf9f4] border-2 border-[#1c1b1a] z-10"></div>
                    
                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                      {/* Time Column */}
                      <div className="w-full md:w-24 shrink-0 pt-0.5">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#4a4640] block">
                          {act.time}
                        </span>
                        <span className="text-xs text-[#7b766f] block mt-0.5 font-medium">
                          {act.duration}
                        </span>
                      </div>

                      {/* Content Column */}
                      <div className="flex-1">
                        <h3 className="font-serif text-lg md:text-xl font-bold text-[#000000] mb-1">
                          {act.title}
                        </h3>
                        <p className="text-sm md:text-base text-[#4a4640] leading-relaxed mb-3">
                          {act.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#7b766f]/20 text-xs font-medium text-[#4a4640] bg-[#faf9f4]">
                            <span
                              className="material-symbols-outlined text-[14px] mr-1 text-[#a0401c]"
                              style={{ fontVariationSettings: "'FILL' 0" }}
                            >
                              {getCategoryIcon(act.category)}
                            </span>
                            {act.category || "Highlight"}
                          </span>

                          {act.tags &&
                            act.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center px-3 py-1 rounded-full border border-[#7b766f]/20 text-xs font-medium text-[#4a4640] bg-[#faf9f4]"
                              >
                                {tag}
                              </span>
                            ))}
                        </div>
                      </div>

                      {/* Image Thumbnail Column (if present) */}
                      {act.imageUrl && (
                        <div className="w-full md:w-32 h-36 md:h-28 shrink-0 rounded-lg overflow-hidden mt-2 md:mt-0 bg-[#efeee9] border border-[#7b766f]/10">
                          <img
                            src={act.imageUrl}
                            alt={act.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500 hover:scale-105"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Featured Quote / AI Curation Note */}
      {itinerary.summaryNote && (
        <div className="my-12 pl-10 md:pl-20">
          <div className="border-l-2 border-[#a0401c] pl-6 py-2">
            <p className="font-serif italic text-xl md:text-2xl text-[#4a4640] leading-relaxed">
              "{itinerary.summaryNote}"
            </p>
            <span className="text-xs font-bold text-[#7b766f] mt-3 block uppercase tracking-widest">
              AI CURATION NOTE
            </span>
          </div>
        </div>
      )}

      {/* Floating Bottom Prompt Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-40px)] md:w-auto z-40 print:hidden">
        <form
          onSubmit={handleQuickSubmit}
          className="bg-[#faf9f4]/90 backdrop-blur-md border border-[#7b766f]/20 rounded-full px-5 py-3 shadow-lg flex items-center gap-3 cursor-pointer hover:border-[#a0401c]/40 transition-colors duration-300 group"
        >
          <span
            className="material-symbols-outlined text-[#a0401c] group-hover:rotate-12 transition-transform"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>
          <input
            type="text"
            value={quickTweakText}
            onChange={(e) => setQuickTweakText(e.target.value)}
            onClick={() => {
              if (!quickTweakText) onOpenCopilot();
            }}
            placeholder="Tweak this itinerary..."
            className="bg-transparent border-none focus:ring-0 p-0 text-sm md:text-base text-[#000000] placeholder-[#4a4640]/70 w-full md:w-64 outline-none font-sans"
          />
          <button
            type="submit"
            className="bg-[#000000] text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 hover:bg-[#a0401c] transition-colors duration-300 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_upward
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
