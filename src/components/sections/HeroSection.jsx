import { motion } from 'framer-motion';
import { Download, ArrowRight, CheckCircle2, Wallet, Users, Sparkles } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AppScreenPreview } from '../mockups/AppScreenPreview';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9FD] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--cn-gradient-hero)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[10%] h-[540px] w-[540px] rounded-full border border-[#7047D7]/10 hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[13%] top-[16%] h-[410px] w-[410px] rounded-full border border-[#A98BFA]/18 hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#F3EEFF] blur-3xl opacity-80"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2D8FA] bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-[0.03em] text-[#422080] shadow-[0_2px_10px_rgba(112,71,215,0.08)]">
              <span className="h-2 w-2 rounded-full bg-[#7047D7]" />
              Community. Participation. Together.
            </span>

            <h1 className="mt-6 text-[2.6rem] sm:text-[3.4rem] lg:text-[4rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#171522]">
              Bring Your{' '}
              <span className="text-gradient-brand">Community Closer.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.04rem] sm:text-[1.125rem] leading-[1.7] text-[#6D687C]">
              Manage communities, organize members, track points, and create engaging shared
              experiences — all from one beautifully simple mobile app.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button to="/download" size="lg" className="w-full sm:w-auto">
                <Download className="h-4 w-4" />
                Download CircleNest
              </Button>
              <Button to="/features" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Features
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Subtle product indicators */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#6D687C]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#7047D7]" />
                Mobile-first experience
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#7047D7]" />
                Points-based participation
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#7047D7]" />
                Admin-managed circles
              </span>
            </div>
          </motion.div>

          {/* Right column: Layered smartphone mockups */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end min-h-[540px] sm:min-h-[620px]">
            {/* Ambient glow behind phones */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-12 bottom-12 rounded-full bg-gradient-brand opacity-[0.14] blur-3xl"
            />

            {/* Secondary Phone: Points Wallet (desktop/tablet) */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotate: 6, y: 24 }}
              animate={{ opacity: 1, x: 0, rotate: 7, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block absolute right-0 lg:-right-2 top-14 scale-[0.78] lg:scale-[0.82] origin-top-right z-10 opacity-95"
            >
              <AppScreenPreview screen="wallet" variant="light" />
            </motion.div>

            {/* Primary Phone: Home Dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 sm:-translate-x-12 lg:-translate-x-24 scale-[0.94] sm:scale-100"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <AppScreenPreview screen="dashboard" variant="dark" />
              </motion.div>
            </motion.div>

            {/* Floating UI Card 1: Points Balance (illustrative) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:flex items-center gap-3 absolute left-0 lg:-left-2 top-[22%] z-30 rounded-[18px] border border-[#E9E5F1] bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(36,19,68,0.22)] backdrop-blur-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EEFF] text-[#7047D7]">
                <Wallet className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-[#6D687C]">Illustrative Points</p>
                <p className="text-sm font-extrabold text-[#171522]">+240 pts added</p>
              </div>
            </motion.div>

            {/* Floating UI Card 2: Community Room */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:flex items-center gap-3 absolute right-2 bottom-10 z-30 rounded-[18px] border border-[#E9E5F1] bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(36,19,68,0.22)] backdrop-blur-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-[#6D687C]">Interactive Room</p>
                <p className="text-sm font-extrabold text-[#171522]">Number Pulse 1–10</p>
              </div>
            </motion.div>

            {/* Floating Mini Pill: Members */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:flex items-center gap-2 absolute left-8 bottom-6 z-30 rounded-full border border-[#E5DCFA] bg-white/95 px-3.5 py-2 shadow-[0_12px_28px_-10px_rgba(66,32,128,0.18)]"
            >
              <Users className="h-3.5 w-3.5 text-[#7047D7]" />
              <span className="text-xs font-bold text-[#422080]">Preview UI • Sample Data</span>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
