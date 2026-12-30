import { Users, Home, Grid2X2, Wallet } from 'lucide-react';
import { sampleRooms } from '../../data/mockData';

export function RoomScreen() {
  return (
    <div className="flex flex-1 flex-col bg-[#FAF9FD]">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#6D687C]">
            Activities
          </p>
          <h4 className="text-[14px] font-extrabold text-[#171522]">Community Rooms</h4>
        </div>
        <span className="rounded-full bg-[#F3EEFF] px-2.5 py-0.5 text-[9px] font-bold text-[#7047D7]">
          3 Rooms
        </span>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1.5 px-4 pb-2 overflow-hidden">
        <span className="rounded-full bg-[#7047D7] px-2.5 py-1 text-[9px] font-bold text-white">
          All
        </span>
        <span className="rounded-full bg-white border border-[#E9E5F1] px-2.5 py-1 text-[9px] font-semibold text-[#6D687C]">
          Committee
        </span>
        <span className="rounded-full bg-white border border-[#E9E5F1] px-2.5 py-1 text-[9px] font-semibold text-[#6D687C]">
          Numbers
        </span>
      </div>

      {/* Rooms List */}
      <div className="px-4 mt-1.5 space-y-2.5 flex-1">
        {sampleRooms.map((room) => (
          <div
            key={room.id}
            className="rounded-[18px] border border-[#E9E5F1] bg-white p-3.5 shadow-[0_2px_10px_rgba(36,19,68,0.03)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-md bg-[#F3EEFF] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-[#7047D7]">
                  {room.category}
                </span>
                <p className="mt-1 text-[12px] font-bold text-[#171522]">{room.title}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7F0] px-2 py-0.5 text-[8.5px] font-bold text-[#1F7A52]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A52]" />
                {room.status}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-[12px] bg-[#FAF9FD] p-2 text-center">
              <div>
                <p className="text-[8px] text-[#6D687C]">Entry</p>
                <p className="text-[10px] font-bold text-[#171522]">{room.entry}</p>
              </div>
              <div>
                <p className="text-[8px] text-[#6D687C]">Pool</p>
                <p className="text-[10px] font-bold text-[#7047D7]">{room.pool}</p>
              </div>
              <div>
                <p className="text-[8px] text-[#6D687C]">Members</p>
                <p className="text-[10px] font-bold text-[#171522]">{room.participants}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className="mt-auto border-t border-[#E9E5F1] bg-white px-4 py-2 flex items-center justify-between">
        {[
          { label: 'Home', icon: Home, active: false },
          { label: 'Rooms', icon: Grid2X2, active: true },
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
