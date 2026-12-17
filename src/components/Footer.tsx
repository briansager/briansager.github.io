import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';

interface FooterProps {
  onOpenProject?: (project: Project) => void;
}

const OFF_CLOCK_IDS = ['murmuration', 'inkblade', 'chorusglyph'];

export function Footer({ onOpenProject }: FooterProps) {
  const { profile, projects } = portfolioData;
  const [copied, setCopied] = useState(false);

  const hobbyProjects = OFF_CLOCK_IDS.map((id) => projects.find((p) => p.id === id)).filter(
    (p): p is Project => Boolean(p),
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="relative overflow-hidden border-t border-line bg-surface pt-14 sm:pt-20"
    >
      <div
        aria-hidden="true"
        className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90"
      />
      {/* Top Structured Editorial Row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Column 1: Availability & Direct Contact */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-status">
              <span className="kda-diamond" aria-hidden="true" />
              <span>{profile.availabilityBadge}</span>
            </p>
            <h2 className="mt-3 text-balance font-sans text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-ink sm:text-4xl">
              Engineered{' '}
              <span className="text-stroke-ink">To Last.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {profile.availabilityDetail} Based in {profile.location} · Expected graduation{' '}
              {profile.expectedGraduation}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-signal px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 dark:text-slate-950"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Me
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] max-w-full items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-signal/60"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-status" />
                    Copied to clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-muted" />
                    <span className="truncate">{profile.links.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Column 2: Direct Recruiter & Social Links */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Connect &amp; Profiles
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.links.email}`}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-signal"
                >
                  <Mail className="h-4 w-4 text-muted transition-colors group-hover:text-signal" />
                  <span>Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-signal"
                >
                  <Linkedin className="h-4 w-4 text-muted transition-colors group-hover:text-signal" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-signal"
                >
                  <Github className="h-4 w-4 text-muted transition-colors group-hover:text-signal" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-signal"
                >
                  <Award className="h-4 w-4 text-muted transition-colors group-hover:text-signal" />
                  <span>Credly Badges</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-signal"
                >
                  <FileText className="h-4 w-4 text-muted transition-colors group-hover:text-signal" />
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.personalPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-signal"
                >
                  <span>Creative Archive ↗</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: OFF_CLOCK // Hobby Archive Slot */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-line bg-canvas/85 p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-signal">
                  OFF_CLOCK // Hobby Archive
                </p>
                <span className="font-mono text-[10px] tabular-nums text-muted">
                  0{hobbyProjects.length} BUILDS
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                After-hours creative engineering experiments: procedural 3D worlds, Web Audio
                synthesizers, and language tooling.
              </p>

              <div className="mt-4 space-y-2">
                {hobbyProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onOpenProject?.(project)}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-signal/60"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[10px] text-muted">
                        <span className="font-bold tabular-nums text-signal">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>·</span>
                        <span className="truncate">{project.code}</span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-bold text-ink group-hover:text-signal">
                        {project.title.split(':')[0]}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 flex-none text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Full-Width Edge-to-Edge BRIAN ◆ SAGER Solid + Outlined Display Wordmark */}
      <div className="w-full border-t border-line/80 px-2 pt-4 sm:px-4 sm:pt-6">
        <div aria-hidden="true" className="w-full overflow-hidden">
          <svg
            viewBox="0 0 1240 168"
            role="img"
            aria-label="BRIAN SAGER"
            className="block h-auto w-full select-none text-ink"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="kdaFooterPrism" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="52%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#D946EF" />
              </linearGradient>
            </defs>
            <text
              x="562"
              y="144"
              textAnchor="end"
              fill="currentColor"
              fontFamily='"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif'
              fontSize="152"
              fontWeight="800"
              letterSpacing="-5"
            >
              BRIAN
            </text>
            <rect
              x="598"
              y="78"
              width="24"
              height="24"
              rx="3"
              fill="url(#kdaFooterPrism)"
              transform="rotate(45 610 90)"
            />
            <text
              x="658"
              y="144"
              textAnchor="start"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.46"
              strokeWidth="2.5"
              fontFamily='"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif'
              fontSize="152"
              fontWeight="800"
              letterSpacing="-5"
            >
              SAGER
            </text>
          </svg>
        </div>
      </div>

      {/* Quiet Bottom Meta Strip */}
      <div className="border-t border-line bg-canvas/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 font-mono text-[11px] text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {profile.name} · BS Computer Engineering Portfolio</p>
          <p>Press Ctrl+K / ⌘K anywhere to open the command palette</p>
        </div>
      </div>
    </motion.footer>
  );
}
