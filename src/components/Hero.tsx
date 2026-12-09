import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SmoothImage } from './SmoothImage';

export function Hero() {
  const { profile, stats } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const bgY = useTransform(smoothScroll, [0, 1], [0, 56]);
  const textY = useTransform(smoothScroll, [0, 1], [0, -26]);
  const textOpacity = useTransform(smoothScroll, [0, 0.9], [1, 0.4]);
  const cardY = useTransform(smoothScroll, [0, 1], [0, 30]);
  const statsY = useTransform(smoothScroll, [0, 1], [0, -12]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-line py-14 sm:py-20"
    >
      {/* Subtle scroll-linked parallax dot-grid & radial accent layer */}
      <motion.div
        aria-hidden="true"
        style={{ y: shouldReduceMotion ? 0 : bgY }}
        className="pointer-events-none absolute -inset-x-8 -inset-y-16 -z-0 bg-dot-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: shouldReduceMotion ? 0 : bgY }}
        className="pointer-events-none absolute left-1/4 top-0 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-signal/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={
              shouldReduceMotion
                ? undefined
                : { y: textY, opacity: textOpacity }
            }
            className="lg:col-span-8"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-status/30 bg-status/10 px-3 py-1 font-mono text-xs font-medium text-status">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-status opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
                </span>
                {profile.availabilityBadge}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                {profile.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {profile.headlineLead}{' '}
              <span className="text-signal">{profile.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {profile.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal/60"
              >
                <Mail className="h-4 w-4 text-signal" />
                Contact
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal/60"
              >
                <Github className="h-4 w-4 text-muted" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal/60"
              >
                <Linkedin className="h-4 w-4 text-muted" />
                LinkedIn
              </a>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal/60"
              >
                <FileText className="h-4 w-4 text-muted" />
                Resume
                <ExternalLink className="h-3.5 w-3.5 text-muted" />
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            style={shouldReduceMotion ? undefined : { y: cardY }}
            className="lg:col-span-4"
          >
            <div className="rounded-xl border border-line bg-surface p-6">
              <div className="flex items-center gap-4">
                <SmoothImage
                  src={profile.portraitSrc}
                  alt={profile.portraitAlt}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  wrapperClassName="h-20 w-20 flex-none rounded-full border-2 border-signal/70 bg-canvas"
                  className="h-full w-full object-cover"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-signal">
                    Engineer Profile
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-ink">{profile.name}</h2>
                  <p className="text-xs text-muted">{profile.location}</p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 border-t border-line pt-5 font-mono text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted">PROGRAM</dt>
                  <dd className="text-right font-medium text-ink">{profile.degree}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted">INSTITUTION</dt>
                  <dd className="text-right font-medium text-ink">{profile.institution}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted">GRADUATION</dt>
                  <dd className="text-right font-medium text-ink">{profile.expectedGraduation}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                <a
                  href={profile.links.briefcase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <Briefcase className="h-3.5 w-3.5 text-signal" />
                  Briefcase
                </a>
                <a
                  href={profile.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <Award className="h-3.5 w-3.5 text-signal" />
                  Credly
                </a>
              </div>
            </div>
          </motion.aside>
        </div>

        <motion.div
          style={shouldReduceMotion ? undefined : { y: statsY }}
          className="mt-12 grid grid-cols-2 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="p-4 sm:p-5">
              <div className="font-mono text-xl font-bold tracking-tight text-ink sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
