import { useState } from 'react';
import { Check } from 'lucide-react';

const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function NumberSelectionScreen() {
  const [selected, setSelected] = useState([2, 7]);
  const entryPerDigit = 20;

  const toggleDigit = (d) => {
    setSelected((prev) =>
      prev.includes(d)
        ? prev.length > 1
          ? prev.filter((item) => item !== d)
          : prev
        : [...prev, d]
    );
  };

  return (
    <div className="flex flex-1 flex-col bg-[#FAF9FD]">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#6D687C]">
            Digit Pick Room
          </p>
          <h4 className="text-[14px] font-extrabold text-[#171522]">Number Selection</h4>
        </div>
        <span className="rounded-full bg-[#F3EEFF] px-2.5 py-0.5 text-[9px] font-bold text-[#7047D7]">
          0–9
        </span>
      </div>

      {/* Pool summary */}
      <div className="px-4 mt-1">
        <div className="rounded-[16px] bg-gradient-brand p-3 text-white flex items-center justify-between shadow-[0_8px_20px_-8px_rgba(112,71,215,0.45)]">
          <div>
            <p className="text-[9px] text-white/80">Shared Pool</p>
            <p className="text-[17px] font-extrabold leading-tight">280 pts</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] text-white/80">Per selection</p>
            <p className="text-[12px] font-bold">{entryPerDigit} pts</p>
          </div>
        </div>
      </div>

      {/* 0–9 Grid */}
      <div className="px-4 mt-4 flex-1">
        <p className="text-[9.5px] font-semibold text-[#6D687C] mb-2">
          Select one or more numbers
        </p>
        <div className="grid grid-cols-5 gap-2">
          {digits.map((d) => {
            const active = selected.includes(d);
            return (
              <button
                key={d}
                type="button"
                onClick={() => toggleDigit(d)}
                className={`relative flex h-12 items-center justify-center rounded-[13px] text-[14px] font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#7047D7] text-white shadow-[0_8px_18px_-6px_rgba(112,71,215,0.6)]'
                    : 'border border-[#E9E5F1] bg-white text-[#171522] hover:border-[#A98BFA]'
                }`}
              >
                {d}
                {active && (
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#241344] text-white">
                    <Check className="h-2 w-2" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Summary card */}
        <div className="mt-4 rounded-[16px] border border-[#E9E5F1] bg-white p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-[#6D687C]">Selected digits</span>
            <span className="font-bold text-[#171522]">
              {selected.slice().sort((a, b) => a - b).join(', ')}
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-[#6D687C]">Illustrative entry total</span>
            <span className="font-extrabold text-[#7047D7]">
              {selected.length * entryPerDigit} pts
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 pb-3 pt-2">
        <div className="rounded-[12px] bg-[#F3EEFF] px-3 py-2 text-center text-[10px] font-bold text-[#422080]">
          Preview Mode • Points Only
        </div>
      </div>
    </div>
  );
}
