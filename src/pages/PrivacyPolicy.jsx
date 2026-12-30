import { ArrowUp, Info } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { siteConfig } from '../data/siteConfig';

const sections = [
  {
    id: 'overview',
    title: '1. Overview & Draft Status',
    body: `This Privacy Policy is a preliminary draft prepared for ${siteConfig.brandName} (${siteConfig.legalEntityName}). It must be reviewed, completed with verified legal entity details, and approved before public launch.`,
  },
  {
    id: 'public-website',
    title: '2. This Public Website',
    body: 'This public website is a static, frontend-only informational site. It does not include user accounts, login forms, databases, server-side message submission, payment processing, or real-money wallets. If you use the Contact page form, your message is prepared locally in your browser and is not transmitted to any server by this website.',
  },
  {
    id: 'mobile-app',
    title: '3. Separate Mobile Application',
    body: 'The CircleNest mobile application is a separate product from this public website. Before launching the mobile app, this section should be updated with the exact categories of data collected by the mobile app, how that data is processed, retention timelines, and any applicable platform permissions.',
  },
  {
    id: 'points-nature',
    title: '4. Points-Based Participation',
    body: 'CircleNest is structured as a points-based community participation platform. Points displayed inside the application are not a bank balance, investment account, or cash withdrawal service.',
  },
  {
    id: 'contact',
    title: '5. Contact Details',
    body: siteConfig.supportEmail
      ? `For privacy inquiries, contact: ${siteConfig.supportEmail}`
      : '[Configure official privacy / support email in src/data/siteConfig.js before launch.]',
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy — CircleNest"
        description="Draft Privacy Policy distinguishing between the static CircleNest public website and the separate CircleNest mobile application."
      />

      <section className="py-14 sm:py-20 bg-[#FAF9FD]">
        <Container className="max-w-4xl">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EEFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#7047D7]">
              Legal Document Draft
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#171522]">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-[#6D687C]">
              Last updated: <strong>{siteConfig.legalLastUpdated}</strong>
            </p>
          </div>

          <div className="mb-8 flex items-start gap-3 rounded-[18px] border border-[#E2D8FA] bg-[#F3EEFF]/80 p-4 text-sm text-[#422080]">
            <Info className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#7047D7]" />
            <p>
              <strong>Important Notice:</strong> This draft template has not been legally reviewed
              or approved. Replace bracketed placeholders with your actual legal and data-handling
              practices prior to launch.
            </p>
          </div>

          {/* Table of Contents */}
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

          {/* Sections */}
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
