import { CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { Accordion } from '../components/common/Accordion';
import { pricingPlans, comparisonRows, pricingFaq } from '../data/pricing';

export default function Pricing() {
  return (
    <>
      <SEO
        title="Pricing — CircleNest"
        description="View CircleNest plan information. Pricing and final entitlements are coming soon."
      />

      <section className="bg-[#FAF9FD] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E9E5F1]">
        <Container>
          <SectionHeading
            eyebrow="Plans & Availability"
            title="Simple and Transparent Plans"
            description="Official plan pricing and final feature entitlements are being finalized and will be published here when confirmed."
          />

          <div className="mt-8 mx-auto max-w-2xl flex items-start gap-3 rounded-[18px] border border-[#E2D8FA] bg-[#F3EEFF]/80 px-5 py-4 text-sm text-[#422080]">
            <Info className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#7047D7]" />
            <p className="leading-relaxed">
              This website does not process payments or subscriptions. All prices below are marked
              as <strong>Pricing coming soon</strong> until officially confirmed.
            </p>
          </div>

          {/* Plan Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-[28px] p-7 sm:p-9 border transition-all ${
                  plan.featured
                    ? 'bg-[#241344] text-white border-[#3B216E] shadow-[0_24px_56px_-18px_rgba(36,19,68,0.42)]'
                    : 'bg-white text-[#171522] border-[#E9E5F1] shadow-[0_8px_28px_-12px_rgba(36,19,68,0.08)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-2xl font-extrabold">{plan.name}</h2>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      plan.featured
                        ? 'bg-white/15 text-[#E4DAFF]'
                        : 'bg-[#F3EEFF] text-[#422080]'
                    }`}
                  >
                    Coming soon
                  </span>
                </div>
                <p
                  className={`mt-1 text-sm font-medium ${
                    plan.featured ? 'text-[#C9B7FD]' : 'text-[#7047D7]'
                  }`}
                >
                  {plan.tagline}
                </p>

                <div className="mt-6 pb-6 border-b border-current/12">
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {plan.priceLabel}
                  </p>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      plan.featured ? 'text-white/75' : 'text-[#6D687C]'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {plan.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className={`h-4.5 w-4.5 shrink-0 mt-0.5 ${
                          plan.featured ? 'text-[#C9B7FD]' : 'text-[#7047D7]'
                        }`}
                      />
                      <span className={plan.featured ? 'text-white/88' : 'text-[#171522]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    to={plan.ctaTo}
                    variant={plan.featured ? 'white' : 'primary'}
                    className="w-full"
                    size="lg"
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-white">
        <Container className="max-w-4xl">
          <SectionHeading
            title="Plan Comparison Overview"
            description="Final entitlements will be updated once official plans are announced."
          />

          <div className="mt-10 overflow-x-auto rounded-[24px] border border-[#E9E5F1] bg-white shadow-xs">
            <table className="w-full min-w-[540px] text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9FD] border-b border-[#E9E5F1]">
                  <th className="px-6 py-4 text-sm font-bold text-[#171522]">Capability</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#422080]">Free</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#422080]">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E5F1] text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#FAF9FD]/60 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#171522]">{row.feature}</td>
                    <td className="px-6 py-4 text-[#6D687C]">{row.free}</td>
                    <td className="px-6 py-4 text-[#6D687C]">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Pricing FAQ */}
      <section className="py-20 bg-[#FAF9FD] border-t border-[#E9E5F1]">
        <Container className="max-w-3xl">
          <SectionHeading title="Pricing Questions" />
          <div className="mt-10">
            <Accordion items={pricingFaq} defaultOpenId={pricingFaq[0]?.id} />
          </div>
        </Container>
      </section>
    </>
  );
}
