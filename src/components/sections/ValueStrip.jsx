import { Users, Wallet, Sparkles, Shield } from 'lucide-react';
import { Container } from '../common/Container';

const values = [
  {
    icon: Users,
    title: 'Community Management',
    text: 'Organize circles and members in one place',
  },
  {
    icon: Wallet,
    title: 'Points Tracking',
    text: 'Clear in-app balances and activity history',
  },
  {
    icon: Sparkles,
    title: 'Interactive Activities',
    text: 'Committee rounds and number-based rooms',
  },
  {
    icon: Shield,
    title: 'Admin Controls',
    text: 'Structured tools for community organizers',
  },
];

export function ValueStrip() {
  return (
    <section className="border-y border-[#E9E5F1] bg-white">
      <Container>
        <div className="grid grid-cols-1 divide-y divide-[#E9E5F1] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {values.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#F3EEFF] text-[#7047D7]">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[0.95rem] font-bold text-[#171522]">{item.title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6D687C]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
