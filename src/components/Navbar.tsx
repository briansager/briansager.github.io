import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { LinkPreview } from './LinkPreview';

const NAV_LINKS = [
  { id: 'top', label: 'Overview', href: '#top' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'also-built', label: 'Also Built', href: '#also-built' },
  { id: 'about-contact', label: 'About & Contact', href: '#about-contact' },
];

export function Navbar() {
  const { profile } = portfolioData;
  const prefersReduced = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('top');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [menuOrigin, setMenuOrigin] = useState<string>('top right');
  const [copiedInMenu, setCopiedInMenu] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  // Track visible section so the Tab Pill Glide follows scroll position automatically
  useEffect(() => {
    const ids = NAV_LINKS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Dismiss Origin-Aware Menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-link-preview-portal="true"]')) return;
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  // Compute transformOrigin from the trigger button's geometry for crisp origin-aware opening
  const handleToggleQuickMenu = () => {
    const trigger = menuTriggerRef.current;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      const triggerCenterFromRight = Math.max(16, Math.round(rect.width / 2));
      setMenuOrigin(`calc(100% - ${triggerCenterFromRight}px) 0px`);
    }
    setMenuOpen((prev) => !prev);
    setMobileOpen(false);
  };

  const handleCopyEmailFromMenu = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopiedInMenu(true);
      window.setTimeout(() => setCopiedInMenu(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const highlightedId = hoveredId ?? activeId;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-[3.5px] w-full bg-gradient-to-r from-[#046A38] via-[#0A7F45] to-[#D49B1A]"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark with FEU green & gold mark */}
        <a
          href="#top"
          onClick={() => setActiveId('top')}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-base font-bold tracking-tight text-ink transition-colors hover:text-signal"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-2.5 w-2.5 rounded-sm bg-gradient-to-br from-[#046A38] to-[#D49B1A]"
          />
          {profile.shortName}
        </a>

        {/* Zone 2: Tab Pill Glide navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
          onMouseLeave={() => setHoveredId(null)}
        >
          {NAV_LINKS.map((item) => {
            const isHighlighted = highlightedId === item.id;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setActiveId(item.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-signal' : isHighlighted ? 'text-ink' : 'text-muted'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navbar-pill-glide"
                    aria-hidden="true"
                    transition={
                      prefersReduced
                        ? { duration: 0.08 }
                        : { type: 'spring', stiffness: 440, damping: 34, mass: 0.8 }
                    }
                    className="absolute inset-0 -z-10 rounded-md border border-signal/20 bg-signal/[0.08]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Origin-Aware Quick Links Menu + Primary Email CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <div ref={menuContainerRef} className="relative hidden sm:block">
            <motion.button
              ref={menuTriggerRef}
              type="button"
              onClick={handleToggleQuickMenu}
              whileTap={prefersReduced ? undefined : { scaleX: 1.03, scaleY: 0.95 }}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-2 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 ${
                menuOpen
                  ? 'border-signal/60 bg-signal/[0.06] text-signal'
                  : 'border-line bg-surface text-muted hover:border-ink/40 hover:text-ink'
              }`}
            >
              <span>Links</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  menuOpen ? 'rotate-180 text-signal' : ''
                }`}
              />
            </motion.button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="menu"
                  aria-label="Quick links"
                  style={{ transformOrigin: menuOrigin }}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, y: -6 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.92, y: -4 }
                  }
                  transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.75 }}
                  className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 overflow-hidden rounded-lg border border-line bg-surface p-1.5 shadow-lg shadow-ink/5"
                >
                  <p className="px-2.5 pb-1.5 pt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-status">
                    Profiles &amp; Documents
                  </p>

                  <LinkPreview href={profile.links.linkedin}>
                    <a
                      role="menuitem"
                      href={profile.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-canvas hover:text-signal"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Linkedin className="h-3.5 w-3.5 text-signal" />
                        LinkedIn Profile
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </a>
                  </LinkPreview>

                  <LinkPreview href={profile.links.github}>
                    <a
                      role="menuitem"
                      href={profile.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-canvas hover:text-signal"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-3.5 w-3.5 text-muted" />
                        GitHub Repositories
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </a>
                  </LinkPreview>

                  <LinkPreview href={profile.links.resume}>
                    <a
                      role="menuitem"
                      href={profile.links.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-canvas hover:text-signal"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText className="h-3.5 w-3.5 text-muted" />
                        Resume (PDF)
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </a>
                  </LinkPreview>

                  <LinkPreview href={profile.links.credly}>
                    <a
                      role="menuitem"
                      href={profile.links.credly}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-canvas hover:text-signal"
                    >
                      <span>Credly Badges</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </a>
                  </LinkPreview>

                  <LinkPreview href={profile.links.personalPortfolioUrl}>
                    <a
                      role="menuitem"
                      href={profile.links.personalPortfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-md bg-[#C89216]/[0.08] px-2.5 py-2 text-xs font-semibold text-[#925E06] transition-colors hover:bg-[#C89216]/15 hover:text-signal"
                    >
                      <span>Personal Portfolio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </LinkPreview>

                  <div className="my-1 border-t border-line" />

                  <button
                    role="menuitem"
                    type="button"
                    onClick={handleCopyEmailFromMenu}
                    className="flex w-full items-center justify-between rounded-md px-2.5 py-2 font-mono text-[11px] text-muted transition-colors hover:bg-canvas hover:text-signal"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      {copiedInMenu ? (
                        <Check className="h-3.5 w-3.5 text-signal" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedInMenu ? 'Copied email' : profile.links.email}
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.a
            href={`mailto:${profile.links.email}`}
            whileTap={prefersReduced ? undefined : { scaleX: 1.03, scaleY: 0.95 }}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-signal px-4 py-2 text-xs font-semibold text-surface shadow-sm transition-colors hover:bg-[#03552D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
          >
            <Mail className="h-3.5 w-3.5" />
            Email Me
          </motion.a>

          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scaleX: 1.06, scaleY: 0.92 }}
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMenuOpen(false);
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-ink hover:text-ink md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </motion.button>
        </div>
      </div>

      {/* Origin-Aware Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            style={{ transformOrigin: 'top right' }}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scaleY: 0.92, y: -6 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scaleY: 0.94, y: -4 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="border-t border-line bg-surface px-4 py-3 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'bg-signal/[0.08] text-signal'
                      : 'text-muted hover:bg-canvas hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
