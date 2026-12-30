import { Smartphone, Clock, ArrowRight, CheckCircle2, Sparkles, Wallet, Users } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { AppScreenPreview } from '../components/mockups/AppScreenPreview';
import { Accordion } from '../components/common/Accordion';
import { siteConfig } from '../data/siteConfig';

const downloadFaqs = [
  {
    id: 'dl-availability',
    question: 'When will the Google Play Store listing be available?',
    answer:
      'Once the official Google Play Store listing is published, its direct link will be configured and enabled right here on the Download page.',
  },
  {
    id: 'dl-ios',
    question: 'Is there an iOS version available?',
    answer:
      'CircleNest is focused on mobile availability via Android / Google Play first. No iOS release is currently announced.',
  },
  {
    id: 'dl-points',
    question: 'Does the app support real-money withdrawals?',
    answer:
      'No. CircleNest is a points-based community participation platform and does not support real-money withdrawals.',
  },
];

export default function Download() {
  const hasPlayUrl = Boolean(siteConfig.googlePlayUrl && siteConfig.googlePlayUrl.trim());

  return (
    <>
      <SEO
        title="Download App — CircleNest"
        description="Check CircleNest mobile app availability and explore the mobile-first community experience."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-cta text-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-[340px] w-[340px] rounded-full border border-[#C9B7FD]/18"
        />

        <Container className="relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#E9E2FF]">
                <Smartphone className="h-3.5 w-3.5" />
                Mobile Experience
              </span>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] leading-[1.08]">
                Take Your Community Everywhere.
              </h1>
              <p className="mt-5 text-lg leading-[1.7] text-white/80 max-w-xl">
                Experience CircleNest on your mobile device and keep your community activities
                together.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                {hasPlayUrl && siteConfig.appAvailable ? (
                  <Button
                    href={siteConfig.googlePlayUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="white"
                    size="lg"
                  >
                    Get it on Google Play
                    <ArrowRight className="h-4 w-4 text-[#7047D7]" />
                  </Button>
                ) : (
                  <div className="inline-flex items-center justify-center gap-2.5 rounded-[15px] border border-white/25 bg-white/12 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm">
                    <Clock className="h-4 w-4 text-[#C9B7FD]" />
                    Get it on Google Play — App listing coming soon
                  </div>
                )}

                <Button to="/features" variant="outline-white" size="lg">
                  Explore Features
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C9B7FD]" />
                  Community rooms
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C9B7FD]" />
                  Points wallet &amp; history
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C9B7FD]" />
                  Interactive activities
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative scale-[0.94] sm:scale-100">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-full bg-[#A98BFA]/25 blur-3xl"
                />
                <div className="relative">
                  <AppScreenPreview screen="dashboard" variant="dark" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white border-b border-[#E9E5F1]">
        <Container>
          <SectionHeading
            eyebrow="Inside the App"
            title="Key Mobile Features"
            description="Built for clarity and ease of use across communities, points, and shared rooms."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: 'Organized Communities',
                text: 'Access communities where your administrator has added you and switch between them smoothly.',
              },
              {
                icon: Wallet,
                title: 'Points Wallet',
                text: 'Check your current in-app points balance and browse additions, deductions, and history.',
              },
              {
                icon: Sparkles,
                title: 'Interactive Rooms',
                text: 'Participate in committee rounds, Number Pulse (1–10), and Number Selection (0–9).',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-[#E9E5F1] bg-[#FAF9FD] p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F3EEFF] text-[#7047D7]">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#171522]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6D687C]">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Download FAQ */}
      <section className="py-20 bg-[#FAF9FD]">
        <Container className="max-w-3xl">
          <SectionHeading title="Availability Questions" />
          <div className="mt-10">
            <Accordion items={downloadFaqs} defaultOpenId={downloadFaqs[0]?.id} />
          </div>
        </Container>
      </section>
    </>
  );
}
