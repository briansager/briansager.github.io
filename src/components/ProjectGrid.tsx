import { useEffect, useMemo, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { portfolioData, type Project, type ProjectImage } from '../data/portfolio';
import type { LightboxImage } from './ImageLightbox';

interface ProjectGridProps {
  activeDomain: string | null;
  onSelectDomain: (domainId: string | null) => void;
  onPlayClick: () => void;
  onPlayTick: () => void;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
}

function handleCardKeyDown(e: KeyboardEvent<HTMLElement>, onOpen: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onOpen();
  }
}

function FeaturedProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      onMouseMove={handleSpotlightMove}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => handleCardKeyDown(e, () => onSelect(project))}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${project.title}`}
      className="spotlight-card group cursor-pointer overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-signal/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      <div className="relative z-10">
        <div className="border-b border-line p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-signal">
              <span>{project.code}</span>
              <span className="text-line">/</span>
              <span>{project.subtitle ?? project.category}</span>
            </div>
            <div className="flex items-center gap-2">
              {project.period && (
                <span className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-muted">
                  {project.period}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded border border-signal/30 bg-signal/10 px-2 py-0.5 font-mono text-[11px] font-medium text-signal transition-colors group-hover:bg-signal group-hover:text-slate-950">
                Inspect Spec
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-signal sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 divide-y divide-line border-b border-line bg-canvas/40 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="p-4 sm:p-5">
                <div className="font-mono text-xl font-bold text-signal sm:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-6 p-6 sm:p-8">
          <ul className="space-y-2 text-sm leading-relaxed text-muted">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {project.galleries?.[0] && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {project.galleries[0].images.map((image) => (
                <figure key={image.src} className="min-w-0">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line bg-canvas">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-1.5 font-mono text-[11px] text-muted">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const previewImages = project.galleries?.[0]?.images ?? [];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      onMouseMove={handleSpotlightMove}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => handleCardKeyDown(e, () => onSelect(project))}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${project.title}`}
      className="spotlight-card group flex h-full cursor-pointer flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-signal/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="text-signal">{project.code}</span>
            <span className="text-line">/</span>
            <span>{project.category}</span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors group-hover:text-signal">
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <h3 className="mt-2.5 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-signal">
          {project.title}
        </h3>
        <p className="mt-2 font-mono text-xs leading-relaxed text-muted">
          {project.stack.join(' · ')}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

        {project.statusNote && (
          <p className="mt-4 rounded-lg border border-status/25 bg-status/5 px-3 py-2 font-mono text-xs text-muted">
            <span className="font-semibold text-status">Status: </span>
            {project.statusNote}
          </p>
        )}

        {previewImages.length > 0 && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {previewImages.map((image) => (
              <figure key={image.src} className="min-w-0">
                <div className="aspect-[4/3] overflow-hidden rounded-md border border-line bg-canvas">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-1 truncate font-mono text-[10px] text-muted">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal hover:underline"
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
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted hover:text-ink hover:underline"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectDetailModal({
  project,
  onClose,
  onPlayTick,
  onOpenLightbox,
}: {
  project: Project | null;
  onClose: () => void;
  onPlayTick: () => void;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}) {
  const allImages = useMemo<ProjectImage[]>(() => {
    if (!project?.galleries) return [];
    return project.galleries.flatMap((g) => g.images);
  }, [project]);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeImage = allImages[selectedImageIdx] ?? null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line bg-canvas/60 px-6 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
                  <span>{project.code}</span>
                  <span className="text-line">/</span>
                  <span>{project.subtitle ?? project.category}</span>
                  {project.period && (
                    <>
                      <span className="text-line">/</span>
                      <span className="text-muted">{project.period}</span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* Overview */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {project.summary}
                </p>
              </div>

              {/* Metrics */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-2 divide-y divide-line overflow-hidden rounded-lg border border-line bg-canvas sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="p-4">
                      <div className="font-mono text-xl font-bold text-signal">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem / Solution & Implementation Details */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
                  Engineering Breakdown &amp; Implementation
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-status" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {project.statusNote && (
                  <p className="mt-4 rounded-lg border border-status/30 bg-status/10 px-3.5 py-2.5 font-mono text-xs text-ink">
                    <span className="font-semibold text-status">Status: </span>
                    {project.statusNote}
                  </p>
                )}
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-signal">
                  <Layers className="h-3.5 w-3.5" />
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Gallery */}
              {activeImage && (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
                      Gallery ({selectedImageIdx + 1} / {allImages.length})
                    </h4>
                    <span className="font-mono text-xs text-muted">{activeImage.caption}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onPlayTick();
                      onOpenLightbox(allImages, selectedImageIdx);
                    }}
                    className="group relative mt-3 block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-canvas text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    aria-label={`View ${activeImage.caption} full screen`}
                  >
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      className="mx-auto max-h-[380px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas/85 px-2.5 py-1 font-mono text-[11px] text-ink opacity-80 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5 text-signal" />
                      Expand
                    </span>
                  </button>

                  {allImages.length > 1 && (
                    <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {allImages.map((img, idx) => {
                        const isCurrent = idx === selectedImageIdx;
                        return (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() => {
                              onPlayTick();
                              setSelectedImageIdx(idx);
                              onOpenLightbox(allImages, idx);
                            }}
                            aria-label={`Inspect ${img.caption} full screen`}
                            className={`group relative cursor-zoom-in overflow-hidden rounded-md border transition-all ${
                              isCurrent
                                ? 'border-signal ring-2 ring-signal/40'
                                : 'border-line opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              className="aspect-[4/3] h-full w-full object-cover"
                            />
                            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/35 opacity-0 transition-opacity group-hover:opacity-100">
                              <Maximize2 className="h-3.5 w-3.5 text-white" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/60 px-6 py-3.5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-signal px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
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
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-signal/60"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View Source
                  </a>
                )}
                {!project.liveUrl && !project.repoUrl && (
                  <span className="font-mono text-xs text-muted">
                    Hardware / academic project documentation
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
              >
                ESC to close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectGrid({
  activeDomain,
  onSelectDomain,
  onPlayClick,
  onPlayTick,
  onOpenLightbox,
}: ProjectGridProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (!activeDomain) return portfolioData.projects;
    return portfolioData.projects.filter((project) =>
      project.skillDomains.includes(activeDomain),
    );
  }, [activeDomain]);

  const featured = filteredProjects.find((p) => p.featured);
  const secondary = filteredProjects.filter((p) => !p.featured);

  const filterPills = [
    { id: null as string | null, label: 'All' },
    ...portfolioData.skills.map((s) => ({ id: s.id as string | null, label: s.title })),
  ];

  const handleOpenProject = (project: Project) => {
    onPlayClick();
    setSelectedProject(project);
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="border-b border-line py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal">
              02 // Selected Work
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Engineering Projects
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            Click any project card to inspect full specifications.
          </p>
        </div>

        {/* Synced Domain Filter Pills */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by skill domain"
        >
          {filterPills.map((pill) => {
            const isActive = activeDomain === pill.id;
            return (
              <button
                key={pill.id ?? 'all'}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onPlayTick();
                  onSelectDomain(pill.id);
                }}
                className={`relative rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border-signal text-slate-950'
                    : 'border-line bg-surface text-muted hover:border-signal/60 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[5px] bg-signal"
                  />
                )}
                <span className="relative z-10 font-medium">{pill.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {featured && (
              <FeaturedProjectCard
                key={featured.id}
                project={featured}
                onSelect={handleOpenProject}
              />
            )}
          </AnimatePresence>

          {secondary.length > 0 && (
            <motion.div layout className="grid gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {secondary.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={handleOpenProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {filteredProjects.length === 0 && (
            <div className="rounded-xl border border-line bg-surface p-8 text-center">
              <p className="font-mono text-sm text-muted">
                No projects match this domain filter yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  onPlayTick();
                  onSelectDomain(null);
                }}
                className="mt-4 rounded-md border border-signal bg-signal/10 px-3.5 py-2 font-mono text-xs font-medium text-signal hover:bg-signal hover:text-slate-950"
              >
                Show All Projects
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => {
          onPlayTick();
          setSelectedProject(null);
        }}
        onPlayTick={onPlayTick}
        onOpenLightbox={onOpenLightbox}
      />
    </motion.section>
  );
}
