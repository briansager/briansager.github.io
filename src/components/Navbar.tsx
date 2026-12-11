import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Command, Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const navItems = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
        className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 font-sans text-sm font-extrabold uppercase tracking-tight text-ink"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface transition-colors group-hover:border-signal/60">
            <Terminal className="h-4 w-4 text-signal" />
          </span>
          <span>{portfolioData.profile.shortName}</span>
          <span className="kda-diamond hidden sm:inline-block" aria-hidden="true" />
          <span className="hidden font-mono text-[11px] font-semibold tracking-[0.16em] text-muted sm:inline">
            ENG
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink sm:h-9 sm:min-w-0"
            aria-label="Open command palette"
          >
            <Command className="h-4 w-4 text-signal sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="hidden rounded border border-line bg-canvas px-1.5 py-0.5 text-[10px] text-muted sm:inline-block">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink sm:h-9 sm:w-9"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink md:hidden"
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
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:bg-canvas hover:text-ink"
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
