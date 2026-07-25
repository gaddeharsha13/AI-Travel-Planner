import React, { useState } from "react";

interface CopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTweak: (prompt: string) => void;
  isLoading?: boolean;
}

const SUGGESTIONS = [
  "Make Day 2 less packed",
  "Add more vegan spots",
  "Lower total budget",
  "Include hidden local cafes",
  "Add a night market evening",
];

export const CopilotModal: React.FC<CopilotModalProps> = ({
  isOpen,
  onClose,
  onApplyTweak,
  isLoading,
}) => {
  const [tweakPrompt, setTweakPrompt] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tweakPrompt.trim()) return;
    onApplyTweak(tweakPrompt.trim());
  };

  const handleSuggestionClick = (suggestion: string) => {
    setTweakPrompt(suggestion);
    onApplyTweak(suggestion);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center print:hidden">
      {/* Dimmed Overlay Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1d1c16]/50 backdrop-blur-xs transition-opacity duration-300"
      ></div>

      {/* Bottom Sheet Modal Container */}
      <div className="relative z-10 w-full max-w-2xl bg-[#efeee9] rounded-t-3xl shadow-2xl border-t border-[#7b766f]/20 flex flex-col max-h-[90vh] animate-slide-up">
        {/* Drag Handle */}
        <div className="w-full flex justify-center pt-4 pb-2 cursor-pointer" onClick={onClose}>
          <div className="w-12 h-1.5 bg-[#ccc5bd] rounded-full"></div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 md:px-12 py-4 flex flex-col no-scrollbar">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#000000] flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[#a0401c]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>
                The Copilot
              </h2>
              <p className="text-sm text-[#4a4640] mt-1">Refine your journey with AI.</p>
            </div>
            <button
              onClick={onClose}
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#e3e3de] transition-colors text-[#4a4640] cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Suggestions Chips */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-[#4a4640] uppercase tracking-widest mb-3">
              Suggestions
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSuggestionClick(s)}
                  disabled={isLoading}
                  className="text-xs px-4 py-2 rounded-full border border-[#7b766f]/15 text-[#1b1c19] bg-[#faf9f4] hover:bg-[#e3e3de] hover:border-[#7b766f]/30 transition-all cursor-pointer font-medium disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Form Area */}
          <form onSubmit={handleSubmit} className="mt-auto mb-6 flex flex-col gap-4">
            <div className="relative w-full group">
              <div className="absolute top-4 left-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-[#7b766f]">
                  edit_square
                </span>
              </div>
              <textarea
                value={tweakPrompt}
                onChange={(e) => setTweakPrompt(e.target.value)}
                placeholder="e.g. Replace afternoon museum with a walking tour..."
                rows={3}
                disabled={isLoading}
                className="block w-full pl-12 pr-4 py-4 bg-[#faf9f4] border border-[#7b766f]/20 rounded-xl font-sans text-base text-[#1b1c19] placeholder-[#ccc5bd] focus:ring-0 focus:border-[#7b766f]/50 transition-colors resize-none shadow-xs outline-none"
              ></textarea>
            </div>

            {/* Apply Button */}
            <button
              type="submit"
              disabled={isLoading || !tweakPrompt.trim()}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-[#000000] text-white font-semibold text-sm rounded-lg hover:bg-[#a0401c] transition-colors duration-300 cursor-pointer disabled:opacity-50 shadow-md"
            >
              <span>{isLoading ? "Refining..." : "Apply Changes"}</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </form>

          {/* Quote Footer */}
          <div className="text-center pb-4 border-t border-[#7b766f]/10 pt-3">
            <p className="text-xs text-[#7b766f] italic font-serif">
              “Slow travel is not a pace, it’s a perspective.”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
