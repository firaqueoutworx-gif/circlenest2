import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const scrollY = useScrollPosition();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  const showButton = scrollY > 520;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DCFA] bg-white/95 text-[#422080] shadow-[0_10px_28px_-6px_rgba(36,19,68,0.2)] backdrop-blur-md transition-all duration-300 cursor-pointer hover:bg-[#7047D7] hover:text-white hover:border-[#7047D7] ${
        showButton
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
