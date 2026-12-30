import { CheckCircle2, Info } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { AppScreenPreview } from '../components/mockups/AppScreenPreview';
import { CTASection } from '../components/common/CTASection';
import { featuresList } from '../data/features';

export default function Features() {
  return (
    <>
      <SEO
        title="Features — CircleNest"
        description="Explore CircleNest features including community management, points wallet, committee activities, Number Pulse, number selection, rooms, and admin controls."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FAF9FD] pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-[#E9E5F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[#F3EEFF] blur-3xl"
        />
        <Container className="relative">
          <SectionHeading
            eyebrow="Platform Features"
            title="Powerful Features. Meaningful Connections."
            description="Discover the tools that make CircleNest a complete community participation experience."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {featuresList.map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                className="rounded-full border border-[#E5DCFA] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#422080] hover:bg-[#F3EEFF] transition-colors"
              >
                {f.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Alternating Feature Sections */}
      <section className="py-10 sm:py-16">
        <Container className="space-y-16 sm:space-y-24">
          {featuresList.map((feature, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={feature.id}
                id={feature.id}
                className="scroll-mt-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EEFF] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#7047D7]">
                    {feature.badge}
                  </span>
                  <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#171522] leading-[1.15]">
                    {feature.title}
                  </h2>
                  <p className="mt-4 text-[1rem] leading-[1.7] text-[#6D687C]">
                    {feature.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {feature.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-[0.95rem] text-[#171522]">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7047D7] mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {feature.note && (
                    <div className="mt-6 flex items-start gap-3 rounded-[18px] border border-[#E2D8FA] bg-[#F3EEFF]/80 p-4 text-sm text-[#422080]">
                      <Info className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#7047D7]" />
                      <p className="font-medium leading-relaxed">{feature.note}</p>
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-6 flex justify-center ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative flex items-center justify-center rounded-[32px] border border-[#E5DCFA] bg-[#F3EEFF]/60 p-8 sm:p-12 w-full max-w-[460px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 rounded-full bg-white/65 blur-2xl"
                    />
                    <div className="relative scale-[0.92] sm:scale-100">
                      <AppScreenPreview
                        screen={feature.screen}
                        variant={reversed ? 'light' : 'dark'}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <CTASection />
    </>
  );
}
