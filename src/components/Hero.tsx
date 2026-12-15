import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Maximize2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { LightboxImage } from './ImageLightbox';
import { SmoothImage } from './SmoothImage';

interface HeroProps {
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

const FOCUS_DOMAINS = [
  { index: '01', title: 'Embedded', detail: 'Pi 5 · ESP32 · Arduino', accentClass: 'text-emerald-600 dark:text-emerald-400' },
  { index: '02', title: 'Edge AI', detail: 'YOLOv8 · Vision · ML', accentClass: 'text-sky-600 dark:text-sky-400' },
  { index: '03', title: 'IoT', detail: 'Sensors · Relays · Net', accentClass: 'text-amber-600 dark:text-amber-400' },
  { index: '04', title: 'Software', detail: 'React · TS · Python', accentClass: 'text-indigo-600 dark:text-indigo-400' },
] as const;

export function Hero({ onOpenLightbox }: HeroProps) {
  const { profile, education, stats } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const recognitionLightboxImages: LightboxImage[] = education.recognitions.map((rec) => ({
    src: rec.imageSrc,
    alt: rec.alt,
    caption: rec.title,
  }));

  const profileLinks = [
    { label: 'GitHub', href: profile.links.github, icon: Github },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
    { label: 'Credly', href: profile.links.credly, icon: Award },
    { label: 'FEU Briefcase', href: profile.links.briefcase, icon: Briefcase },
  ];

  return (
    <section
      id="top"
      aria-label="Introduction and education"
      className="relative overflow-hidden border-b border-line pb-10 pt-8 sm:pb-12 sm:pt-10"
    >
      {/* Subtle Atmospheric Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 -z-0 h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-signal/12 blur-[135px] dark:bg-signal/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 -z-0 h-[340px] w-[440px] translate-x-1/3 rounded-full bg-indigo-500/10 blur-[130px] dark:bg-violet-500/12"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Primary 5 / 7 Editorial Cover Split (Education Left -> Personal Intro Right) */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT (5 cols): Editorial Portrait & Academic Recognitions Card */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Education and academic recognitions"
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface/95 p-5 shadow-xl backdrop-blur-md lg:col-span-5"
          >
            {/* Signature Prism Accent Line */}
            <div
              aria-hidden="true"
              className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90"
            />

            {/* Portrait + Degree Lockup */}
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-20 flex-none overflow-hidden rounded-xl border border-line bg-canvas shadow-sm sm:h-[104px] sm:w-[86px]">
                <SmoothImage
                  src={profile.portraitSrc}
                  alt={profile.portraitAlt}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-signal">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Education</span>
                </div>
                <h2 className="mt-1 font-sans text-lg font-extrabold uppercase leading-tight tracking-tight text-ink sm:text-xl">
                  {education.degree}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-ink sm:text-[13px]">
                  {education.institution}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {education.expectedGraduation}
                </p>
              </div>
            </div>

            {/* 2x2 Framed Academic Recognitions (Moved Up to Align with Intro Column) */}
            <div className="mt-4 border-t border-line pt-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span>Academic Recognitions ({education.recognitions.length})</span>
                <span className="text-signal">Click to inspect</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {education.recognitions.map((rec, idx) => (
                  <figure key={rec.imageSrc} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(recognitionLightboxImages, idx)}
                      aria-label={`View ${rec.title} full screen`}
                      title={rec.title}
                      className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white transition-all hover:border-signal/70 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <SmoothImage
                        src={rec.imageSrc}
                        alt={rec.alt}
                        loading="eager"
                        decoding="async"
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <span className="pointer-events-none absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded bg-slate-950/75 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" />
                      </span>
                    </button>
                    <figcaption className="mt-1 truncate text-center font-mono text-[10px] text-muted">
                      {rec.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </motion.aside>

          {/* RIGHT (7 cols): Commanding Personal Introduction & Academic Standing */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-0.5 lg:col-span-7"
          >
            <div>
              {/* Monograph Masthead Kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
                <span className="font-semibold uppercase tracking-[0.16em] text-signal">
                  {profile.eyebrow}
                </span>
                <span className="kda-diamond" aria-hidden="true" />
                <span className="font-semibold text-status">{profile.availabilityBadge}</span>
              </div>

              {/* Monumental Unbroken Name Lockup */}
              <h1 className="mt-3 font-sans text-3xl font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[2.45rem] xl:whitespace-nowrap xl:text-[2.95rem]">
                {profile.name}
              </h1>

              {/* Refined Positioning Statement */}
              <p className="mt-3 max-w-2xl font-sans text-xl font-bold leading-[1.25] tracking-tight text-ink/90 sm:text-2xl">
                {profile.headlineLead}{' '}
                <span className="text-signal">{profile.headlineAccent}</span>
              </p>

              {/* Executive Bio */}
              <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.68] text-muted sm:text-[15.5px]">
                {profile.bio}
              </p>

              {/* Academic Honors & Standing (Aligned Beside Portrait & Name) */}
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 text-xs leading-relaxed text-muted sm:grid-cols-2">
                {education.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rotate-45 rounded-[1px] bg-status" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {/* Architectural Hairline-Ruled Core Engineering Index */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-3.5 sm:grid-cols-4">
                {FOCUS_DOMAINS.map((domain) => (
                  <a
                    key={domain.title}
                    href="#skills"
                    className="group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${domain.accentClass}`}
                    >
                      {domain.index}
                    </span>
                    <span className="mt-0.5 block font-sans text-sm font-bold text-ink transition-colors group-hover:text-signal">
                      {domain.title}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[11px] text-muted">
                      {domain.detail}
                    </span>
                  </a>
                ))}
              </div>

              {/* Crisp Primary Action Row */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.links.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-signal px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 dark:text-slate-950"
                >
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-signal/60"
                >
                  <FileText className="h-4 w-4 text-signal" />
                  <span>Resume (PDF)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-muted" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-canvas px-4 py-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-signal/60"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="h-4 w-4 text-signal" />
                </a>
              </div>

              {/* Clean Editorial Profile Links Bar */}
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
                {profileLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 whitespace-nowrap py-0.5 transition-colors hover:text-ink"
                  >
                    <Icon className="h-4 w-4 text-muted transition-colors group-hover:text-signal" />
                    <span className="font-medium">{label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Quantitative Proof Bar (Cleanly Anchors the Entire Hero Above the Fold) */}
        <motion.dl
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 lg:grid-cols-4 lg:gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <dd className="font-mono text-2xl font-extrabold tabular-nums tracking-tight text-ink sm:text-[1.85rem]">
                {stat.value}
              </dd>
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {stat.label}
              </dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
