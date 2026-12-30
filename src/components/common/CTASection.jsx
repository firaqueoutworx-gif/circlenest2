import { Download, ArrowRight } from 'lucide-react';
import { Container } from './Container';
import { Button } from './Button';

export function CTASection({
  title = 'Your Community, Connected.',
  description = 'Bring your members, activities, and shared experiences together with CircleNest.',
  primaryLabel = 'Download CircleNest',
  primaryTo = '/download',
  secondaryLabel = 'Explore Features',
  secondaryTo = '/features',
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-cta px-6 py-14 sm:px-12 sm:py-20 text-center shadow-[0_28px_64px_-18px_rgba(36,19,68,0.45)]">
          {/* Decorative Concentric Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9B7FD]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#A98BFA]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#7047D7]/35 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-white">
              {title}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.68] text-white/80 max-w-xl mx-auto">
              {description}
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button to={primaryTo} variant="white" size="lg" className="w-full sm:w-auto">
                <Download className="h-4 w-4 text-[#7047D7]" />
                {primaryLabel}
              </Button>
              <Button to={secondaryTo} variant="outline-white" size="lg" className="w-full sm:w-auto">
                {secondaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
