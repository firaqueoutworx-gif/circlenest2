import { Wifi, BatteryFull, Signal } from 'lucide-react';

export function PhoneMockup({
  children,
  variant = 'dark',
  className = '',
  showStatusBar = true,
}) {
  const isLight = variant === 'light';

  return (
    <div
      className={`cn-phone-frame ${isLight ? 'cn-phone-frame-light' : ''} w-[272px] sm:w-[292px] h-[560px] sm:h-[596px] select-none ${className}`}
    >
      {/* Side buttons */}
      <span aria-hidden="true" className="cn-phone-side-btn -left-[2.5px] top-[112px] h-[28px]" />
      <span aria-hidden="true" className="cn-phone-side-btn -left-[2.5px] top-[154px] h-[46px]" />
      <span aria-hidden="true" className="cn-phone-side-btn -left-[2.5px] top-[210px] h-[46px]" />
      <span aria-hidden="true" className="cn-phone-side-btn -right-[2.5px] top-[158px] h-[66px]" />

      <div className="cn-phone-screen">
        {/* Dynamic island */}
        <div aria-hidden="true" className="cn-phone-island">
          <span className="cn-phone-camera" />
        </div>

        {/* Status bar */}
        {showStatusBar && (
          <div className="relative z-10 flex items-center justify-between px-6 pt-3 pb-1 text-[10px] font-bold text-[#171522]">
            <span>9:41</span>
            <div className="flex items-center gap-1 opacity-80">
              <Signal className="h-2.5 w-2.5" />
              <Wifi className="h-2.5 w-2.5" />
              <BatteryFull className="h-3 w-3" />
            </div>
          </div>
        )}

        {/* Screen body */}
        <div className="flex-1 overflow-y-auto cn-app-scroll flex flex-col">
          {children}
        </div>

        {/* Home indicator */}
        <div aria-hidden="true" className="flex justify-center pb-2 pt-1 bg-transparent">
          <span className="h-1 w-24 rounded-full bg-[#171522]/18" />
        </div>
      </div>
    </div>
  );
}
