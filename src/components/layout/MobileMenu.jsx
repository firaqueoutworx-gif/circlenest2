import { useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ChevronRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { Button } from '../common/Button';
import { mainNavLinks, secondaryNavLinks } from '../../data/navigation';

export function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const allLinks = [...mainNavLinks, ...secondaryNavLinks, { label: 'Contact', to: '/contact' }];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171522]/40 backdrop-blur-xs"
          />

          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 right-0 flex h-full w-full max-w-[340px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E9E5F1] px-5 py-4">
              <Link to="/" onClick={onClose} aria-label="CircleNest Home">
                <Logo size={34} />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E5F1] text-[#171522] hover:bg-[#F3EEFF] hover:text-[#7047D7] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5">
              <ul className="space-y-1">
                {allLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-[14px] px-4 py-3 text-[1rem] font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#F3EEFF] text-[#422080]'
                            : 'text-[#171522] hover:bg-[#FAF9FD] hover:text-[#7047D7]'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E9E5F1] p-5 bg-[#FAF9FD]">
              <Button to="/download" onClick={onClose} className="w-full" size="lg">
                <Download className="h-4 w-4" />
                Download App
              </Button>
              <p className="mt-3 text-center text-xs text-[#6D687C]">
                Points-based community participation platform.
              </p>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
