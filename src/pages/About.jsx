import { HeartHandshake, Sparkles, Eye, Lightbulb, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { CTASection } from '../components/common/CTASection';

const coreValues = [
  {
    icon: HeartHandshake,
    title: 'Community',
    description: 'Everything we design revolves around helping groups stay organized and connected.',
  },
  {
    icon: Sparkles,
    title: 'Simplicity',
    description: 'Clear navigation, focused screens, and thoughtful flows that feel natural on mobile.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Visible points logs, clear room rules, and honest communication about what the product offers.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Modern interactive experiences built to make shared participation more engaging.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust',
    description: 'Respectful product positioning with clear distinctions around points-based participation.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About CircleNest"
        description="Learn about the vision, mission, and core values behind CircleNest — a community management and points-based participation platform."
      />

      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-[#FAF9FD] pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-[#E9E5F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full border border-[#7047D7]/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-[310px] w-[310px] rounded-full border border-[#A98BFA]/20"
        />
        <Container className="relative max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2D8FA] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.04em] text-[#7047D7]">
            About CircleNest
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#171522]">
            Building Better Connections{' '}
            <span className="text-gradient-brand">Through Technology.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl leading-[1.7] text-[#6D687C] max-w-2xl mx-auto">
            CircleNest is designed to simplify how communities organize, participate, and stay
            connected.
          </p>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-[#E9E5F1] bg-[#FAF9FD] p-8 sm:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#7047D7]">
                Our Mission
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#171522] leading-snug">
                Make community management and shared participation simpler through intuitive
                technology.
              </h2>
            </div>

            <div className="rounded-[28px] border border-[#2F1A58] bg-[#241344] p-8 sm:p-10 text-white">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#C9B7FD]">
                Our Vision
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] leading-snug">
                Create a connected digital environment where communities can organize, participate,
                and grow together.
              </h2>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-[#FAF9FD] border-t border-[#E9E5F1]">
        <Container>
          <SectionHeading
            eyebrow="What Guides Us"
            title="Core Values"
            description="The principles that shape every screen, interaction, and product decision in CircleNest."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-[24px] border border-[#E9E5F1] bg-white p-7 transition-all hover:border-[#D4C8F5] hover:shadow-[0_14px_34px_-14px_rgba(66,32,128,0.12)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7]">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#171522]">{value.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-[1.65] text-[#6D687C]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
