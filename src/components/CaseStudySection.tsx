import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Mail, Maximize2 } from 'lucide-react';
import { portfolioData, type CaseStudyProject } from '../data/portfolio';
import type { LightboxImage } from './ImageLightbox';
import { VelocityTiltCard } from './MotionPrimitives';
import { SmoothImage } from './SmoothImage';

interface CaseStudySectionProps {
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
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
  const primaryImage = project.images[0];
  const secondaryImages = project.images.slice(1, 3);

  return (
    <article
      id={`case-${project.id}`}
      className={`scroll-mt-24 rounded-lg border bg-surface p-5 transition-colors duration-200 sm:p-7 ${
        isFocused ? 'border-signal/60 ring-1 ring-signal/15' : 'border-line'
      }`}
    >
      {/* Header Row: Index, Title, Category & Direct Live/Repo Links */}
      <div className="flex flex-col justify-between gap-3 border-b border-line pb-4 sm:flex-row sm:items-baseline">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-sm font-bold tabular-nums text-status">
            {project.index}
          </span>
          <h3 className="font-sans text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-muted">{project.category}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-signal underline-offset-4 hover:underline"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-ink underline-offset-4 hover:text-signal hover:underline"
            >
              <Github className="h-3.5 w-3.5" />
              Source Repo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {!project.liveUrl && !project.repoUrl && (
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(`Code & Architecture Walkthrough: ${project.title}`)}`}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-medium text-signal underline-offset-4 hover:underline"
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
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                Problem
              </dt>
              <dd className="mt-1 text-ink">{project.problem}</dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                My Role
              </dt>
              <dd className="mt-1 text-muted">{project.role}</dd>
            </div>
          </dl>

          {/* Defensible Metric Strip */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-md border border-line bg-canvas px-4 py-3">
            <span className="font-mono text-base font-bold tabular-nums text-ink sm:text-lg">
              {project.metricValue}
            </span>
            <span className="font-mono text-xs text-muted">{project.metricLabel}</span>
          </div>

          {/* Tech Stack (Clean Unboxed Monospace Metadata) */}
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
              Tech Stack
            </p>
            <p className="mt-1 font-mono text-xs leading-relaxed text-ink">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* How It Is Tested (Honest Verification + Transparent CI/pytest Placeholder) */}
          <div className="border-t border-line pt-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-signal" />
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
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-canvas text-left transition-shadow duration-200 hover:border-signal/50 hover:shadow-md hover:shadow-ink/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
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
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-canvas text-left transition-colors hover:border-signal/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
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
    </article>
  );
}

export function CaseStudySection({ onOpenLightbox }: CaseStudySectionProps) {
  const { flagshipCaseStudies, alsoBuilt, profile } = portfolioData;
  const prefersReduced = useReducedMotion();
  const [selectedTab, setSelectedTab] = useState<string>('all');

  const jumpTabs = [
    { id: 'all', label: 'All (3)' },
    ...flagshipCaseStudies.map((p) => ({
      id: p.id,
      label: `${p.index} ${p.title}`,
    })),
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
        {/* Section Heading + Tap Pill Glide Quick-Jump Bar */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-status">
              Selected Work
            </p>
            <h2 className="mt-1 font-sans text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Selected Engineering Projects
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
                  className={`relative cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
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
                      className="absolute inset-0 rounded-md bg-signal"
                    />
                  )}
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

        {/* Compact Single-Line "Also Built" Strip (Demoted Non-Backend Projects) */}
        <div id="also-built" className="mt-10 scroll-mt-24 border-t border-line pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Also Built
              </span>
              {alsoBuilt.map((item) => (
                <div
                  key={item.id}
                  className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-sm"
                >
                  <span className="font-bold text-ink">{item.title}</span>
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
                {alsoBuilt[0].liveUrl && (
                  <a
                    href={alsoBuilt[0].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-signal underline-offset-4 hover:underline"
                  >
                    Live
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
