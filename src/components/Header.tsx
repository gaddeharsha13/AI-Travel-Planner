import React, { useState } from "react";
import { Itinerary } from "../types";

interface HeaderProps {
  itinerary?: Itinerary | null;
  onNewJourney: () => void;
  onShare?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  itinerary,
  onNewJourney,
  onShare,
}) => {
  const [copied, setCopied] = useState(false);

  const handlePrintPDF = () => {
    window.print();
  };

  const handleCopyLink = () => {
    if (onShare) {
      onShare();
      return;
    }
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <nav className="bg-[#faf9f4] w-full top-0 sticky z-40 transition-all border-b border-[#7b766f]/15 print:hidden">
      <div className="flex justify-between items-center px-5 md:px-16 max-w-7xl mx-auto h-16">
        {/* Brand */}
        <button
          onClick={onNewJourney}
          className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
        >
          <span
            className="material-symbols-outlined text-[#a0401c] group-hover:rotate-12 transition-transform duration-300"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            flight_takeoff
          </span>
          <span className="font-serif text-2xl font-bold tracking-tight text-[#000000] group-hover:text-[#a0401c] transition-colors">
            Warm Horizon
          </span>
        </button>

        {/* Center Contextual Info if Itinerary exists */}
        {itinerary && (
          <div className="hidden md:flex items-center gap-4 text-[#4a4640]">
            <span className="font-medium text-base">{itinerary.destination}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccc5bd]"></span>
            <span className="text-base">{itinerary.dateRange}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccc5bd]"></span>
            <span className="text-base font-semibold">{itinerary.budget}</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {itinerary ? (
            <>
              <button
                onClick={handlePrintPDF}
                title="Export / Print PDF"
                className="text-[#4a4640] hover:text-[#a0401c] transition-colors cursor-pointer p-2 rounded-full hover:bg-[#efeee9] flex items-center justify-center"
              >
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </button>
              <button
                onClick={handleCopyLink}
                title="Share Itinerary"
                className="text-[#4a4640] hover:text-[#a0401c] transition-colors cursor-pointer p-2 rounded-full hover:bg-[#efeee9] flex items-center justify-center relative"
              >
                <span className="material-symbols-outlined">share</span>
                {copied && (
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-[#1c1b1a] text-white px-2 py-1 rounded shadow whitespace-nowrap">
                    Copied!
                  </span>
                )}
              </button>
              <button
                onClick={onNewJourney}
                className="hidden sm:flex items-center gap-1 text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full border border-[#7b766f]/20 hover:bg-[#efeee9] transition-all text-[#1b1c19] ml-2"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                New Trip
              </button>
            </>
          ) : (
            <div className="text-xs font-semibold text-[#7b766f] tracking-widest uppercase">
              Curated Slow Travel
            </div>
          )}
        </div>
      </div>

      {/* Mobile contextual sub-header */}
      {itinerary && (
        <div className="md:hidden flex justify-center items-center gap-3 py-2 border-t border-[#7b766f]/10 text-xs text-[#4a4640] bg-[#faf9f4]">
          <span className="font-medium text-[#1b1c19]">{itinerary.destination}</span>
          <span className="w-1 h-1 rounded-full bg-[#ccc5bd]"></span>
          <span>{itinerary.dateRange}</span>
          <span className="w-1 h-1 rounded-full bg-[#ccc5bd]"></span>
          <span className="font-semibold">{itinerary.budget}</span>
        </div>
      )}
    </nav>
  );
};
