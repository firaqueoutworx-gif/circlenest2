import { Home, Wallet, Grid2X2, Users, Sparkles, ArrowUpRight, Bell } from 'lucide-react';
import { LogoMark } from '../common/Logo';
import { sampleCommunities } from '../../data/mockData';

export function DashboardScreen() {
  return (
    <div className="flex flex-1 flex-col bg-[#FAF9FD]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <LogoMark size={26} />
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-[#6D687C]">
              Welcome back
            </p>
            <p className="text-[12px] font-extrabold text-[#171522] leading-tight">
              Aarav M.
            </p>
          </div>
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Notifications preview"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white border border-[#E9E5F1] text-[#422080]"
        >
          <Bell className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Points hero card */}
      <div className="px-4 pt-1">
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-brand p-4 text-white shadow-[0_10px_24px_-10px_rgba(112,71,215,0.55)]">
          <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border border-white/20" />
          <div className="pointer-events-none absolute -right-3 -top-3 h-14 w-14 rounded-full border border-white/15" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-white/80">Total Community Points</span>
            <span className="rounded-full bg-white/18 px-2 py-0.5 text-[9px] font-bold">
              Illustrative
            </span>
          </div>
          <p className="mt-1.5 text-[24px] font-extrabold tracking-tight leading-none">
            5,430 <span className="text-[11px] font-semibold text-white/80">pts</span>
          </p>
          <p className="mt-2 text-[9px] text-white/75">
            In-app participation balance • Non-withdrawable
          </p>
        </div>
      </div>

      {/* Quick Shortcuts */}
      <div className="grid grid-cols-3 gap-2 px-4 mt-3.5">
        {[
          { label: 'Rooms', icon: Grid2X2 },
          { label: 'Wallet', icon: Wallet },
          { label: 'Pulse', icon: Sparkles },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-1.5 rounded-[14px] border border-[#E9E5F1] bg-white py-2.5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#F3EEFF] text-[#7047D7]">
              <item.icon className="h-3.5 w-3.5" />
            </span>
            <span className="text-[10px] font-semibold text-[#171522]">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Communities */}
      <div className="px-4 mt-4 flex-1">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-[11px] font-bold text-[#171522]">My Communities</h4>
          <span className="text-[9px] font-semibold text-[#7047D7]">2 circles</span>
        </div>

        <div className="space-y-2.5">
          {sampleCommunities.map((c) => (
            <div
              key={c.id}
              className="rounded-[16px] border border-[#E9E5F1] bg-white p-3 shadow-[0_2px_8px_rgba(36,19,68,0.03)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[12px] font-bold text-[#171522]">{c.name}</p>
                  <p className="text-[9px] text-[#6D687C] mt-0.5">
                    {c.members} members • {c.rooms} rooms
                  </p>
                </div>
                <span className="rounded-full bg-[#F3EEFF] px-2 py-0.5 text-[9px] font-bold text-[#422080]">
                  {c.role}
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-[#F3EEFF] pt-2">
                <span className="text-[10px] font-semibold text-[#7047D7]">{c.points} pts</span>
                <span className="inline-flex items-center gap-0.5 text-[9px] font-semibold text-[#6D687C]">
                  Open room <ArrowUpRight className="h-2.5 w-2.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="mt-auto border-t border-[#E9E5F1] bg-white px-4 py-2 flex items-center justify-between">
        {[
          { label: 'Home', icon: Home, active: true },
          { label: 'Rooms', icon: Grid2X2, active: false },
          { label: 'Wallet', icon: Wallet, active: false },
          { label: 'Members', icon: Users, active: false },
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
