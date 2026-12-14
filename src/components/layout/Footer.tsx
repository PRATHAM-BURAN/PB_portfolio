import { ArrowUpRight, Mail } from 'lucide-react';
import { personalData } from '../../data/personal';
import { navItems } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-cream/60 py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-semibold text-charcoal">
              {personalData.displayName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {personalData.footerTagline}
            </p>
            <a
              href={`mailto:${personalData.email}`}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-rose-deep underline-offset-4 hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {personalData.email}
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-y-1.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[36px] items-center text-muted transition-colors hover:text-charcoal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Connect
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {personalData.socials
                .filter((s) => s.id !== 'phone')
                .map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noreferrer noopener' : undefined}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-muted transition-colors hover:text-charcoal"
                    >
                      <span>{social.label}</span>
                      {social.external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {personalData.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
