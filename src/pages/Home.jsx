import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { Accordion } from '../components/common/Accordion';
import { HeroSection } from '../components/sections/HeroSection';
import { ValueStrip } from '../components/sections/ValueStrip';
import { FeatureBento } from '../components/sections/FeatureBento';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { ProductShowcase } from '../components/sections/ProductShowcase';
import { BenefitsSection } from '../components/sections/BenefitsSection';
import { FinalCTA } from '../components/sections/FinalCTA';
import { faqItems, homeFaqIds } from '../data/faq';

export default function Home() {
  const previewFaqs = homeFaqIds
    .map((id) => faqItems.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <SEO
        title="CircleNest — Community Management & Points-Based Participation"
        description="CircleNest brings community management, member participation, points tracking, rooms and interactive activities together in one mobile application."
      />

      <HeroSection />
      <ValueStrip />

      {/* Section 3 — Editorial Introduction */}
      <section className="py-20 sm:py-24 bg-[#FAF9FD]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Introducing CircleNest"
                title="One Platform. Every Community."
                description="CircleNest brings community organization, member participation, points management, and shared activities together in a single mobile experience."
              />
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative h-[220px] w-full max-w-[360px] flex items-center justify-center">
                {/* Abstract concentric CircleNest connection artwork */}
                <svg
                  viewBox="0 0 360 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-full w-full"
                  aria-label="Abstract CircleNest community connection illustration"
                >
                  <circle cx="180" cy="110" r="96" stroke="#E5DCFA" strokeWidth="1.5" strokeDasharray="6 6" />
                  <circle cx="180" cy="110" r="68" stroke="#C9B7FD" strokeWidth="2" />
                  <circle cx="180" cy="110" r="38" fill="url(#introGrad)" />
                  <circle cx="180" cy="110" r="16" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="48 16" transform="rotate(-35 180 110)" />
                  <circle cx="180" cy="110" r="5" fill="#FFFFFF" />
                  {/* Orbiting community nodes */}
                  <circle cx="180" cy="14" r="9" fill="#FFFFFF" stroke="#7047D7" strokeWidth="3" />
                  <circle cx="272" cy="136" r="11" fill="#F3EEFF" stroke="#7047D7" strokeWidth="3" />
                  <circle cx="88" cy="136" r="11" fill="#F3EEFF" stroke="#422080" strokeWidth="3" />
                  <circle cx="236" cy="56" r="7" fill="#A98BFA" />
                  <circle cx="124" cy="56" r="7" fill="#7047D7" />
                  <defs>
                    <linearGradient id="introGrad" x1="142" y1="72" x2="218" y2="148" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#422080" />
                      <stop offset="55%" stopColor="#7047D7" />
                      <stop offset="100%" stopColor="#A98BFA" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FeatureBento />
      <HowItWorksSection />
      <ProductShowcase />
      <BenefitsSection />

      {/* Section 8 — FAQ Preview */}
      <section className="py-20 sm:py-28 bg-white border-t border-[#E9E5F1]">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Quick answers about how CircleNest works and how points-based participation is structured."
          />

          <div className="mt-12">
            <Accordion items={previewFaqs} defaultOpenId={previewFaqs[0]?.id} />
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-full border border-[#E2D8FA] bg-[#F3EEFF] px-6 py-3 text-sm font-bold text-[#422080] hover:bg-[#EAE1FF] transition-colors"
            >
              View All FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
