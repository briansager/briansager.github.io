import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Mail, Maximize2 } from 'lucide-react';
import { portfolioData, type CaseStudyProject } from '../data/portfolio';
import type { LightboxImage } from './ImageLightbox';
import { LinkPreview } from './LinkPreview';
import { VelocityTiltCard } from './MotionPrimitives';
import { SmoothImage } from './SmoothImage';

interface CaseStudySectionProps {
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

interface ProjectAccentTheme {
  topBar: string;
  indexText: string;
  titleText: string;
  categoryText: string;
  linkText: string;
  labelText: string;
  metricBox: string;
  metricValueText: string;
  metricLabelText: string;
  testingIcon: string;
  focusedRing: string;
  imageHoverBorder: string;
  pillBg: string;
  dotBg: string;
}

const DEFAULT_PROJECT_THEME: ProjectAccentTheme = {
  topBar: 'from-[#046A38] via-[#0B874B] to-[#D49B1A]',
  indexText: 'text-[#925E06]',
  titleText: 'text-[#046A38]',
  categoryText: 'text-[#046A38]/80',
  linkText: 'text-[#046A38]',
  labelText: 'text-[#046A38]',
  metricBox: 'border-[#046A38]/20 bg-[#046A38]/[0.04]',
  metricValueText: 'text-[#046A38]',
  metricLabelText: 'text-[#3F594A]',
  testingIcon: 'text-[#046A38]',
  focusedRing: 'border-[#046A38]/60 ring-1 ring-[#046A38]/20',
  imageHoverBorder: 'hover:border-[#046A38]/55',
  pillBg: 'bg-[#046A38]',
  dotBg: 'bg-[#046A38]',
};

/**
 * Per-project color palettes sampled directly from each application's real UI:
 * - SynAck: Network Azure Blue (#0369A1) + Indigo (#4F46E5) from topology & Play bar
 * - Index 0: Deep Campus Teal (#0F766E) + Warm Map Gold (#B45309) from directory & map cards
 * - VERDE: Botanical Leaf Green (#15803D) + Sage telemetry tint from OPTIMAL dashboard
 */
const PROJECT_THEMES: Record<string, ProjectAccentTheme> = {
  synack: {
    topBar: 'from-[#0369A1] via-[#0284C7] to-[#4F46E5]',
    indexText: 'text-[#0369A1]',
    titleText: 'text-[#075985]',
    categoryText: 'text-[#0369A1]',
    linkText: 'text-[#0369A1]',
    labelText: 'text-[#0369A1]',
    metricBox: 'border-[#0284C7]/25 bg-[#F0F9FF]',
    metricValueText: 'text-[#075985]',
    metricLabelText: 'text-[#335C75]',
    testingIcon: 'text-[#0284C7]',
    focusedRing: 'border-[#0284C7]/60 ring-1 ring-[#0284C7]/20',
    imageHoverBorder: 'hover:border-[#0284C7]/60',
    pillBg: 'bg-[#0369A1]',
    dotBg: 'bg-[#0284C7]',
  },
  'index-0-map': {
    topBar: 'from-[#0F766E] via-[#0D9488] to-[#D97706]',
    indexText: 'text-[#B45309]',
    titleText: 'text-[#115E59]',
    categoryText: 'text-[#0F766E]',
    linkText: 'text-[#0F766E]',
    labelText: 'text-[#0F766E]',
    metricBox: 'border-[#D97706]/30 bg-[#FFFBEB]/80',
    metricValueText: 'text-[#92400E]',
    metricLabelText: 'text-[#5F533D]',
    testingIcon: 'text-[#0F766E]',
    focusedRing: 'border-[#0F766E]/60 ring-1 ring-[#0F766E]/20',
    imageHoverBorder: 'hover:border-[#0F766E]/60',
    pillBg: 'bg-[#0F766E]',
    dotBg: 'bg-[#D97706]',
  },
  verde: {
    topBar: 'from-[#166534] via-[#15803D] to-[#65A30D]',
    indexText: 'text-[#15803D]',
    titleText: 'text-[#14532D]',
    categoryText: 'text-[#15803D]',
    linkText: 'text-[#15803D]',
    labelText: 'text-[#15803D]',
    metricBox: 'border-[#15803D]/25 bg-[#F0FDF4]',
    metricValueText: 'text-[#14532D]',
    metricLabelText: 'text-[#3B5946]',
    testingIcon: 'text-[#15803D]',
    focusedRing: 'border-[#15803D]/60 ring-1 ring-[#15803D]/20',
    imageHoverBorder: 'hover:border-[#15803D]/60',
    pillBg: 'bg-[#15803D]',
    dotBg: 'bg-[#15803D]',
  },
};

function getProjectTheme(id: string): ProjectAccentTheme {
  return PROJECT_THEMES[id] ?? DEFAULT_PROJECT_THEME;
}

function CaseStudyCard({
  project,
  email,
  isFocused,
  onOpenLightbox,
}: {
  project: CaseStudyProject;
  email: string;
  isFocused: boolean;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}) {
  const theme = getProjectTheme(project.id);
  const primaryImage = project.images[0];
  const secondaryImages = project.images.slice(1, 3);

  return (
    <article
      id={`case-${project.id}`}
      className={`scroll-mt-24 overflow-hidden rounded-lg border bg-surface transition-colors duration-200 ${
        isFocused ? theme.focusedRing : 'border-line'
      }`}
    >
      {/* Project-matched top color hairline */}
      <div aria-hidden="true" className={`h-[3px] w-full bg-gradient-to-r ${theme.topBar}`} />

      <div className="p-5 sm:p-7">
        {/* Header Row: Project-Matched Index, Title, Category & Direct Live/Repo Links */}
        <div className="flex flex-col justify-between gap-3 border-b border-line pb-4 sm:flex-row sm:items-baseline">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={`font-mono text-sm font-bold tabular-nums ${theme.indexText}`}>
              {project.index}
            </span>
            <h3
              className={`font-sans text-xl font-extrabold tracking-tight sm:text-2xl ${theme.titleText}`}
            >
              {project.title}
            </h3>
            <span className={`font-mono text-xs font-medium ${theme.categoryText}`}>
              {project.category}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <LinkPreview href={project.liveUrl}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold underline-offset-4 hover:underline ${theme.linkText}`}
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </LinkPreview>
            )}
            {project.repoUrl && (
              <LinkPreview href={project.repoUrl}>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-ink underline-offset-4 hover:underline"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Repo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </LinkPreview>
            )}
            {!project.liveUrl && !project.repoUrl && (
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(`Code & Architecture Walkthrough: ${project.title}`)}`}
                className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold underline-offset-4 hover:underline ${theme.linkText}`}
              >
                <Mail className="h-3.5 w-3.5" />
                Request Walkthrough
              </a>
            )}
          </div>
        </div>

        {/* Main Inline Details Grid: 7 Cols Structured Overview + 5 Cols Real Screenshots */}
        <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
            {/* Problem & Role */}
            <dl className="space-y-3 text-sm leading-relaxed">
              <div>
                <dt
                  className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${theme.labelText}`}
                >
                  Problem
                </dt>
                <dd className="mt-1 text-ink">{project.problem}</dd>
              </div>

