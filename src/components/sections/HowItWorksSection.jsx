import { motion } from 'framer-motion';
import { FolderPlus, UserPlus, Wallet, PlayCircle, ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

const steps = [
  {
    number: '01',
    icon: FolderPlus,
    title: 'Create a Community',
    description: 'Set up your dedicated community space inside CircleNest in moments.',
  },
  {
    number: '02',
    icon: UserPlus,
    title: 'Add Your Members',
    description: 'Organize and add the members who belong to your community circle.',
  },
  {
    number: '03',
    icon: Wallet,
    title: 'Manage Points and Rooms',
    description: 'Maintain member points and create rooms for structured shared activities.',
  },
  {
    number: '04',
    icon: PlayCircle,
    title: 'Start Participating',
    description: 'Join committees, Number Pulse, and number selection rooms together.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF9FD]">
      <Container>
        <SectionHeading
          eyebrow="Simple Workflow"
          title="Getting Started Is Simple"
          description="Four straightforward steps to bring your community, points, and shared rooms together."
        />

        <div className="relative mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#E9E5F1] via-[#C9B7FD] to-[#E9E5F1]"
          />

          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col rounded-[24px] border border-[#E9E5F1] bg-white p-6 shadow-[0_6px_20px_-10px_rgba(36,19,68,0.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-[16px] bg-gradient-brand text-white shadow-[0_10px_22px_-8px_rgba(112,71,215,0.5)]">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="text-2xl font-extrabold tracking-tight text-[#EAE1FF]">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold tracking-[-0.02em] text-[#171522]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#6D687C]">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/how-it-works" variant="secondary" size="lg">
            See How It Works
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
