import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users,
  Wallet,
  Layers,
  Sparkles,
  LayoutGrid,
  SlidersHorizontal,
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function FeatureBento() {
  return (
    <section className="py-20 sm:py-28 bg-white border-y border-[#E9E5F1]">
      <Container>
        <SectionHeading
          eyebrow="Platform Capabilities"
          title="Everything Your Community Needs"
          description="Powerful tools designed to make community management simple and engaging."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* Card 1: Community Management (Large 7 cols) */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-7 group relative overflow-hidden rounded-[28px] border border-[#E9E5F1] bg-[#FAF9FD] p-7 sm:p-8 transition-all duration-300 hover:border-[#D4C8F5] hover:shadow-[0_20px_48px_-18px_rgba(66,32,128,0.16)]"
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7]">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.025em] text-[#171522]">
                  Community Management
                </h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-[1.65] text-[#6D687C]">
                  Organize members and manage community participation from one central experience.
                </p>
              </div>

              {/* Mini Dashboard UI */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-[20px] border border-[#E9E5F1] bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#171522]">Northside Circle</span>
                    <span className="rounded-full bg-[#F3EEFF] px-2 py-0.5 text-[10px] font-bold text-[#422080]">
                      Admin
                    </span>
                  </div>
                  <div className="mt-3 flex items-center -space-x-2">
                    {['AM', 'MK', 'RS', 'PD'].map((init, i) => (
                      <span
                        key={init}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${
                          i === 0 ? 'bg-gradient-brand text-white' : 'bg-[#F3EEFF] text-[#422080]'
                        }`}
                      >
                        {init}
                      </span>
                    ))}
                    <span className="flex h-8 items-center justify-center rounded-full border-2 border-white bg-[#FAF9FD] px-2.5 text-[10px] font-semibold text-[#6D687C]">
                      +20
                    </span>
                  </div>
                </div>

                <div className="rounded-[20px] border border-[#E9E5F1] bg-white p-4 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#171522]">Weekend Club</span>
                    <span className="rounded-full bg-[#E9F7F0] px-2 py-0.5 text-[10px] font-bold text-[#1F7A52]">
                      Active
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[#6D687C]">
                    Multiple community associations supported where permitted.
                  </p>
                </div>
              </div>

              <Link
                to="/features#community-management"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7047D7] hover:text-[#422080]"
              >
                Explore Community Management
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Points Wallet (5 cols) */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-5 group relative overflow-hidden rounded-[28px] border border-[#2F1A58] bg-[#241344] p-7 sm:p-8 text-white transition-all duration-300 hover:shadow-[0_24px_54px_-16px_rgba(36,19,68,0.45)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10"
            />
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/12 text-[#C9B7FD]">
              <Wallet className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.025em]">Points Wallet</h3>
            <p className="mt-2 text-[0.95rem] leading-[1.65] text-white/75">
              Track member points and activity with a clear, transparent points-based system.
            </p>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center justify-between rounded-[16px] bg-white/10 border border-white/12 px-4 py-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/90">
                  <ArrowDownLeft className="h-4 w-4 text-[#8FF0BE]" />
                  Admin Addition
                </span>
                <span className="text-xs font-extrabold text-[#8FF0BE]">+300 pts</span>
              </div>
              <div className="flex items-center justify-between rounded-[16px] bg-white/8 border border-white/10 px-4 py-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/85">
                  <ArrowUpRight className="h-4 w-4 text-[#C9B7FD]" />
                  Activity Entry
                </span>
                <span className="text-xs font-extrabold text-[#C9B7FD]">-50 pts</span>
              </div>
            </div>

            <Link
              to="/features#points-wallet"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C9B7FD] hover:text-white"
            >
              Explore Points Wallet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Card 3: Committee Activities (4 cols) */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-4 group rounded-[28px] border border-[#E9E5F1] bg-[#F3EEFF]/60 p-7 transition-all duration-300 hover:bg-white hover:border-[#D4C8F5] hover:shadow-[0_18px_40px_-14px_rgba(66,32,128,0.14)]"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-[#7047D7] shadow-xs">
              <Layers className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-[#171522]">
              Committee Activities
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-[1.65] text-[#6D687C]">
              Organize point-based committee activities and manage participation.
            </p>
            <div className="mt-5 rounded-[16px] border border-[#E5DCFA] bg-white p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#6D687C]">Illustrative Pool</span>
                <span className="font-extrabold text-[#7047D7]">1,200 pts</span>
              </div>
              <div className="mt-2.5 h-2 rounded-full bg-[#F3EEFF] overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-brand" />
              </div>
            </div>
            <Link
              to="/features#committee-management"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7047D7] hover:text-[#422080]"
            >
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Card 4: Interactive Games (4 cols) */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-4 group rounded-[28px] border border-[#E9E5F1] bg-white p-7 transition-all duration-300 hover:border-[#D4C8F5] hover:shadow-[0_18px_40px_-14px_rgba(66,32,128,0.14)]"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7]">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-[#171522]">
              Interactive Games
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-[1.65] text-[#6D687C]">
              Create engaging number-based activities for community members.
            </p>
            <div className="mt-5 grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <span
                  key={n}
                  className={`flex h-9 items-center justify-center rounded-[10px] text-xs font-extrabold ${
                    n === 7
                      ? 'bg-gradient-brand text-white shadow-[0_6px_16px_-4px_rgba(112,71,215,0.6)]'
                      : 'bg-[#F3EEFF]/80 text-[#422080]'
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
            <Link
              to="/features#number-pulse"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7047D7] hover:text-[#422080]"
            >
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Card 5: Room Management (4 cols) */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-4 group rounded-[28px] border border-[#E9E5F1] bg-[#FAF9FD] p-7 transition-all duration-300 hover:bg-white hover:border-[#D4C8F5] hover:shadow-[0_18px_40px_-14px_rgba(66,32,128,0.14)]"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7]">
              <LayoutGrid className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-[#171522]">
              Room Management
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-[1.65] text-[#6D687C]">
              Create and organize rooms for shared community activities.
            </p>
            <div className="mt-5 space-y-2">
              {['Evening Committee', 'Number Pulse Room'].map((room) => (
                <div
                  key={room}
                  className="flex items-center justify-between rounded-[12px] border border-[#E9E5F1] bg-white px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-[#171522]">{room}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1F7A52]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A52]" />
                    Open
                  </span>
                </div>
              ))}
            </div>
            <Link
              to="/features#room-management"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7047D7] hover:text-[#422080]"
            >
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Card 6: Admin Controls (Full width horizontal card) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 lg:col-span-12 group rounded-[28px] border border-[#E9E5F1] bg-gradient-to-r from-white via-[#FAF9FD] to-[#F3EEFF]/80 p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all duration-300 hover:border-[#D4C8F5] hover:shadow-[0_18px_40px_-14px_rgba(66,32,128,0.12)]"
          >
            <div className="max-w-xl">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7]">
                <SlidersHorizontal className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-[#171522]">
                Admin Controls
              </h3>
              <p className="mt-2 text-[0.95rem] leading-[1.65] text-[#6D687C]">
                Give administrators the tools to organize and manage their communities — from
                member rosters and points adjustments to room availability and activities.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              {['Member rosters', 'Points updates', 'Room status', 'Activity oversight'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#E2D8FA] bg-white px-4 py-2 text-xs font-semibold text-[#422080] shadow-xs"
                  >
                    {chip}
                  </span>
                )
              )}
              <Link
                to="/features#admin-controls"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#7047D7] px-5 py-2 text-xs font-bold text-white hover:bg-[#5E35C6] transition-colors"
              >
                Explore Controls
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