              <div>
                <dt
                  className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${theme.labelText}`}
                >
                  My Role
                </dt>
                <dd className="mt-1 text-muted">{project.role}</dd>
              </div>
            </dl>

            {/* Project-Tinted Defensible Metric Strip */}
            <div
              className={`flex flex-wrap items-baseline justify-between gap-2 rounded-md border px-4 py-3 ${theme.metricBox}`}
            >
              <span
                className={`font-mono text-base font-bold tabular-nums sm:text-lg ${theme.metricValueText}`}
              >
                {project.metricValue}
              </span>
              <span className={`font-mono text-xs ${theme.metricLabelText}`}>
                {project.metricLabel}
              </span>
            </div>

            {/* Tech Stack */}
            <div>
              <p
                className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${theme.labelText}`}
              >
                Tech Stack
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-ink">
                {project.stack.join(' · ')}
              </p>
            </div>

            {/* How It Is Tested */}
            <div className="border-t border-line pt-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${theme.titleText}`}
                >
                  How It Is Tested
                </span>
                <span className="font-mono text-[11px] text-muted">{project.ciPlaceholder}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.testingNote}</p>
              {project.sourceNote && (
                <p className="mt-2 font-mono text-[11px] text-muted">{project.sourceNote}</p>
              )}
            </div>
          </div>

          {/* Visual Showcase Column: Velocity-Tilt Primary Capture + Secondary Captures */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {primaryImage && (
              <VelocityTiltCard maxTilt={3.0} className="w-full">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(project.images, 0)}
                  className={`group relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-canvas text-left transition-shadow duration-200 hover:shadow-md hover:shadow-ink/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${theme.imageHoverBorder}`}
                  aria-label={`Inspect ${project.title} screenshot: ${primaryImage.caption}`}
                >
                  <SmoothImage
                    src={primaryImage.src}
                    alt={primaryImage.alt}
                    loading="lazy"
                    decoding="async"
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-ink/80 px-2 py-1 font-mono text-[10px] font-medium text-surface opacity-90 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" />
                    Zoom
                  </span>
                </button>
              </VelocityTiltCard>
            )}

            {secondaryImages.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {secondaryImages.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => onOpenLightbox(project.images, idx + 1)}
                    className={`group relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-canvas text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${theme.imageHoverBorder}`}
                    aria-label={`Inspect ${project.title} image: ${img.caption}`}
                  >
                    <SmoothImage
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            )}

            {primaryImage && (
              <p className="font-mono text-[11px] text-muted">
                Click any screenshot to inspect full resolution ({project.images.length} captures).
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CaseStudySection({ onOpenLightbox }: CaseStudySectionProps) {
  const { flagshipCaseStudies, alsoBuilt, profile } = portfolioData;
  const prefersReduced = useReducedMotion();
  const [selectedTab, setSelectedTab] = useState<string>('all');

  const jumpTabs = [
    { id: 'all', label: 'All (3)', pillBg: 'bg-signal', dotBg: 'bg-[#C89216]' },
    ...flagshipCaseStudies.map((p) => {
      const theme = getProjectTheme(p.id);
      return {
        id: p.id,
        label: `${p.index} ${p.title}`,
        pillBg: theme.pillBg,
        dotBg: theme.dotBg,
      };
    }),
  ];

  const handleSelectJumpTab = (tabId: string) => {
    setSelectedTab(tabId);
    if (tabId !== 'all') {
      const target = document.getElementById(`case-${tabId}`);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <section id="work" aria-label="Selected engineering case studies" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading (FEU Green & Gold Accent) + Project-Tinted Tap Pill Glide Bar */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#925E06]">
              <span aria-hidden="true" className="h-[2px] w-5 bg-[#C89216]" />
              Selected Work
            </p>
            <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Selected Engineering <span className="text-signal">Projects</span>
            </h2>
            <p className="mt-1.5 font-mono text-xs text-muted">
              Problem statement, role, stack, metrics, and testing approach for each project.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Quick jump to project"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-line bg-surface p-1"
          >
            {jumpTabs.map((tab) => {
              const isActive = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectJumpTab(tab.id)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    isActive ? 'text-surface' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-jump-pill"
                      aria-hidden="true"
                      transition={
                        prefersReduced
                          ? { duration: 0.08 }
                          : { type: 'spring', stiffness: 460, damping: 34, mass: 0.8 }
                      }
                      className={`absolute inset-0 rounded-md ${tab.pillBg}`}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative z-10 h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-white/90' : tab.dotBg
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Flagship Inline Case-Study Cards */}
        <div className="mt-8 space-y-6">
          {flagshipCaseStudies.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              email={profile.links.email}
              isFocused={selectedTab === project.id}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>

        {/* Compact Single-Line "Also Built" Strip (FEU Gold & Green Accented) */}
        <div
          id="also-built"
          className="mt-10 scroll-mt-24 rounded-lg border border-line border-l-[3px] border-l-[#046A38] bg-surface px-4 py-4 sm:px-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#925E06]">
                Also Built
              </span>
              {alsoBuilt.map((item) => (
                <div
                  key={item.id}
                  className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-sm"
                >
                  <span className="font-bold text-signal">{item.title}</span>
                  <span aria-hidden="true" className="text-muted">
                    ·
                  </span>
                  <span className="text-muted">{item.summary}</span>
                  <span className="font-mono text-xs text-muted">({item.stack})</span>
                </div>
              ))}
            </div>

            {alsoBuilt[0] && (
              <div className="flex shrink-0 items-center gap-4">
                <LinkPreview href={alsoBuilt[0].repoUrl}>
                  <a
                    href={alsoBuilt[0].repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-ink underline-offset-4 hover:text-signal hover:underline"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </LinkPreview>
                {alsoBuilt[0].liveUrl && (
                  <LinkPreview href={alsoBuilt[0].liveUrl}>
                    <a
                      href={alsoBuilt[0].liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-signal underline-offset-4 hover:underline"
                    >
                      Live
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </LinkPreview>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
