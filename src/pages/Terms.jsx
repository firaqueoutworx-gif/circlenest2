import { ArrowUp, Info } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { siteConfig } from '../data/siteConfig';

const sections = [
  {
    id: 'acceptance',
    title: '1. Draft Terms & Acceptance',
    body: `These Terms and Conditions are a preliminary draft prepared for ${siteConfig.brandName} (${siteConfig.legalEntityName}). They must be reviewed by qualified legal counsel and updated with accurate business details before public launch.`,
  },
  {
    id: 'platform-nature',
    title: '2. Nature of CircleNest',
    body: 'CircleNest is a mobile-first community management and points-based participation platform. It is not a bank, investment service, cryptocurrency service, or real-money withdrawal platform.',
  },
  {
    id: 'points-policy',
    title: '3. Points System',
    body: 'Points displayed or managed inside CircleNest are strictly in-app participation units. CircleNest does not support cash withdrawals of points. Community administrators manage membership and points adjustments within their communities.',
  },
  {
    id: 'website-use',
    title: '4. Informational Public Website',
    body: 'This public website provides general product information and illustrative previews only. Sample names, balances, and room figures displayed inside mockups are fictional examples and do not represent live user data or guarantees of availability.',
  },
  {
    id: 'pricing-availability',
    title: '5. Pricing & Availability',
    body: 'App store listings, subscription plans, and final feature entitlements are subject to confirmation prior to release.',
  },
  {
    id: 'contact',
    title: '6. Contact Information',
    body: siteConfig.supportEmail
      ? `For questions regarding these terms, contact: ${siteConfig.supportEmail}`
      : '[Configure official contact email in src/data/siteConfig.js before launch.]',
  },
];

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms and Conditions — CircleNest"
        description="Draft Terms and Conditions for the CircleNest public website and points-based community platform."
      />

      <section className="py-14 sm:py-20 bg-[#FAF9FD]">
        <Container className="max-w-4xl">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EEFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#7047D7]">
              Legal Document Draft
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#171522]">
              Terms and Conditions
            </h1>
            <p className="mt-3 text-sm text-[#6D687C]">
              Last updated: <strong>{siteConfig.legalLastUpdated}</strong>
            </p>
          </div>

          <div className="mb-8 flex items-start gap-3 rounded-[18px] border border-[#E2D8FA] bg-[#F3EEFF]/80 p-4 text-sm text-[#422080]">
            <Info className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#7047D7]" />
            <p>
              <strong>Important Notice:</strong> This draft document has not been legally reviewed
              or approved. Replace placeholders with finalized legal terms before public launch.
            </p>
          </div>

          <nav
            aria-label="Table of contents"
            className="mb-8 rounded-[22px] border border-[#E9E5F1] bg-white p-6"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#6D687C]">
              Table of Contents
            </h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="font-semibold text-[#7047D7] hover:text-[#422080]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6 rounded-[26px] border border-[#E9E5F1] bg-white p-7 sm:p-10 shadow-xs">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="text-xl font-extrabold text-[#171522]">{s.title}</h2>
                <p className="mt-2.5 text-[0.95rem] leading-[1.75] text-[#6D687C]">{s.body}</p>
              </section>
            ))}

            <div className="pt-6 border-t border-[#E9E5F1]">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7047D7] hover:text-[#422080] cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" />
                Back to top
              </button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
