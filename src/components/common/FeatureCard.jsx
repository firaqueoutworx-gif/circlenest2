import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function FeatureCard({ icon: Icon, title, description, to, children, className = '' }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[26px] border border-[#E9E5F1] bg-white p-6 sm:p-7 shadow-[0_4px_16px_rgba(36,19,68,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4C8F5] hover:shadow-[0_18px_40px_-14px_rgba(66,32,128,0.14)] ${className}`}
    >
      <div className="flex flex-col h-full">
        {Icon && (
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7] transition-colors group-hover:bg-[#7047D7] group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <h3 className="text-xl font-bold tracking-[-0.02em] text-[#171522]">{title}</h3>
        <p className="mt-2 text-[0.95rem] leading-[1.65] text-[#6D687C]">{description}</p>
        {children && <div className="mt-5 flex-1">{children}</div>}
        {to && (
          <Link
            to={to}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7047D7] transition-colors hover:text-[#422080]"
          >
            Learn more
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}
