import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Users } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { AppScreenPreview } from '../components/mockups/AppScreenPreview';
import { CTASection } from '../components/common/CTASection';

const journeys = {
  admin: {
    label: 'Administrator Journey',
    icon: Shield,
    summary: 'Follow these steps to set up, organize, and manage a CircleNest community.',
    screen: 'members',
    steps: [
      {
        title: 'Create a community',
        description: 'Establish your community space inside CircleNest as the central home for your members.',
      },
      {
        title: 'Add community members',
        description: 'Add and organize the members who are eligible to access your community circle.',
      },
      {
        title: 'Manage member points',
        description: 'Maintain accurate in-app points balances by recording additions and deductions.',
      },
      {
        title: 'Create rooms and activities',
        description: 'Open dedicated rooms for committee rounds, Number Pulse, or number selection activities.',
      },
      {
        title: 'Monitor participation',
        description: 'Review room status, member activity, and points history in one organized dashboard.',
      },
    ],
  },
  member: {
    label: 'Member Journey',
    icon: Users,
    summary: 'See how members join their assigned communities and participate with points.',
    screen: 'dashboard',
    steps: [
      {
        title: 'Register using the mobile application',
        description: 'Create your member profile inside the CircleNest mobile app when available.',
      },
      {
        title: 'Access communities where you were added',
        description: 'Open the communities where the administrator has added your account.',
      },
      {
        title: 'View your points balance',
        description: 'Check your current in-app points balance and recent activity inside the Points Wallet.',
      },
      {
        title: 'Participate in available activities',
        description: 'Join open committee rooms, Number Pulse, and number selection sessions using points.',
      },
      {
        title: 'Track your participation',
        description: 'Review your past room entries and points activity log anytime.',
      },
    ],
  },
};

export default function HowItWorks() {
  const [role, setRole] = useState('admin');
  const active = journeys[role];

  return (
    <>
      <SEO
        title="How It Works — CircleNest"
        description="Learn how community administrators and members use CircleNest step by step to manage communities, points, and shared rooms."
      />

      <section className="relative overflow-hidden bg-[#FAF9FD] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E9E5F1]">
        <Container>
          <SectionHeading
            eyebrow="Step by Step"
            title="Simple Steps. Connected Communities."
            description="Switch between the Administrator Journey and the Member Journey to see how CircleNest fits every role."
          />

          {/* Accessible Tabs */}
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Choose user journey"
              className="inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#E5DCFA] bg-white p-1.5 shadow-xs"
            >
              {Object.entries(journeys).map(([key, data]) => {
                const selected = role === key;
                const Icon = data.icon;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`tab-${key}`}
                    aria-selected={selected}
                    aria-controls={`panel-${key}`}
                    onClick={() => setRole(key)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                      selected
                        ? 'bg-gradient-brand text-white shadow-[0_8px_20px_-6px_rgba(112,71,215,0.55)]'
                        : 'text-[#6D687C] hover:text-[#422080]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {data.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={role}
              id={`panel-${role}`}
              role="tabpanel"
              aria-labelledby={`tab-${role}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12"
            >
              {/* Vertical Timeline */}
              <div className="lg:col-span-7">
                <p className="text-base text-[#6D687C] mb-8">{active.summary}</p>
                <div className="relative space-y-6 before:absolute before:left-[21px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#E5DCFA]">
                  {active.steps.map((step, idx) => (
                    <div key={step.title} className="relative flex items-start gap-5">
                      <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-sm font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(112,71,215,0.45)]">
                        {idx + 1}
                      </span>
                      <div className="flex-1 rounded-[22px] border border-[#E9E5F1] bg-white p-5 sm:p-6 shadow-[0_4px_16px_rgba(36,19,68,0.03)]">
                        <h3 className="text-lg font-extrabold text-[#171522]">{step.title}</h3>
                        <p className="mt-1.5 text-[0.95rem] leading-[1.65] text-[#6D687C]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preview Phone */}
              <div className="lg:col-span-5 flex justify-center lg:sticky lg:top-28">
                <div className="rounded-[32px] border border-[#E5DCFA] bg-[#F3EEFF]/70 p-8 sm:p-10">
                  <AppScreenPreview screen={active.screen} variant="dark" />
                  <p className="mt-4 text-center text-xs font-semibold text-[#6D687C]">
                    Illustrative {role === 'admin' ? 'Admin' : 'Member'} Preview
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
