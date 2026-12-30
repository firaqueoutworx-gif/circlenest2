import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { AppScreenPreview } from '../mockups/AppScreenPreview';
import { screenshots } from '../../data/screenshots';

export function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef(null);

  const active = screenshots[activeIndex];
  const prevIndex = (activeIndex - 1 + screenshots.length) % screenshots.length;
  const nextIndex = (activeIndex + 1) % screenshots.length;

  const goPrev = () => setActiveIndex(prevIndex);
  const goNext = () => setActiveIndex(nextIndex);

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const diff = e.clientX - pointerStartX.current;
    if (diff > 45) goPrev();
    if (diff < -45) goNext();
    pointerStartX.current = null;
  };

  return (
    <section className="py-20 sm:py-28 bg-white border-y border-[#E9E5F1]">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-[#F3EEFF]/80 border border-[#E5DCFA] px-5 py-14 sm:px-10 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-white/60 blur-3xl"
          />

          <div className="relative">
            <SectionHeading
              eyebrow="App Preview"
              title="Designed for the Mobile Experience"
              description="Explore the CircleNest experience through its community, points and activity interfaces."
            />

            {/* Screen Selector Pills */}
            <div
              role="tablist"
              aria-label="App preview screens"
              className="mt-10 flex flex-wrap justify-center gap-2"
            >
              {screenshots.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#7047D7] text-white shadow-[0_8px_20px_-6px_rgba(112,71,215,0.5)]'
                        : 'bg-white/90 text-[#422080] border border-[#E2D8FA] hover:bg-white'
                    }`}
                  >
                    {screen.title}
                  </button>
                );
              })}
            </div>

            {/* Interactive Phone Carousel */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="mt-12 relative flex items-center justify-center gap-4 lg:gap-10 min-h-[590px] sm:min-h-[620px] touch-pan-y"
            >
              {/* Previous Arrow */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screen"
                className="hidden sm:flex z-30 h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E2D8FA] bg-white text-[#422080] shadow-sm transition-all hover:bg-[#7047D7] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Left peeking phone (desktop) */}
              <div
                onClick={goPrev}
                role="button"
                tabIndex={-1}
                aria-hidden="true"
                className="hidden xl:block scale-[0.76] opacity-55 hover:opacity-75 transition-opacity cursor-pointer -mr-10"
              >
                <AppScreenPreview screen={screenshots[prevIndex].id} variant="light" />
              </div>

              {/* Active Center Phone */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-20 flex flex-col items-center"
                >
                  <AppScreenPreview screen={active.id} variant="dark" />
                </motion.div>
              </AnimatePresence>

              {/* Right peeking phone (desktop) */}
              <div
                onClick={goNext}
                role="button"
                tabIndex={-1}
                aria-hidden="true"
                className="hidden xl:block scale-[0.76] opacity-55 hover:opacity-75 transition-opacity cursor-pointer -ml-10"
              >
                <AppScreenPreview screen={screenshots[nextIndex].id} variant="light" />
              </div>

              {/* Next Arrow */}
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screen"
                className="hidden sm:flex z-30 h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E2D8FA] bg-white text-[#422080] shadow-sm transition-all hover:bg-[#7047D7] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Active Caption & Mobile Controls */}
            <div className="mt-8 text-center">
              <p className="text-base font-bold text-[#171522]">{active.title}</p>
              <p className="mt-1 text-sm text-[#6D687C] max-w-md mx-auto">{active.subtitle}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#7047D7]/80">
                Illustrative interface preview • Sample data
              </p>

              {/* Mobile arrows + dots */}
              <div className="mt-5 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screen"
                  className="flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E2D8FA] bg-white text-[#422080]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2">
                  {screenshots.map((screen, idx) => (
                    <button
                      key={screen.id}
                      type="button"
                      aria-label={`View ${screen.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex ? 'w-7 bg-[#7047D7]' : 'w-2 bg-[#CFC4EE]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screen"
                  className="flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E2D8FA] bg-white text-[#422080]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
