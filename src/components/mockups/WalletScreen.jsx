import { ArrowDownLeft, ArrowUpRight, ShieldCheck, Home, Grid2X2, Wallet, Users } from 'lucide-react';
import { sampleWalletActivity } from '../../data/mockData';

export function WalletScreen() {
  return (
    <div className="flex flex-1 flex-col bg-[#FAF9FD]">
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#6D687C]">
            Northside Circle
          </p>
          <h4 className="text-[14px] font-extrabold text-[#171522]">Points Wallet</h4>
        </div>
        <span className="rounded-full bg-[#F3EEFF] px-2.5 py-0.5 text-[9px] font-bold text-[#422080]">
          Sample
        </span>
      </div>

      {/* Balance Card */}
      <div className="px-4 pt-1">
        <div className="rounded-[20px] bg-[#241344] p-4 text-white shadow-[0_12px_26px_-10px_rgba(36,19,68,0.5)]">
          <p className="text-[10px] font-medium text-white/70">Available Points Balance</p>
          <p className="mt-1.5 text-[26px] font-extrabold tracking-tight leading-none">
            4,250 <span className="text-[12px] font-semibold text-[#C9B7FD]">pts</span>
          </p>
          <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-[9px] text-[#E9E2FF]">
            <ShieldCheck className="h-3 w-3 shrink-0 text-[#C9B7FD]" />
            <span>Participation points only • No cash withdrawals</span>
          </div>
        </div>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-2 gap-2 px-4 mt-3">
        <div className="rounded-[14px] border border-[#E9E5F1] bg-white p-2.5">
          <span className="text-[9px] font-semibold text-[#6D687C]">Added</span>
          <p className="text-[13px] font-extrabold text-[#1F7A52] mt-0.5">+540 pts</p>
        </div>
        <div className="rounded-[14px] border border-[#E9E5F1] bg-white p-2.5">
          <span className="text-[9px] font-semibold text-[#6D687C]">Participated</span>
          <p className="text-[13px] font-extrabold text-[#422080] mt-0.5">-90 pts</p>
        </div>
      </div>

      {/* Activity list */}
      <div className="px-4 mt-4 flex-1">
        <div className="flex items-center justify-between mb-2">
          <h5 className="text-[11px] font-bold text-[#171522]">Recent Points Activity</h5>
          <span className="text-[9px] font-semibold text-[#7047D7]">History</span>
        </div>

        <div className="space-y-2">
          {sampleWalletActivity.map((item) => {
            const isCredit = item.type === 'credit';
            return (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-[14px] border border-[#E9E5F1] bg-white px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${
                      isCredit
                        ? 'bg-[#E9F7F0] text-[#1F7A52]'
                        : 'bg-[#F3EEFF] text-[#7047D7]'
                    }`}
                  >
                    {isCredit ? (
                      <ArrowDownLeft className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold text-[#171522] truncate">
                      {item.title}
                    </p>
                    <p className="text-[8.5px] text-[#6D687C] truncate">{item.subtitle}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <p
                    className={`text-[10.5px] font-extrabold ${
                      isCredit ? 'text-[#1F7A52]' : 'text-[#422080]'
                    }`}
                  >
                    {item.amount}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="mt-auto border-t border-[#E9E5F1] bg-white px-4 py-2 flex items-center justify-between">
        {[
          { label: 'Home', icon: Home, active: false },
          { label: 'Rooms', icon: Grid2X2, active: false },
          { label: 'Wallet', icon: Wallet, active: true },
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
