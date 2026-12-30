import { Link } from 'react-router-dom';

const variantStyles = {
  primary:
    'bg-gradient-brand text-white shadow-[0_10px_24px_-8px_rgba(112,71,215,0.5)] hover:shadow-[0_14px_30px_-8px_rgba(112,71,215,0.62)] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-[#F3EEFF] text-[#422080] border border-[#E2D8FA] hover:bg-[#EAE1FF] hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'bg-white text-[#171522] border border-[#E9E5F1] shadow-[0_2px_8px_rgba(23,21,34,0.03)] hover:border-[#7047D7]/40 hover:text-[#422080] hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-[#6D687C] hover:text-[#422080] hover:bg-[#F3EEFF]/70',
  dark:
    'bg-[#241344] text-white shadow-[0_10px_24px_-8px_rgba(36,19,68,0.45)] hover:bg-[#422080] hover:-translate-y-0.5 active:translate-y-0',
  white:
    'bg-white text-[#241344] shadow-[0_10px_28px_-8px_rgba(23,21,34,0.22)] hover:bg-[#FAF9FD] hover:-translate-y-0.5 active:translate-y-0',
  'outline-white':
    'bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm rounded-[12px] gap-1.5',
  md: 'px-5 py-2.5 text-[0.9375rem] rounded-[13px] gap-2',
  lg: 'px-6 py-3.5 text-[0.975rem] rounded-[15px] gap-2.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  const classes = `inline-flex items-center justify-center font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7047D7] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
