import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Download, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { Logo } from '../common/Logo';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { MobileMenu } from './MobileMenu';
import { mainNavLinks, secondaryNavLinks } from '../../data/navigation';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 12;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'glass-panel border-b border-[#E9E5F1] shadow-[0_6px_24px_-12px_rgba(36,19,68,0.10)]'
            : 'bg-[#FAF9FD]/85 backdrop-blur-md border-b border-[#E9E5F1]/60'
        }`}
      >
        <Container>
          <div className="flex h-[74px] items-center justify-between gap-4">
            {/* Left: Brand Logo */}
            <Link
              to="/"
              aria-label="CircleNest Home"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7047D7] rounded-xl"
            >
              <Logo size={36} />
            </Link>

            {/* Center: Desktop Nav */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
              {mainNavLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 text-[0.9375rem] font-semibold rounded-[12px] transition-colors ${
                      isActive
                        ? 'text-[#422080]'
                        : 'text-[#6D687C] hover:text-[#7047D7] hover:bg-[#F3EEFF]/60'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="navActiveIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-x-3 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-brand"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right: FAQ + Download CTA */}
            <div className="hidden lg:flex items-center gap-2.5">
              {secondaryNavLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2 text-[0.9375rem] font-semibold rounded-[12px] transition-colors ${
                      isActive
                        ? 'text-[#422080] bg-[#F3EEFF]'
                        : 'text-[#6D687C] hover:text-[#7047D7] hover:bg-[#F3EEFF]/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Button to="/download" size="sm" className="px-4 py-2.5 rounded-[13px]">
                <Download className="h-4 w-4" />
                Download App
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <Button
                to="/download"
                size="sm"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-[12px]"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </Button>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#E9E5F1] bg-white text-[#171522] shadow-xs hover:border-[#7047D7]/40 hover:text-[#7047D7] transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
