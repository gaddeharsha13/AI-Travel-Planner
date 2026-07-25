import React, { useState } from "react";
import { ItineraryRequest } from "../types";
import { POPULAR_DESTINATIONS } from "../data/sampleItineraries";

interface InputScreenProps {
  onSubmit: (request: ItineraryRequest) => void;
  onSelectSample: (destinationName: string) => void;
  isLoading?: boolean;
}

const VIBE_OPTIONS = [
  { label: "Relaxed", icon: "🌿" },
  { label: "Cultural", icon: "🎨" },
  { label: "Adventure", icon: "⚡" },
  { label: "Foodie", icon: "🍷" },
  { label: "Photography", icon: "📸" },
  { label: "Wellness", icon: "🧘" },
];

export const InputScreen: React.FC<InputScreenProps> = ({
  onSubmit,
  onSelectSample,
  isLoading,
}) => {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState("$$");
  const [selectedVibe, setSelectedVibe] = useState("Relaxed");
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onSubmit({
      destination: destination.trim(),
      days,
      budget,
      vibe: selectedVibe,
    });
  };

  const handleDestinationClick = (dest: typeof POPULAR_DESTINATIONS[0]) => {
    setDestination(`${dest.name}, ${dest.country}`);
    setDays(dest.days);
    setBudget(dest.budget);
    setSelectedVibe(dest.vibe);
  };

  return (
    <div className="flex-grow flex flex-col justify-center items-center px-5 md:px-16 max-w-3xl mx-auto w-full pt-8 pb-36 animate-stamp">
      <form onSubmit={handleSubmit} className="w-full space-y-12">
        {/* Header Block */}
        <div className="text-center md:text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#efeee9] rounded-full border border-[#7b766f]/10 text-[#4a4640] text-xs font-semibold tracking-wider uppercase">
            <span
              className="material-symbols-outlined text-sm text-[#a0401c]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              my_location
            </span>
            <span>New Journey</span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-[#000000] tracking-tight leading-tight">
            Where to next?
          </h1>
        </div>

        {/* Input Block 1: Destination Underline Input */}
        <div className="w-full relative group">
          <input
            type="text"
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Tokyo, Japan"
            className="w-full bg-transparent border-0 border-b-2 border-[#7b766f]/20 focus:border-[#D96B43] focus:ring-0 text-2xl md:text-4xl font-serif placeholder-[#ccc5bd] py-4 transition-colors duration-300 text-[#1b1c19] outline-none"
          />
          <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D96B43] transition-all duration-500 ease-out group-focus-within:w-full"></div>
        </div>

        {/* Popular Destination Quick Chips */}
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7b766f] block">
            Popular Destinations
          </span>
          <div className="flex flex-wrap gap-2">
            {POPULAR_DESTINATIONS.map((dest) => (
              <button
                key={dest.name}
                type="button"
                onClick={() => handleDestinationClick(dest)}
                className="text-xs px-3.5 py-1.5 rounded-full border border-[#7b766f]/15 bg-[#faf9f4] hover:bg-[#efeee9] text-[#4a4640] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>{dest.emoji}</span>
                <span>{dest.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Block 2: Dates & Budget Row */}
        <div className="flex flex-wrap items-center gap-4 w-full pt-2">
          {/* Duration Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="flex items-center gap-3 px-6 py-3.5 bg-[#faf9f4] rounded-full border border-[#7b766f]/20 hover:border-[#7b766f]/40 hover:bg-[#efeee9] transition-all text-[#1b1c19] cursor-pointer shadow-xs"
            >
              <span
                className="material-symbols-outlined text-[#a0401c]"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                calendar_month
              </span>
              <span className="font-medium text-base md:text-lg">
                {days} {days === 1 ? "Day" : "Days"} Trip
              </span>
              <span className="material-symbols-outlined text-sm text-[#7b766f]">
                expand_more
              </span>
            </button>

            {showDatePicker && (
              <div className="absolute top-full left-0 mt-2 p-3 bg-white border border-[#7b766f]/20 rounded-2xl shadow-lg z-30 flex gap-2 min-w-[240px]">
                {[2, 3, 5, 7, 10].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDays(d);
                      setShowDatePicker(false);
                    }}
                    className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      days === d
                        ? "bg-[#1c1b1a] text-white"
                        : "hover:bg-[#efeee9] text-[#1b1c19]"
                    }`}
                  >
                    {d}d
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Budget Selector */}
          <div className="flex items-center bg-[#faf9f4] rounded-full border border-[#7b766f]/20 p-1 shadow-xs">
            <span className="px-4 py-2 text-[#4a4640] text-xs font-semibold uppercase tracking-wider">
              Budget
            </span>
            <div className="flex gap-1">
              {["$", "$$", "$$$"].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    budget === b
                      ? "bg-[#1c1b1a] text-white shadow-xs"
                      : "hover:bg-[#efeee9] text-[#1b1c19]"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input Block 3: Vibe Selector */}
        <div className="w-full space-y-4 pt-4">
          <h3 className="font-serif text-2xl text-[#000000] italic font-semibold">
            Curate your vibe
          </h3>
          <div className="flex flex-wrap gap-3">
            {VIBE_OPTIONS.map((v) => {
              const isActive = selectedVibe === v.label;
              return (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setSelectedVibe(v.label)}
                  className={`px-6 py-3 rounded-full border transition-all flex items-center gap-2 cursor-pointer text-base font-medium ${
                    isActive
                      ? "custom-chip-active shadow-sm scale-102"
                      : "border-[#7b766f]/20 bg-[#faf9f4] text-[#1b1c19] hover:bg-[#efeee9] hover:border-[#7b766f]/40"
                  }`}
                >
                  <span className="text-xl">{v.icon}</span>
                  <span>{v.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixed/Sticky Bottom Bar CTA */}
        <div className="fixed bottom-0 left-0 w-full p-5 md:p-8 bg-gradient-to-t from-[#faf9f4] via-[#faf9f4]/90 to-transparent pointer-events-none z-30">
          <div className="max-w-3xl mx-auto pointer-events-auto">
            <button
              type="submit"
              disabled={isLoading || !destination.trim()}
              className="w-full py-5 px-8 rounded-xl font-serif text-xl md:text-2xl text-white transition-all duration-300 flex justify-center items-center gap-4 hover:shadow-xl hover:opacity-95 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              style={{ backgroundColor: "#D96B43" }}
            >
              <span>{isLoading ? "Curating Itinerary..." : "Craft My Trip"}</span>
              <span className="material-symbols-outlined transform group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
