import { CheckCircle2, Smartphone, ShieldCheck, Layers, Users, Wallet, LayoutGrid } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

const benefits = [
  {
    icon: Users,
    title: 'Simple community organization',
    description: 'Group members clearly inside dedicated circles managed by administrators.',
  },
  {
    icon: Wallet,
    title: 'Clear points tracking',
    description: 'Review balances, additions, and deductions inside a transparent activity log.',
  },
  {
    icon: CheckCircle2,
    title: 'Easy member participation',
    description: 'Members can browse available rooms and join shared activities effortlessly.',
  },
  {
    icon: LayoutGrid,
    title: 'Flexible room management',
    description: 'Organize committee rounds, Number Pulse, and digit selection in separate rooms.',
  },
  {
    icon: ShieldCheck,
    title: 'Centralized admin controls',
    description: 'Keep membership, points, and activity availability coordinated from one place.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-first experience',
    description: 'Thoughtfully crafted for smooth, one-handed everyday use on mobile devices.',
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF9FD]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Abstract Brand Illustration */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px] border border-[#E5DCFA] bg-white p-8 sm:p-10 shadow-[0_20px_50px_-20px_rgba(66,32,128,0.16)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F3EEFF]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-[#EAE1FF]/60"
              />

              <div className="relative space-y-4">
                <div className="rounded-[22px] bg-gradient-brand p-5 text-white shadow-[0_14px_30px_-10px_rgba(112,71,215,0.45)]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/80">CircleNest Ecosystem</span>
                    <Layers className="h-4 w-4 text-white/85" />
                  </div>
                  <p className="mt-3 text-xl font-extrabold tracking-tight">
                    Communities. Points. Rooms.
                  </p>
                  <p className="mt-1 text-xs text-white/80">
                    One connected mobile experience built around shared participation.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[18px] border border-[#E9E5F1] bg-[#FAF9FD] p-4">
                    <p className="text-[11px] font-semibold text-[#6D687C]">Participation Model</p>
                    <p className="mt-1 text-sm font-extrabold text-[#171522]">Points-Based</p>
                  </div>
                  <div className="rounded-[18px] border border-[#E9E5F1] bg-[#FAF9FD] p-4">
                    <p className="text-[11px] font-semibold text-[#6D687C]">Cash Withdrawals</p>
                    <p className="mt-1 text-sm font-extrabold text-[#422080]">Not Supported</p>
                  </div>
                </div>

                <div className="rounded-[18px] border border-[#E9E5F1] bg-white p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#171522]">
                    <span>Structured Activity Rooms</span>
                    <span className="text-[#7047D7]">3 Types</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Committee', 'Number Pulse', 'Number Selection'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-bold text-[#422080]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Benefit List */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Why CircleNest"
              title="Built for Connected Communities"
              description="Every detail is designed to reduce friction for administrators while keeping participation clear and engaging for members."
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="flex items-start gap-3.5 rounded-[20px] border border-[#E9E5F1] bg-white p-5 transition-colors hover:border-[#D4C8F5]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#F3EEFF] text-[#7047D7]">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[0.98rem] font-bold text-[#171522]">{b.title}</h3>
                    <p className="mt-1 text-sm leading-[1.6] text-[#6D687C]">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
