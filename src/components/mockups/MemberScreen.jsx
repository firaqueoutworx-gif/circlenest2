import { Search, UserPlus, Home, Grid2X2, Wallet, Users } from 'lucide-react';
import { sampleMembers } from '../../data/mockData';

export function MemberScreen() {
  return (
    <div className="flex flex-1 flex-col bg-[#FAF9FD]">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#6D687C]">
            Admin Controls
          </p>
          <h4 className="text-[14px] font-extrabold text-[#171522]">Members</h4>
        </div>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-brand text-white">
          <UserPlus className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Search bar */}
      <div className="px-4 pb-2">
        <div className="flex items-center gap-2 rounded-[12px] border border-[#E9E5F1] bg-white px-3 py-2 text-[10px] text-[#8E899E]">
          <Search className="h-3 w-3" />
          <span>Search community members...</span>
        </div>
      </div>

      {/* Summary */}
      <div className="px-4 pb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-[#6D687C]">Northside Circle</span>
        <span className="text-[9px] font-bold text-[#7047D7]">Sample Directory</span>
      </div>

      {/* Members List */}
      <div className="px-4 space-y-2 flex-1">
        {sampleMembers.map((m, idx) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-[14px] border border-[#E9E5F1] bg-white px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-extrabold ${
                  idx === 0
                    ? 'bg-gradient-brand text-white'
                    : 'bg-[#F3EEFF] text-[#422080]'
                }`}
              >
                {m.initials}
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#171522]">{m.name}</p>
                <p className="text-[8.5px] text-[#6D687C]">{m.role}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#FAF9FD] border border-[#E9E5F1] px-2 py-0.5 text-[9.5px] font-bold text-[#422080]">
              {m.points}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className="mt-auto border-t border-[#E9E5F1] bg-white px-4 py-2 flex items-center justify-between">
        {[
          { label: 'Home', icon: Home, active: false },
          { label: 'Rooms', icon: Grid2X2, active: false },
          { label: 'Wallet', icon: Wallet, active: false },
          { label: 'Members', icon: Users, active: true },
        ].map((nav) => (
          <div
            key={nav.label}
            className={`flex flex-col items-center gap-0.5 ${
              nav.active ? 'text-[#7047D7]' : 'text-[#8E899E]'
            }`}
          >
            <nav.icon className="h-3.5 w-3.5" />
            <span className="text-[8.5px] font-semibold">{nav.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
