export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
        ? 'text-right items-end'
        : 'text-center items-center mx-auto';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-[0.04em] uppercase mb-4 ${
            dark
              ? 'bg-white/12 text-[#E4DAFF] border border-white/15'
              : 'bg-[#F3EEFF] text-[#7047D7] border border-[#E5DCFA]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              dark ? 'bg-[#C9B7FD]' : 'bg-[#7047D7]'
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-[1.12] ${
          dark ? 'text-white' : 'text-[#171522]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-[1.68] max-w-xl ${
            dark ? 'text-white/75' : 'text-[#6D687C]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
