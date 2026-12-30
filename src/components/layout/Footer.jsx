import { Link } from 'react-router-dom';
import { Container } from '../common/Container';
import { Logo } from '../common/Logo';
import { footerColumns } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();
  const activeSocials = Object.entries(siteConfig.socialLinks || {}).filter(
    ([, url]) => typeof url === 'string' && url.trim().length > 0
  );

  return (
    <footer className="relative overflow-hidden bg-[#1D1136] text-white">
      {/* Subtle concentric background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[290px] w-[290px] rounded-full border border-[#A98BFA]/15"
      />

      <Container className="relative py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="CircleNest Home" className="inline-block">
              <Logo dark size={38} />
            </Link>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-[1.7] text-white/70">
              CircleNest brings communities, members, points and shared activities together in one
              mobile experience.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-[#DFD5FE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A98BFA]" />
              Points-based community participation only
            </p>

            {activeSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {activeSocials.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold capitalize text-white/80 hover:border-[#A98BFA] hover:text-white transition-colors"
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Columns 2-4: Links */}
          {footerColumns.map((col) => (
            <div key={col.title} className="lg:col-span-2 first:lg:col-start-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#C9B7FD]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[0.9375rem] text-white/72 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">
            &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/65">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
