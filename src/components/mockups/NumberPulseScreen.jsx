import { useState } from 'react';
import { Sparkles, Users } from 'lucide-react';

const pulseNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function NumberPulseScreen() {
  const [selected, setSelected] = useState(7);

  return (
    <div className="flex flex-1 flex-col bg-gradient-to-b from-[#241344] via-[#341A66] to-[#1E1038] text-white">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#C9B7FD]">
            Interactive Activity
          </p>
          <h4 className="text-[14px] font-extrabold text-white">Number Pulse</h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 text-[9px] font-bold text-[#E9E2FF]">
          <Sparkles className="h-2.5 w-2.5 text-[#C9B7FD]" />
          1–10
        </span>
      </div>

      {/* Shared Pool Banner */}
      <div className="px-4 mt-1">
        <div className="rounded-[16px] border border-white/14 bg-white/10 p-3 backdrop-blur-sm flex items-center justify-between">
          <div>
            <p className="text-[9px] text-white/70">Shared Points Pool</p>
            <p className="text-[18px] font-extrabold text-white leading-tight">500 pts</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] text-white/70">Entry</p>
            <p className="text-[12px] font-bold text-[#C9B7FD]">50 pts</p>
          </div>
        </div>
      </div>

      {/* Interactive 1–10 Grid */}
      <div className="px-4 mt-4 flex-1">
        <p className="text-[9.5px] font-medium text-white/70 mb-2.5">
          Tap a number to preview highlight
        </p>
        <div className="grid grid-cols-2 gap-2">
          {pulseNumbers.map((num) => {
            const isHighlighted = num === selected;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setSelected(num)}
                className={`flex h-11 items-center justify-center rounded-[13px] text-[14px] font-extrabold transition-all duration-200 cursor-pointer ${
                  isHighlighted
                    ? 'bg-white text-[#422080] shadow-[0_0_24px_rgba(169,139,250,0.75)] scale-[1.03]'
                    : 'border border-white/16 bg-white/8 text-white hover:bg-white/16'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Footer */}
      <div className="px-4 pb-3 pt-2">
        <div className="rounded-[14px] bg-white/10 border border-white/12 px-3 py-2 flex items-center justify-between text-[9.5px]">
          <span className="inline-flex items-center gap-1.5 text-white/85">
            <Users className="h-3 w-3 text-[#C9B7FD]" />
            Highlighted: <strong className="text-white">#{selected}</strong>
          </span>
          <span className="font-semibold text-[#C9B7FD]">Illustrative</span>
        </div>
      </div>
    </div>
  );
}
