import { useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Also Built', href: '#also-built' },
  { label: 'About & Contact', href: '#about-contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = portfolioData;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#046A38] via-[#0B874B] to-[#C89216]"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap font-sans text-base font-bold tracking-tight text-ink transition-colors hover:text-signal"
        >
          {profile.shortName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`mailto:${profile.links.email}`}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-ink px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
          >
            <Mail className="h-3.5 w-3.5" />
            Email Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-ink hover:text-ink md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-line bg-surface px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
