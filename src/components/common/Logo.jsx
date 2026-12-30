import { siteConfig } from '../../data/siteConfig';

export function LogoMark({ size = 36, dark = false, className = '' }) {
  const gradId = dark ? 'cnMarkDark' : 'cnMarkLight';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          {dark ? (
            <>
              <stop offset="0%" stopColor="#7047D7" />
              <stop offset="100%" stopColor="#A98BFA" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#422080" />
              <stop offset="52%" stopColor="#7047D7" />
              <stop offset="100%" stopColor="#A98BFA" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${gradId})`} />
      <circle
        cx="32"
        cy="32"
        r="19"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeDasharray="92 28"
        transform="rotate(-38 32 32)"
      />
      <circle
        cx="32"
        cy="32"
        r="11.4"
        stroke="#FFFFFF"
        strokeOpacity="0.88"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="55 18"
        transform="rotate(142 32 32)"
      />
      <circle cx="32" cy="32" r="4.2" fill="#FFFFFF" />
    </svg>
  );
}

export function Logo({ compact = false, dark = false, size = 36, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LogoMark size={size} dark={dark} />
      {!compact && (
        <span
          className={`text-[1.28rem] font-extrabold tracking-[-0.03em] leading-none ${
            dark ? 'text-white' : 'text-[#171522]'
          }`}
        >
          Circle
          <span className={dark ? 'text-[#C9B7FD]' : 'text-[#7047D7]'}>Nest</span>
        </span>
      )}
      <span className="sr-only">{siteConfig.brandName}</span>
    </span>
  );
}
