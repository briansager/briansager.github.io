import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { portfolioData, type Project, type ProjectImage } from '../data/portfolio';
import { useScrollLock } from '../hooks/useScrollLock';
import type { LightboxImage } from './ImageLightbox';
import { MissingImagePlaceholder, SmoothImage } from './SmoothImage';

interface ProjectGridProps {
  activeDomain: string | null;
  onSelectDomain: (domainId: string | null) => void;
  selectedProject: Project | null;
  onSelectProject: (project: Project | null) => void;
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
      data-cursor="inspect"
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
                    <SmoothImage
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      wrapperClassName="h-full w-full"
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
      data-cursor="inspect"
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
                  <SmoothImage
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    wrapperClassName="h-full w-full"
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

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('button, a, input, textarea, select, [role="button"]'));
}

function StageImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <MissingImagePlaceholder
        src={src}
        className="max-h-full rounded-md border border-dashed border-line"
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setFailed(true)}
      className="max-h-full max-w-full rounded-md object-contain"
    />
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
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    const activeThumb = thumbRefs.current[selectedImageIdx];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [selectedImageIdx]);

  useScrollLock(Boolean(project));

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key;
      const lower = key.toLowerCase();

      if (key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if ((key === 'ArrowRight' || lower === 'd') && allImages.length > 1) {
        e.preventDefault();
        onPlayTick();
        setSelectedImageIdx((prev) => (prev + 1) % allImages.length);
      } else if ((key === 'ArrowLeft' || lower === 'a') && allImages.length > 1) {
        e.preventDefault();
        onPlayTick();
        setSelectedImageIdx((prev) => (prev - 1 + allImages.length) % allImages.length);
      } else if (key === 'Home' && allImages.length > 1) {
        e.preventDefault();
        onPlayTick();
        setSelectedImageIdx(0);
      } else if (key === 'End' && allImages.length > 1) {
        e.preventDefault();
        onPlayTick();
        setSelectedImageIdx(allImages.length - 1);
      } else if (lower === 'f' && allImages.length > 0) {
        e.preventDefault();
        onPlayTick();
        onOpenLightbox(allImages, selectedImageIdx);
      } else if (
        (key === 'Enter' || key === ' ') &&
        allImages.length > 0 &&
        !isInteractiveTarget(e.target)
      ) {
        e.preventDefault();
        onPlayTick();
        onOpenLightbox(allImages, selectedImageIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, allImages, selectedImageIdx, onClose, onPlayTick, onOpenLightbox]);

  const activeImage = allImages[selectedImageIdx] ?? null;
  const hasMultipleImages = allImages.length > 1;

  const handlePrevImage = () => {
    if (!hasMultipleImages) return;
    onPlayTick();
    setSelectedImageIdx((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleNextImage = () => {
    if (!hasMultipleImages) return;
    onPlayTick();
    setSelectedImageIdx((prev) => (prev + 1) % allImages.length);
  };

  const handleStageTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleStageTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || !touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNextImage();
      } else {
        handlePrevImage();
      }
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-sm sm:p-6"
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
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl sm:max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-line bg-canvas/60 px-4 py-3.5 sm:px-6 sm:py-4">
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
                className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink sm:h-9 sm:w-9"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6">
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
                      Gallery
                    </h4>
                    <span className="font-mono text-xs text-muted">{activeImage.caption}</span>
                  </div>

                  {/* Main Image Stage */}
                  <div
                    onTouchStart={handleStageTouchStart}
                    onTouchEnd={handleStageTouchEnd}
                    className="relative mt-3 flex h-[42vh] min-h-[260px] max-h-[520px] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas/70 sm:min-h-[280px]"
                  >
                    {/* Top-Left Counter Pill */}
                    <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-md border border-line bg-canvas/85 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-sm">
                      {selectedImageIdx + 1} / {allImages.length}
                    </span>

                    {/* Top-Right Full Screen Button */}
                    <button
                      type="button"
                      onClick={() => {
                        onPlayTick();
                        onOpenLightbox(allImages, selectedImageIdx);
                      }}
                      className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas/85 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                      aria-label={`Open ${activeImage.caption} in full screen`}
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-signal" />
                      Full screen
                    </button>

                    {/* Prev / Next Chevrons */}
                    {hasMultipleImages && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrevImage}
                          className="absolute left-2.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-canvas/85 text-ink shadow-md backdrop-blur-sm transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:left-3 sm:h-9 sm:w-9"
                          aria-label="Previous project image"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextImage}
                          className="absolute right-2.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-canvas/85 text-ink shadow-md backdrop-blur-sm transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:right-3 sm:h-9 sm:w-9"
                          aria-label="Next project image"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}

                    {/* Clickable Active Image */}
                    <button
                      type="button"
                      onClick={() => {
                        onPlayTick();
                        onOpenLightbox(allImages, selectedImageIdx);
                      }}
                      className="flex h-full w-full cursor-zoom-in items-center justify-center p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal sm:p-4"
                      aria-label={`View ${activeImage.caption} full screen`}
                    >
                      <StageImage key={activeImage.src} src={activeImage.src} alt={activeImage.alt} />
                    </button>
                  </div>

                  {/* Single-Row Horizontal Filmstrip */}
                  {hasMultipleImages && (
                    <div
                      className="mt-3 flex items-center gap-2 overflow-x-auto pb-2 pt-1"
                      role="listbox"
                      aria-label="Project gallery thumbnails"
                    >
                      {allImages.map((img, idx) => {
                        const isCurrent = idx === selectedImageIdx;
                        return (
                          <button
                            key={img.src}
                            ref={(el) => {
                              thumbRefs.current[idx] = el;
                            }}
                            type="button"
                            role="option"
                            aria-selected={isCurrent}
                            onClick={() => {
                              onPlayTick();
                              setSelectedImageIdx(idx);
                            }}
                            aria-label={`Show ${img.caption}`}
                            className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                              isCurrent
                                ? 'border-signal ring-2 ring-signal'
                                : 'border-line opacity-70 hover:opacity-100'
                            }`}
                          >
                            <SmoothImage
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              decoding="async"
                              wrapperClassName="h-full w-full"
                              className="h-full w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/60 px-4 py-3 sm:px-6 sm:py-3.5">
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

              <div className="flex flex-wrap items-center gap-3">
                {activeImage && (
                  <span className="hidden font-mono text-[11px] text-muted md:inline">
                    {hasMultipleImages
                      ? '←/→ or A/D navigate · F full screen · ESC close'
                      : 'F full screen · ESC close'}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  ESC to close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function HorizontalProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const previewImages = (project.galleries?.[0]?.images ?? []).slice(0, 3);
  const topMetrics = (project.metrics ?? []).slice(0, 4);

  return (
    <article
      onMouseMove={handleSpotlightMove}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => handleCardKeyDown(e, () => onSelect(project))}
      role="button"
      tabIndex={0}
      data-cursor="inspect"
      aria-label={`Inspect ${project.title}`}
      className={`spotlight-card group flex shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface/95 p-6 shadow-sm backdrop-blur-sm transition-colors hover:border-signal/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
        project.featured
          ? 'w-[540px] xl:w-[600px]'
          : 'w-[450px] xl:w-[500px]'
      }`}
    >
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-signal">{project.code}</span>
            <span className="text-line">/</span>
            <span>{project.featured ? project.subtitle ?? project.category : project.category}</span>
          </div>
          <div className="flex items-center gap-2">
            {project.period && (
              <span className="rounded border border-line bg-canvas px-2 py-0.5 text-[10px]">
                {project.period}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded border border-signal/30 bg-signal/10 px-2 py-0.5 text-[10px] font-medium text-signal transition-colors group-hover:bg-signal group-hover:text-slate-950">
              Inspect
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        <h3 className="mt-3 line-clamp-2 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-signal xl:text-2xl">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        {topMetrics.length > 0 && (
          <div className="mt-4 grid grid-cols-4 divide-x divide-line overflow-hidden rounded-lg border border-line bg-canvas/70">
            {topMetrics.map((metric) => (
              <div key={metric.label} className="px-2.5 py-2">
                <div className="truncate font-mono text-sm font-bold text-signal">
                  {metric.value}
                </div>
                <div className="truncate font-mono text-[9px] uppercase tracking-wider text-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {previewImages.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {previewImages.map((image) => (
              <div
                key={image.src}
                className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-canvas"
              >
                <SmoothImage
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3">
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-signal hover:underline"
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
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-muted hover:text-ink hover:underline"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source
                </a>
              )}
              {!project.liveUrl && !project.repoUrl && (
                <span className="font-mono text-[11px] text-muted">
                  Click card for full spec
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] text-muted">
              {project.stack.length} techs
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function DesktopHorizontalProjects({
  filteredProjects,
  activeDomain,
  filterPills,
  onSelectDomain,
  onOpenProject,
  onPlayTick,
}: {
  filteredProjects: Project[];
  activeDomain: string | null;
  filterPills: { id: string | null; label: string }[];
  onSelectDomain: (domainId: string | null) => void;
  onOpenProject: (project: Project) => void;
  onPlayTick: () => void;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScrollX, setMaxScrollX] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxScrollX]);
  const watermarkX = useTransform(smoothProgress, [0, 1], ['4%', '-22%']);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxScrollX(Math.max(0, overflow));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [filteredProjects.length, activeDomain]);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeDomain, filteredProjects.length]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (filteredProjects.length <= 1) {
      setActiveIndex(0);
      return;
    }
    const idx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(latest * (filteredProjects.length - 1))),
    );
    setActiveIndex(idx);
  });

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];
  const paddedCurrent = String(activeIndex + 1).padStart(2, '0');
  const paddedTotal = String(filteredProjects.length).padStart(2, '0');

  const handleFilterClick = (pillId: string | null) => {
    onPlayTick();
    onSelectDomain(pillId);
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      style={{ height: `${Math.max(220, filteredProjects.length * 65)}vh` }}
      className="relative border-b border-line"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pb-7 pt-20">
        {/* Giant Ultra-Subtle Parallax Background Watermark */}
        <motion.div
          aria-hidden="true"
          style={{ x: watermarkX }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 -translate-y-1/2 select-none whitespace-nowrap font-sans text-[12vw] font-extrabold uppercase tracking-tighter text-ink/[0.03] dark:text-ink/[0.04]"
        >
          ENGINEERING WORK · SELECTED SYSTEMS
        </motion.div>

        {/* Top Filter Bar */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8 2xl:max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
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
                    onClick={() => handleFilterClick(pill.id)}
                    className={`relative rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? 'border-signal text-slate-950'
                        : 'border-line bg-surface/90 text-muted backdrop-blur-sm hover:border-signal/60 hover:text-ink'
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

            <span className="font-mono text-xs text-muted">
              Scroll to glide · Click any card to inspect
            </span>
          </div>
        </div>

        {/* Horizontal Scroll-Scrubbed Track */}
        <div ref={viewportRef} className="relative z-10 flex w-full flex-1 items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x: trackX }}
            className="flex items-stretch gap-6 pl-[max(1.5rem,calc((100vw-72rem)/2+2rem))] pr-[12vw] 2xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          >
            {/* Intro Editorial Block */}
            <div className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm xl:w-[360px]">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-signal">
                  02 // Selected Engineering Work
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink xl:text-4xl">
                  Built from circuit to browser.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Embedded hydroponics, closed-loop hardware controls, network protocol telemetry,
                  audiovisual synthesis, and a 3D Murim RPG.
                </p>
              </div>

              <div className="mt-8 border-t border-line pt-4">
                <div className="flex items-center justify-between font-mono text-xs text-muted">
                  <span>ACTIVE TRACK</span>
                  <span className="text-signal">{filteredProjects.length} PROJECTS</span>
                </div>
                <div className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-medium text-ink">
                  <span>Scroll vertically to glide</span>
                  <ArrowRight className="h-3.5 w-3.5 text-signal" />
                </div>
              </div>
            </div>

            {/* Project Cards (PRJ-01 -> PRJ-08) */}
            {filteredProjects.map((project) => (
              <HorizontalProjectCard
                key={project.id}
                project={project}
                onSelect={onOpenProject}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom Progress Bar & Active Card Counter */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8 2xl:max-w-7xl">
          <div className="flex items-center justify-between gap-4 font-mono text-xs">
            <div className="flex min-w-0 items-center gap-3">
              <span className="rounded border border-signal/40 bg-signal/10 px-2.5 py-0.5 font-semibold text-signal">
                {paddedCurrent} / {paddedTotal}
              </span>
              {activeProject && (
                <span className="truncate text-muted">
                  <strong className="text-ink">{activeProject.code}</strong> · {activeProject.title}
                </span>
              )}
            </div>
            <span className="flex-none text-[11px] uppercase tracking-wider text-muted">
              Track Progress
            </span>
          </div>

          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-line/70">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full origin-left rounded-full bg-signal"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileProjectGrid({
  filteredProjects,
  featured,
  secondary,
  activeDomain,
  filterPills,
  onSelectDomain,
  onOpenProject,
  onPlayTick,
}: {
  filteredProjects: Project[];
  featured: Project | undefined;
  secondary: Project[];
  activeDomain: string | null;
  filterPills: { id: string | null; label: string }[];
  onSelectDomain: (domainId: string | null) => void;
  onOpenProject: (project: Project) => void;
  onPlayTick: () => void;
}) {
  return (
    <section id="projects" className="border-b border-line py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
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

        <div className="mt-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {featured && (
              <FeaturedProjectCard
                key={featured.id}
                project={featured}
                onSelect={onOpenProject}
              />
            )}
          </AnimatePresence>

          {secondary.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {secondary.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onOpenProject}
                  />
                ))}
              </AnimatePresence>
            </div>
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
        </div>
      </div>
    </section>
  );
}

export function ProjectGrid({
  activeDomain,
  onSelectDomain,
  selectedProject,
  onSelectProject,
  onPlayClick,
  onPlayTick,
  onOpenLightbox,
}: ProjectGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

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
    onSelectProject(project);
  };

  const usePinnedHorizontal = isDesktop && !shouldReduceMotion && filteredProjects.length > 0;

  return (
    <>
      {usePinnedHorizontal ? (
        <DesktopHorizontalProjects
          filteredProjects={filteredProjects}
          activeDomain={activeDomain}
          filterPills={filterPills}
          onSelectDomain={onSelectDomain}
          onOpenProject={handleOpenProject}
          onPlayTick={onPlayTick}
        />
      ) : (
        <MobileProjectGrid
          filteredProjects={filteredProjects}
          featured={featured}
          secondary={secondary}
          activeDomain={activeDomain}
          filterPills={filterPills}
          onSelectDomain={onSelectDomain}
          onOpenProject={handleOpenProject}
          onPlayTick={onPlayTick}
        />
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => {
          onPlayTick();
          onSelectProject(null);
        }}
        onPlayTick={onPlayTick}
        onOpenLightbox={onOpenLightbox}
      />
    </>
  );
}
