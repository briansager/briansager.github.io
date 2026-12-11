import { useCallback, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';
import { getProjectTheme } from '../data/projectThemes';
import type { Theme } from '../hooks/useTheme';
import { SmoothImage } from './SmoothImage';

interface HeroProps {
  theme: Theme;
  onOpenProject: (project: Project) => void;
}

type SpecTab = 'metrics' | 'overview' | 'stack';

const SPEC_TABS: { id: SpecTab; label: string }[] = [
  { id: 'metrics', label: 'Metrics' },
  { id: 'overview', label: 'Overview' },
  { id: 'stack', label: 'Stack' },
];

export function Hero({ theme, onOpenProject }: HeroProps) {
  const { profile, projects } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [specTab, setSpecTab] = useState<SpecTab>('metrics');

  const activeProject = projects[activeIdx] ?? projects[0];
  const visual = getProjectTheme(activeProject);
  const accent = theme === 'dark' ? visual.accentDark : visual.accentLight;
  const accentFg = theme === 'dark' ? 'text-slate-950' : 'text-white';
  const accentSoft = theme === 'dark' ? visual.accentSoftDark : visual.accentSoftLight;
  const stageBackdrop = theme === 'dark' ? visual.heroBgDark : visual.heroBgLight;

  const primaryImage = activeProject.galleries?.[0]?.images?.[0];
  const secondaryImage =
    activeProject.galleries?.[1]?.images?.[0] ?? activeProject.galleries?.[0]?.images?.[1];

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % projects.length) + projects.length) % projects.length;
      if (normalized === activeIdx) return;
      const forwardDist = (normalized - activeIdx + projects.length) % projects.length;
      const backwardDist = (activeIdx - normalized + projects.length) % projects.length;
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveIdx(normalized);
    },
    [activeIdx, projects.length],
  );

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);
  }, [projects.length]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % projects.length);
  }, [projects.length]);

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x < -48 || info.velocity.x < -300) {
        handleNext();
      } else if (info.offset.x > 48 || info.velocity.x > 300) {
        handlePrev();
      }
    },
    [handleNext, handlePrev],
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const stageFloatY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const gridParallaxY = useTransform(smoothScroll, [0, 1], [0, 44]);

  const paddedCurrent = String(activeIdx + 1).padStart(2, '0');
  const paddedTotal = String(projects.length).padStart(2, '0');
  const progressPercent = ((activeIdx + 1) / projects.length) * 100;

  return (
    <section
      id="top"
      ref={heroRef}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          handlePrev();
        }
      }}
      className="relative overflow-hidden border-b border-line pb-10 pt-6 sm:pb-14 sm:pt-8"
    >
      {/* Dynamic Per-Project Surface Tint Morph Layer */}
      <motion.div
        aria-hidden="true"
        key={`${activeProject.id}-${theme}`}
        initial={{ opacity: 0.35 }}
        animate={{ opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ background: stageBackdrop }}
        className="pointer-events-none absolute inset-0 -z-0"
      />

      {/* Crisp Hardware Coordinate Grid Layer */}
      <motion.div
        aria-hidden="true"
        style={{ y: shouldReduceMotion ? 0 : gridParallaxY }}
        className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-0 bg-dot-grid opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_84%)]"
      />

      {/* Ambient Accent Radial Glow Behind Center Stage */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: accent }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.11] blur-[100px] dark:opacity-[0.18]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Recruiter-Ready Identity Anchor Bar */}
        <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-line/85 bg-surface/90 px-4 py-3.5 shadow-sm backdrop-blur-md lg:flex-row lg:items-center lg:justify-between lg:px-5">
          <div
            aria-hidden="true"
            className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85"
          />
          <div className="flex items-center gap-3.5">
            <span
              className="flex-none rounded-full border-2 p-0.5 transition-colors duration-500"
              style={{ borderColor: accent }}
            >
              <SmoothImage
                src={profile.portraitSrc}
                alt={profile.portraitAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                wrapperClassName="h-11 w-11 rounded-full bg-canvas sm:h-12 sm:w-12"
                className="h-full w-full object-cover"
              />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <h1 className="font-sans text-base font-extrabold uppercase tracking-tight text-ink sm:text-lg">
                  {profile.name}
                </h1>
                <span className="kda-diamond" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-status">
                  {profile.availabilityBadge}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                4th-Year {profile.degree} · FEU Tech ·{' '}
                <span className="font-mono font-semibold tabular-nums text-ink">3.72 GPA</span> ·
                Ranked 3rd (2025–26)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${profile.links.email}`}
              className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0 ${accentFg}`}
              style={{ backgroundColor: accent }}
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </a>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas/80 px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-ink/40"
            >
              <FileText className="h-3.5 w-3.5 text-muted" />
              Resume
              <ExternalLink className="h-3 w-3 text-muted" />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas/80 px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-ink/40"
            >
              <Github className="h-3.5 w-3.5 text-muted" />
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas/80 px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-ink/40"
            >
              <Linkedin className="h-3.5 w-3.5 text-muted" />
              LinkedIn
            </a>
            <a
              href={profile.links.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas/80 px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-ink/40 xl:inline-flex"
            >
              <Award className="h-3.5 w-3.5 text-muted" />
              Credly
            </a>
          </div>
        </div>

        {/* 3-Column Editorial Morphing Project Stage */}
        <div className="mt-8 grid items-center gap-7 lg:mt-10 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Editorial Project Identity */}
          <div className="order-2 lg:order-1 lg:col-span-4">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeProject.id}
                custom={direction}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{
                  type: 'spring',
                  stiffness: 360,
                  damping: 30,
                  mass: 0.75,
                }}
              >
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span
                    className="font-bold tracking-wider"
                    style={{ color: accent }}
                  >
                    {activeProject.code}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px]"
                    style={{ backgroundColor: accent }}
                  />
                  <span className="uppercase tracking-[0.16em] text-muted">
                    {activeProject.category}
                  </span>
                </div>

                <h2 className="mt-3 text-balance font-sans text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-ink sm:text-5xl">
                  {visual.shortTitle}
                </h2>

                <p
                  className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.15em]"
                  style={{ color: accent }}
                >
                  {visual.punchySubtitle}
                </p>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                  {activeProject.summary}
                </p>

                {/* 3 Tech Stack Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface/90 px-3 py-1 font-mono text-[11px] font-medium text-ink shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Headline Engineering Spec Callout (Editorial anchor) */}
                <div className="mt-6 flex items-baseline gap-3 border-t border-line/80 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {visual.headlineMetric.label}
                  </span>
                  <span
                    className="font-mono text-2xl font-extrabold tabular-nums tracking-tight sm:text-3xl"
                    style={{ color: accent }}
                  >
                    {visual.headlineMetric.value}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CENTER COLUMN: Grounded Elevated Showcase Card with Spring Motion & Drag-to-Explore */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: stageFloatY }}
            className="order-1 lg:order-2 lg:col-span-4"
          >
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              {/* Crisp Hardware Registration Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[26px] border border-dashed opacity-45 transition-colors duration-500"
                style={{ borderColor: accent }}
              />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeProject.id}
                  custom={direction}
                  drag={shouldReduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 54, scale: 0.94, rotate: direction * 1.5 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -54, scale: 0.94, rotate: direction * -1.5 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 290,
                    damping: 26,
                    mass: 0.85,
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  className="group relative cursor-grab overflow-hidden rounded-2xl border border-line bg-surface shadow-xl active:cursor-grabbing"
                >
                  {/* Top Hardware Status Strip */}
                  <div className="flex items-center justify-between border-b border-line bg-canvas/85 px-4 py-2.5 font-mono text-[11px]">
                    <span className="font-semibold text-ink">
                      {activeProject.code} · {visual.shortTitle}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: accentSoft, color: accent }}
                    >
                      {activeProject.period ?? 'VERIFIED BUILD'}
                    </span>
                  </div>

                  {/* Primary Showcase Visual */}
                  <button
                    type="button"
                    onClick={() => onOpenProject(activeProject)}
                    data-cursor="inspect"
                    aria-label={`Inspect ${activeProject.title} case study`}
                    className="relative block w-full overflow-hidden bg-canvas text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      {primaryImage ? (
                        <SmoothImage
                          src={primaryImage.src}
                          alt={primaryImage.alt}
                          loading="eager"
                          decoding="async"
                          wrapperClassName="h-full w-full"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-surface-elevated font-mono text-xs text-muted">
                          {activeProject.title}
                        </div>
                      )}
                    </div>

                    {/* Subtle Gradient Scrim & Caption Bar */}
                    <div className="flex items-center justify-between gap-2 border-t border-line bg-surface px-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-mono text-[11px] font-medium text-ink">
                          {primaryImage?.caption ?? activeProject.title}
                        </p>
                        <p className="truncate font-mono text-[10px] text-muted">
                          {activeProject.galleries?.reduce((acc, g) => acc + g.images.length, 0) ?? 0}{' '}
                          artifacts · Click to inspect spec
                        </p>
                      </div>
                      <span
                        className={`inline-flex h-8 w-8 flex-none items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${accentFg}`}
                        style={{ backgroundColor: accent }}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {/* Floating Secondary Thumbnail Pill on Larger Screens */}
                  {secondaryImage && (
                    <div className="hidden items-center gap-2.5 border-t border-line bg-canvas/70 px-4 py-2 sm:flex">
                      <div className="h-8 w-12 flex-none overflow-hidden rounded border border-line bg-surface">
                        <SmoothImage
                          src={secondaryImage.src}
                          alt={secondaryImage.alt}
                          loading="lazy"
                          decoding="async"
                          wrapperClassName="h-full w-full"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="min-w-0 flex-1 truncate font-mono text-[10px] text-muted">
                        + {secondaryImage.caption}
                      </p>
                      <Layers className="h-3.5 w-3.5 flex-none text-muted" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Compact SYSTEM SPECS Configurator Panel */}
          <div className="order-3 lg:col-span-4">
            <div className="rounded-2xl border border-line/90 bg-surface/90 p-5 shadow-md backdrop-blur-md">
              {/* Panel Header */}
              <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
                <span className="inline-flex items-center gap-2 font-sans text-xs font-extrabold uppercase tracking-[0.18em] text-ink">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px]"
                    style={{ backgroundColor: accent }}
                  />
                  SYSTEM SPECS
                </span>
                <span
                  className="truncate font-sans text-xs font-extrabold uppercase tracking-[0.12em]"
                  style={{ color: accent }}
                >
                  {visual.shortTitle}
                </span>
              </div>

              {/* Quick-View Interactive Tabs (Overview / Stack / Metrics) */}
              <div
                role="tablist"
                aria-label="Project specification tabs"
                className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-line bg-canvas/85 p-1"
              >
                {SPEC_TABS.map((tab) => {
                  const isActive = specTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSpecTab(tab.id)}
                      className={`relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        isActive ? accentFg : 'text-muted hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroSpecsTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg"
                          style={{ backgroundColor: accent }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Viewport */}
              <div className="mt-4 min-h-[168px]">
                <AnimatePresence mode="wait">
                  {specTab === 'metrics' && (
                    <motion.div
                      key={`metrics-${activeProject.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="grid grid-cols-2 gap-2.5"
                    >
                      {visual.quickMetrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-line bg-canvas/75 p-3"
                        >
                          <div
                            className="truncate font-mono text-lg font-extrabold tabular-nums tracking-tight"
                            style={{ color: accent }}
                          >
                            {metric.value}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wider text-muted">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {specTab === 'overview' && (
                    <motion.div
                      key={`overview-${activeProject.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5"
                    >
                      {activeProject.highlights.slice(0, 2).map((point) => (
                        <p
                          key={point}
                          className="line-clamp-3 rounded-xl border border-line bg-canvas/70 px-3 py-2.5 text-xs leading-relaxed text-muted"
                        >
                          {point}
                        </p>
                      ))}
                    </motion.div>
                  )}

                  {specTab === 'stack' && (
                    <motion.div
                      key={`stack-${activeProject.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        Core Architecture ({activeProject.stack.length} modules)
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {activeProject.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Primary Configurator Action Bar */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject)}
                  className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 ${accentFg}`}
                  style={{ backgroundColor: accent }}
                >
                  Inspect Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: accent }} />
                  </a>
                ) : activeProject.repoUrl ? (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source
                  </a>
                ) : (
                  <a
                    href="#projects"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                  >
                    All Work
                    <ArrowDownRight className="h-3.5 w-3.5" style={{ color: accent }} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SWITCHER DOCK (01 / 08 Thumbnail Selector + Drag/Click Cue) */}
        <div className="mt-8 flex flex-col items-center gap-3.5 sm:mt-10">
          <div className="flex max-w-full items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured project"
              className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-sm transition-all hover:scale-105 hover:border-ink/40 active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div
              role="tablist"
              aria-label="Select featured project"
              className="flex items-center gap-2 overflow-x-auto px-1 py-1.5 sm:gap-2.5"
            >
              {projects.map((proj, idx) => {
                const isSelected = idx === activeIdx;
                const projThumb = proj.galleries?.[0]?.images?.[0];
                const projVisual = getProjectTheme(proj);
                const projAccent = theme === 'dark' ? projVisual.accentDark : projVisual.accentLight;

                return (
                  <motion.button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${proj.code}: ${projVisual.shortTitle}`}
                    title={`${proj.code} · ${projVisual.shortTitle}`}
                    onClick={() => goToIndex(idx)}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    className={`relative h-11 w-11 flex-none overflow-hidden rounded-full border-2 bg-surface transition-all sm:h-12 sm:w-12 ${
                      isSelected
                        ? 'scale-110 shadow-md'
                        : 'border-line opacity-75 hover:opacity-100'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: projAccent,
                            boxShadow: `0 0 0 3px ${
                              theme === 'dark'
                                ? projVisual.accentSoftDark
                                : projVisual.accentSoftLight
                            }`,
                          }
                        : undefined
                    }
                  >
                    {projThumb ? (
                      <SmoothImage
                        src={projThumb.src}
                        alt={projVisual.shortTitle}
                        loading="eager"
                        decoding="async"
                        showShimmer={false}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-mono text-[10px] font-bold text-ink">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured project"
              className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-sm transition-all hover:scale-105 hover:border-ink/40 active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* 01 / 08 Counter + Progress Track + DRAG OR CLICK TO EXPLORE */}
          <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] tracking-widest text-muted">
            <span className="font-bold tabular-nums text-ink">
              {paddedCurrent}{' '}
              <span className="font-normal text-muted">/ {paddedTotal}</span>
            </span>

            <span
              className="relative h-1 w-24 overflow-hidden rounded-full bg-line sm:w-32"
              aria-hidden="true"
            >
              <motion.span
                animate={{ width: `${progressPercent}%`, backgroundColor: accent }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                className="absolute inset-y-0 left-0 rounded-full"
              />
            </span>

            <span className="uppercase">DRAG OR CLICK TO EXPLORE</span>

            <a
              href={profile.links.briefcase}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-muted transition-colors hover:text-ink md:inline-flex"
            >
              <Briefcase className="h-3 w-3" />
              FEU Briefcase
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
