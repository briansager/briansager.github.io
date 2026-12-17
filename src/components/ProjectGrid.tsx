import {
  forwardRef,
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
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Github,
  Layers,
  Layout,
  LayoutGrid,
  Maximize2,
  MoveHorizontal,
  Plus,
  Server,
  X,
} from 'lucide-react';
import { portfolioData, type Project, type ProjectImage } from '../data/portfolio';
import { getProjectAccentStyle, getProjectTheme } from '../data/projectThemes';
import { useScrollLock } from '../hooks/useScrollLock';
import type { LightboxImage } from './ImageLightbox';
import { MissingImagePlaceholder, SmoothImage } from './SmoothImage';

interface ProjectGridProps {
  theme: 'light' | 'dark';
  activeDomain: string | null;
  onSelectDomain: (domainId: string | null) => void;
  selectedProject: Project | null;
  onSelectProject: (project: Project | null) => void;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

const spotlightRafMap = new WeakMap<HTMLElement, number>();

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const clientX = e.clientX;
  const clientY = e.clientY;
  if (spotlightRafMap.has(el)) return;
  const id = window.requestAnimationFrame(() => {
    spotlightRafMap.delete(el);
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  });
  spotlightRafMap.set(el, id);
}

function handleCardKeyDown(e: KeyboardEvent<HTMLElement>, onOpen: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onOpen();
  }
}

const FeaturedProjectCard = forwardRef<
  HTMLElement,
  {
    project: Project;
    theme: 'light' | 'dark';
    indexLabel: string;
    onSelect: (project: Project) => void;
    onQuickPreview: (project: Project) => void;
  }
>(function FeaturedProjectCard({ project, theme, indexLabel, onSelect, onQuickPreview }, ref) {
  const visual = getProjectTheme(project);
  const accentStyle = getProjectAccentStyle(project, theme);

  return (
    <motion.article
      ref={ref}
      layout
      style={accentStyle}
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
      className="spotlight-card group relative cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-signal/50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      {/* Bold Low-Opacity Editorial Background Index Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-3 z-0 select-none font-sans text-7xl font-extrabold leading-none tracking-tighter text-ink/[0.06] transition-transform duration-300 group-hover:scale-105 dark:text-ink/[0.08] sm:right-7 sm:top-4 sm:text-9xl"
      >
        {indexLabel}
      </span>

      <div className="relative z-10">
        <div className="border-b border-line p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-signal">
              <span className="font-bold">{project.code}</span>
              <span className="text-line">/</span>
              <span>{project.subtitle ?? project.category}</span>
            </div>
            {project.period && (
              <span className="font-mono text-xs tabular-nums text-muted">
                {project.period}
              </span>
            )}
          </div>

          <h3 className="mt-3 max-w-2xl text-2xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-signal sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {project.summary}
          </p>

          <p className="mt-4 font-mono text-xs text-muted">
            {project.tags.join(' · ')}
          </p>
        </div>

        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 divide-y divide-line border-b border-line bg-canvas/40 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="p-4 sm:p-5">
                <div className="font-mono text-xl font-bold tabular-nums text-signal sm:text-2xl">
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
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-canvas">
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

          {/* Tactile Pill Action Row (EXPLORE + +) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <span className="font-mono text-xs text-muted">
              {visual.punchySubtitle}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-signal hover:bg-signal hover:text-white dark:hover:text-slate-950"
              >
                EXPLORE
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickPreview(project);
                }}
                aria-label={`Quick view ${project.title} gallery`}
                title="Open photo gallery"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-ink text-canvas transition-transform hover:scale-105 active:scale-95"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
});

const ProjectCard = forwardRef<
  HTMLElement,
  {
    project: Project;
    theme: 'light' | 'dark';
    indexLabel: string;
    onSelect: (project: Project) => void;
    onQuickPreview: (project: Project) => void;
  }
>(function ProjectCard({ project, theme, indexLabel, onSelect, onQuickPreview }, ref) {
  const previewImages = project.galleries?.[0]?.images ?? [];
  const accentStyle = getProjectAccentStyle(project, theme);

  return (
    <motion.article
      ref={ref}
      layout
      style={accentStyle}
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
      className="spotlight-card group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-signal/50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      {/* Bold Low-Opacity Background Index Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-2 z-0 select-none font-sans text-7xl font-extrabold leading-none tracking-tighter text-ink/[0.06] transition-transform duration-300 group-hover:scale-105 dark:text-ink/[0.08]"
      >
        {indexLabel}
      </span>

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="font-bold text-signal">{project.code}</span>
          <span className="text-line">/</span>
          <span>{project.category}</span>
        </div>

        <h3 className="mt-2.5 pr-12 text-xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-signal">
          {project.title}
        </h3>
        <p className="mt-2 font-mono text-xs leading-relaxed text-muted">
          {project.stack.slice(0, 4).join(' · ')}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

        {project.statusNote && (
          <p className="mt-4 rounded-xl border border-status/25 bg-status/5 px-3 py-2 font-mono text-xs text-muted">
            <span className="font-semibold text-status">Status: </span>
            {project.statusNote}
          </p>
        )}

        {previewImages.length > 0 && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {previewImages.map((image) => (
              <figure key={image.src} className="min-w-0">
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line bg-canvas">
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
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-signal hover:underline"
                >
                  Live
                  <ExternalLink className="h-3 w-3" />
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
                  Code
                </a>
              )}
            </div>

            {/* Crisp Pill Action Buttons (EXPLORE + +) */}
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full border border-line bg-canvas px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition-colors hover:border-signal hover:bg-signal hover:text-white dark:hover:text-slate-950"
              >
                EXPLORE
                <ArrowUpRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickPreview(project);
                }}
                aria-label={`Quick view ${project.title} gallery`}
                title="Open photo gallery"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-full bg-ink text-canvas transition-transform hover:scale-105 active:scale-95"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
});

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

type ProjectDetailTab = 'preview' | 'backend' | 'frontend';

const MODAL_TABS: {
  id: ProjectDetailTab;
  step: string;
  label: string;
  icon: typeof Eye;
}[] = [
  { id: 'preview', step: '01', label: 'Preview', icon: Eye },
  { id: 'backend', step: '02', label: 'Backend', icon: Server },
  { id: 'frontend', step: '03', label: 'Frontend', icon: Layout },
];

function ProjectDetailModal({
  project,
  onClose,
  onOpenLightbox,
}: {
  project: Project | null;
  onClose: () => void;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}) {
  // Always render modal in crisp dark studio surface so screenshots and Orbit accents pop cleanly
  const modalAccentStyle = project ? getProjectAccentStyle(project, 'dark') : undefined;
  const allImages = useMemo<ProjectImage[]>(() => {
    if (!project?.galleries) return [];
    return project.galleries.flatMap((g) => g.images);
  }, [project]);

  const [activeTab, setActiveTab] = useState<ProjectDetailTab>('preview');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveTab('preview');
    setSelectedImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activeTab, project?.id]);

  useEffect(() => {
    if (activeTab !== 'preview') return;
    const activeThumb = thumbRefs.current[selectedImageIdx];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [selectedImageIdx, activeTab]);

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
      } else if (key === '1') {
        e.preventDefault();
        setActiveTab('preview');
      } else if (key === '2') {
        e.preventDefault();
        setActiveTab('backend');
      } else if (key === '3') {
        e.preventDefault();
        setActiveTab('frontend');
      } else if (
        activeTab === 'preview' &&
        (key === 'ArrowRight' || lower === 'd') &&
        allImages.length > 1
      ) {
        e.preventDefault();
        setSelectedImageIdx((prev) => (prev + 1) % allImages.length);
      } else if (
        activeTab === 'preview' &&
        (key === 'ArrowLeft' || lower === 'a') &&
        allImages.length > 1
      ) {
        e.preventDefault();
        setSelectedImageIdx((prev) => (prev - 1 + allImages.length) % allImages.length);
      } else if (activeTab === 'preview' && key === 'Home' && allImages.length > 1) {
        e.preventDefault();
        setSelectedImageIdx(0);
      } else if (activeTab === 'preview' && key === 'End' && allImages.length > 1) {
        e.preventDefault();
        setSelectedImageIdx(allImages.length - 1);
      } else if (activeTab === 'preview' && lower === 'f' && allImages.length > 0) {
        e.preventDefault();
        onOpenLightbox(allImages, selectedImageIdx);
      } else if (
        activeTab === 'preview' &&
        (key === 'Enter' || key === ' ') &&
        allImages.length > 0 &&
        !isInteractiveTarget(e.target)
      ) {
        e.preventDefault();
        onOpenLightbox(allImages, selectedImageIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, activeTab, allImages, selectedImageIdx, onClose, onOpenLightbox]);

  const activeImage = allImages[selectedImageIdx] ?? null;
  const hasMultipleImages = allImages.length > 1;

  const handlePrevImage = () => {
    if (!hasMultipleImages) return;
    setSelectedImageIdx((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleNextImage = () => {
    if (!hasMultipleImages) return;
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
            style={modalAccentStyle}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="dark theme-dark relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line bg-surface text-ink shadow-2xl sm:max-h-[90vh]"
          >
            <div
              aria-hidden="true"
              className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px]"
            />

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-line bg-canvas/70 px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
                  <span>{project.code}</span>
                  <span className="kda-diamond" aria-hidden="true" />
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
                  className="mt-1 font-sans text-xl font-extrabold uppercase tracking-tight text-ink sm:text-2xl"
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

            {/* 3-Part Architecture Tab Bar: Preview | Backend | Frontend */}
            <div
              role="tablist"
              aria-label="Project overview sections"
              className="grid grid-cols-3 border-b border-line bg-canvas/45 px-3 py-2 sm:px-6 sm:py-2.5"
            >
              {MODAL_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`project-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`project-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center justify-center gap-2 rounded-lg px-2.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors sm:px-4 sm:py-2.5 ${
                      isActive
                        ? 'text-slate-950'
                        : 'text-muted hover:bg-surface/70 hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectDetailActiveTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-signal"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden opacity-75 sm:inline">{tab.step}</span>
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Modal Body */}
            <div ref={bodyScrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6">
              {activeTab === 'preview' && (
                <div
                  id="project-panel-preview"
                  role="tabpanel"
                  aria-labelledby="project-tab-preview"
                  className="space-y-6"
                >
                  {/* Interactive Gallery */}
                  {activeImage && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
                          01 · Visual Preview
                        </h4>
                        <span className="font-mono text-xs text-muted">{activeImage.caption}</span>
                      </div>

                      {/* Main Image Stage */}
                      <div
                        onTouchStart={handleStageTouchStart}
                        onTouchEnd={handleStageTouchEnd}
                        className="relative mt-3 flex h-[40vh] min-h-[240px] max-h-[480px] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas/75 sm:min-h-[280px]"
                      >
                        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-md border border-line bg-canvas/85 px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
                          {selectedImageIdx + 1} / {allImages.length}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            onOpenLightbox(allImages, selectedImageIdx);
                          }}
                          className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas/85 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                          aria-label={`Open ${activeImage.caption} in full screen`}
                        >
                          <Maximize2 className="h-3.5 w-3.5 text-signal" />
                          Full screen
                        </button>

                        {hasMultipleImages && (
                          <>
                            <button
                              type="button"
                              onClick={handlePrevImage}
                              className="absolute left-2.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-canvas/90 text-ink shadow-md transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:left-3 sm:h-9 sm:w-9"
                              aria-label="Previous project image"
                            >
                              <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextImage}
                              className="absolute right-2.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-canvas/90 text-ink shadow-md transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:right-3 sm:h-9 sm:w-9"
                              aria-label="Next project image"
                            >
                              <ChevronRight className="h-5 w-5" />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            onOpenLightbox(allImages, selectedImageIdx);
                          }}
                          className="flex h-full w-full cursor-zoom-in items-center justify-center p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal sm:p-4"
                          aria-label={`View ${activeImage.caption} full screen`}
                        >
                          <StageImage key={activeImage.src} src={activeImage.src} alt={activeImage.alt} />
                        </button>
                      </div>

                      {/* Horizontal Filmstrip */}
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

                  {/* Summary */}
                  <div className="rounded-xl border border-line bg-canvas/55 p-4 sm:p-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
                      Project Summary
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {project.summary}
                    </p>
                    {project.statusNote && (
                      <p className="mt-3.5 rounded-lg border border-status/30 bg-status/10 px-3.5 py-2.5 font-mono text-xs text-ink">
                        <span className="font-semibold text-status">Status: </span>
                        {project.statusNote}
                      </p>
                    )}
                  </div>

                  {/* Metrics */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="grid grid-cols-2 divide-y divide-line overflow-hidden rounded-xl border border-line bg-canvas sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                      {project.metrics.slice(0, 4).map((metric) => (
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

                  {/* Next Layer Prompt */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <span className="font-mono text-xs text-muted">
                      Inspect architecture details by layer:
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab('backend')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-signal/50 bg-signal/10 px-3.5 py-2 font-mono text-xs font-semibold text-signal transition-colors hover:bg-signal hover:text-slate-950"
                      >
                        <Server className="h-3.5 w-3.5" />
                        02 Backend
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('frontend')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-signal/60 hover:text-signal"
                      >
                        <Layout className="h-3.5 w-3.5" />
                        03 Frontend
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'backend' && (
                <div
                  id="project-panel-backend"
                  role="tabpanel"
                  aria-labelledby="project-tab-backend"
                  className="space-y-6"
                >
                  <div className="rounded-xl border border-line bg-canvas/60 p-5 sm:p-6">
                    <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-signal">
                      <Server className="h-3.5 w-3.5" />
                      02 · Backend &amp; Core Systems
                    </p>
                    <h4 className="mt-2 font-sans text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                      {project.backend.heading}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {project.backend.summary}
                    </p>
                  </div>

                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-signal">
                      Implementation Details
                    </h5>
                    <ul className="mt-3 space-y-3">
                      {project.backend.points.map((point, idx) => (
                        <li
                          key={point}
                          className="flex gap-3 rounded-xl border border-line/80 bg-canvas/45 p-3.5 text-sm leading-relaxed text-muted sm:p-4"
                        >
                          <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md border border-signal/35 bg-signal/10 font-mono text-[11px] font-bold text-signal">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-ink/90">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-signal">
                      <Layers className="h-3.5 w-3.5" />
                      Backend &amp; Systems Stack
                    </h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.backend.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-signal/30 bg-signal/10 px-3 py-1.5 font-mono text-xs font-medium text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('preview')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-signal/60 hover:text-ink"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      01 Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('frontend')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-signal/50 bg-signal/10 px-3.5 py-2 font-mono text-xs font-semibold text-signal transition-colors hover:bg-signal hover:text-slate-950"
                    >
                      Next: 03 Frontend
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'frontend' && (
                <div
                  id="project-panel-frontend"
                  role="tabpanel"
                  aria-labelledby="project-tab-frontend"
                  className="space-y-6"
                >
                  <div className="rounded-xl border border-line bg-canvas/60 p-5 sm:p-6">
                    <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-signal">
                      <Layout className="h-3.5 w-3.5" />
                      03 · Frontend &amp; Interface
                    </p>
                    <h4 className="mt-2 font-sans text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                      {project.frontend.heading}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {project.frontend.summary}
                    </p>
                  </div>

                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-signal">
                      UI, Experience &amp; Presentation
                    </h5>
                    <ul className="mt-3 space-y-3">
                      {project.frontend.points.map((point, idx) => (
                        <li
                          key={point}
                          className="flex gap-3 rounded-xl border border-line/80 bg-canvas/45 p-3.5 text-sm leading-relaxed text-muted sm:p-4"
                        >
                          <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md border border-signal/35 bg-signal/10 font-mono text-[11px] font-bold text-signal">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-ink/90">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-signal">
                      <Layers className="h-3.5 w-3.5" />
                      Frontend &amp; Interface Stack
                    </h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.frontend.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-signal/30 bg-signal/10 px-3 py-1.5 font-mono text-xs font-medium text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('backend')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-signal/60 hover:text-ink"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      02 Backend
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('preview')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-signal/50 bg-signal/10 px-3.5 py-2 font-mono text-xs font-semibold text-signal transition-colors hover:bg-signal hover:text-slate-950"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Back to 01 Preview
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/70 px-4 py-3 sm:px-6 sm:py-3.5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-signal px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 transition-opacity hover:opacity-90"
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
                <span className="hidden font-mono text-[11px] text-muted md:inline">
                  {activeTab === 'preview' && activeImage
                    ? hasMultipleImages
                      ? '1/2/3 tabs · ←/→ gallery · F full screen · ESC close'
                      : '1/2/3 tabs · F full screen · ESC close'
                    : '1/2/3 switch tabs · ESC close'}
                </span>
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

function getProjectIndexLabel(project: Project): string {
  const idx = portfolioData.projects.findIndex((p) => p.id === project.id);
  return String((idx >= 0 ? idx : 0) + 1).padStart(2, '0');
}

function HorizontalProjectCard({
  project,
  theme,
  indexLabel,
  onSelect,
  onQuickPreview,
}: {
  project: Project;
  theme: 'light' | 'dark';
  indexLabel: string;
  onSelect: (project: Project) => void;
  onQuickPreview: (project: Project) => void;
}) {
  const previewImages = (project.galleries?.[0]?.images ?? []).slice(0, 3);
  const visual = getProjectTheme(project);
  const accentStyle = getProjectAccentStyle(project, theme);
  const topMetrics = (project.metrics ?? visual.quickMetrics).slice(0, 4);

  return (
    <article
      style={accentStyle}
      onMouseMove={handleSpotlightMove}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => handleCardKeyDown(e, () => onSelect(project))}
      role="button"
      tabIndex={0}
      data-cursor="inspect"
      aria-label={`Inspect ${project.title}`}
      className={`spotlight-card group relative flex shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-sm transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-2 hover:border-signal/60 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
        project.featured
          ? 'w-[540px] xl:w-[600px]'
          : 'w-[450px] xl:w-[500px]'
      }`}
    >
      {/* Bold Low-Opacity Background Index Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-2 z-0 select-none font-sans text-8xl font-extrabold leading-none tracking-tighter text-ink/[0.06] transition-transform duration-300 group-hover:scale-105 dark:text-ink/[0.08]"
      >
        {indexLabel}
      </span>

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="font-bold text-signal">{project.code}</span>
            <span className="text-line">/</span>
            <span>{project.featured ? project.subtitle ?? project.category : project.category}</span>
          </div>
          {project.period && (
            <span className="font-mono text-[11px] tabular-nums text-muted">
              {project.period}
            </span>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 pr-14 text-xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-signal xl:text-2xl">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        {topMetrics.length > 0 && (
          <div className="mt-4 grid grid-cols-4 divide-x divide-line overflow-hidden rounded-xl border border-line bg-canvas/70">
            {topMetrics.map((metric) => (
              <div key={metric.label} className="px-2.5 py-2">
                <div className="truncate font-mono text-sm font-bold tabular-nums text-signal">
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
          <p className="truncate font-mono text-[11px] text-muted">
            {project.tags.slice(0, 5).join(' · ')}
          </p>

          <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3.5">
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
                  {project.stack.length} core modules
                </span>
              )}
            </div>

            {/* Tactile Pill Action Buttons (EXPLORE + +) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition-colors hover:border-signal hover:bg-signal hover:text-white dark:hover:text-slate-950"
              >
                EXPLORE
                <ArrowUpRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickPreview(project);
                }}
                aria-label={`Quick view ${project.title} gallery`}
                title="Open photo gallery"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-full bg-ink text-canvas transition-transform hover:scale-105 active:scale-95"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function DesktopGuidedProjects({
  theme,
  filteredProjects,
  activeDomain,
  filterPills,
  onSelectDomain,
  onOpenProject,
  onQuickPreview,
  onSwitchToGrid,
}: {
  theme: 'light' | 'dark';
  filteredProjects: Project[];
  activeDomain: string | null;
  filterPills: { id: string | null; label: string }[];
  onSelectDomain: (domainId: string | null) => void;
  onOpenProject: (project: Project) => void;
  onQuickPreview: (project: Project) => void;
  onSwitchToGrid: () => void;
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
    stiffness: 160,
    damping: 26,
    mass: 0.32,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxScrollX]);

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
  const activeAccentStyle = activeProject
    ? getProjectAccentStyle(activeProject, theme)
    : undefined;
  const paddedCurrent = String(activeIndex + 1).padStart(2, '0');
  const paddedTotal = String(filteredProjects.length).padStart(2, '0');

  const scrollToProjectIndex = (targetIdx: number) => {
    if (!containerRef.current) return;
    const clamped = Math.max(0, Math.min(filteredProjects.length - 1, targetIdx));
    const sectionTop = containerRef.current.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, containerRef.current.offsetHeight - window.innerHeight);
    const ratio = filteredProjects.length <= 1 ? 0 : clamped / (filteredProjects.length - 1);
    window.scrollTo({
      top: sectionTop + travel * ratio,
      behavior: 'smooth',
    });
  };

  const handleSkipSection = () => {
    if (!containerRef.current) return;
    const sectionBottom =
      containerRef.current.getBoundingClientRect().top +
      window.scrollY +
      containerRef.current.offsetHeight;
    window.scrollTo({
      top: sectionBottom - 64,
      behavior: 'smooth',
    });
  };

  const handleFilterClick = (pillId: string | null) => {
    onSelectDomain(pillId);
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Compact, responsive vertical travel (no sluggish 520vh trap, cleanly finite 01 -> 08)
  const sectionHeightVh = Math.max(165, 115 + filteredProjects.length * 26);

  return (
    <section
      id="projects"
      ref={containerRef}
      style={{ height: `${sectionHeightVh}vh` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pb-6 pt-20">
        {/* Top Filter Bar + Guided/Grid Switch + Skip */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8 2xl:max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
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
                    className={`relative rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? 'border-signal text-white dark:text-slate-950'
                        : 'border-line bg-surface text-muted hover:border-signal/60 hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-signal"
                      />
                    )}
                    <span className="relative z-10 font-medium">{pill.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Project layout mode"
                className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 font-mono text-[11px] font-semibold text-white dark:text-slate-950">
                  <MoveHorizontal className="h-3.5 w-3.5" />
                  Guided
                </span>
                <button
                  type="button"
                  onClick={onSwitchToGrid}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-muted transition-colors hover:text-ink"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Grid
                </button>
              </div>

              <button
                type="button"
                onClick={handleSkipSection}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface px-3 font-mono text-[11px] font-medium text-muted transition-colors hover:border-signal/60 hover:text-ink"
              >
                Skip
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Bounded Guided Horizontal Track (PRJ-01 -> PRJ-08) */}
        <div
          ref={viewportRef}
          className="relative z-10 flex w-full flex-1 items-center overflow-hidden"
        >
          <motion.div
            ref={trackRef}
            style={{ x: trackX }}
            className="flex items-stretch gap-6 pl-[max(1.5rem,calc((100vw-72rem)/2+2rem))] pr-[10vw] will-change-transform 2xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          >
            {/* Intro Editorial Block */}
            <div className="relative flex w-[320px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-7 xl:w-[360px]">
              <div
                aria-hidden="true"
                className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85"
              />
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
                  <span>02</span>
                  <span className="kda-diamond" aria-hidden="true" />
                  <span>Selected Work</span>
                </p>
                <h2 className="mt-3 font-sans text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-ink xl:text-4xl">
                  Built From Circuit{' '}
                  <span className="text-stroke-ink">To Browser.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Embedded hydroponics, closed-loop hardware controls, network protocol telemetry,
                  audiovisual synthesis, and a 3D Murim RPG.
                </p>
              </div>

              <div className="mt-8 border-t border-line pt-4">
                <div className="flex items-center justify-between font-mono text-xs text-muted">
                  <span>GUIDED TRACK</span>
                  <span className="font-bold tabular-nums text-signal">
                    {filteredProjects.length} PROJECTS
                  </span>
                </div>
                <div className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-medium text-ink">
                  <span>Scroll or step through 01–{paddedTotal}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-signal" />
                </div>
              </div>
            </div>

            {/* Project Cards (Finite PRJ-01 -> PRJ-08) */}
            {filteredProjects.map((project) => (
              <HorizontalProjectCard
                key={project.id}
                project={project}
                theme={theme}
                indexLabel={getProjectIndexLabel(project)}
                onSelect={onOpenProject}
                onQuickPreview={onQuickPreview}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom Guided Progress Bar, Step Dots & Prev/Next Controls */}
        <div
          style={activeAccentStyle}
          className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8 2xl:max-w-7xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex min-w-0 items-center gap-3">
              <span className="rounded-full border border-signal/40 bg-signal/10 px-3 py-0.5 font-semibold tabular-nums text-signal transition-colors duration-300">
                {paddedCurrent} / {paddedTotal}
              </span>
              {activeProject && (
                <span className="truncate text-muted">
                  <strong className="text-signal transition-colors duration-300">
                    {activeProject.code}
                  </strong>{' '}
                  · {activeProject.title}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Clickable Guided Step Indicators */}
              <div className="hidden items-center gap-1.5 sm:flex" aria-label="Jump to project">
                {filteredProjects.map((proj, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => scrollToProjectIndex(idx)}
                      aria-label={`Jump to ${proj.code}: ${proj.title}`}
                      title={`${proj.code} · ${proj.title}`}
                      className={`h-2 rounded-full transition-all ${
                        isCurrent ? 'w-6 bg-signal' : 'w-2 bg-line hover:bg-muted'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToProjectIndex(activeIndex - 1)}
                disabled={activeIndex <= 0}
                aria-label="Previous project"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-signal/60 hover:text-signal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToProjectIndex(activeIndex + 1)}
                disabled={activeIndex >= filteredProjects.length - 1}
                aria-label="Next project"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-signal/60 hover:text-signal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-line/70">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="kda-prism-line h-full origin-left rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function VerticalProjectGrid({
  theme,
  filteredProjects,
  featured,
  secondary,
  activeDomain,
  filterPills,
  onSelectDomain,
  onOpenProject,
  onQuickPreview,
  canSwitchToGuided,
  onSwitchToGuided,
}: {
  theme: 'light' | 'dark';
  filteredProjects: Project[];
  featured: Project | undefined;
  secondary: Project[];
  activeDomain: string | null;
  filterPills: { id: string | null; label: string }[];
  onSelectDomain: (domainId: string | null) => void;
  onOpenProject: (project: Project) => void;
  onQuickPreview: (project: Project) => void;
  canSwitchToGuided: boolean;
  onSwitchToGuided: () => void;
}) {
  return (
    <section id="projects" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              <span>02</span>
              <span className="kda-diamond" aria-hidden="true" />
              <span>Selected Work</span>
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              Engineering{' '}
              <span className="text-stroke-ink">Projects</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs text-muted">
              Click any project card to inspect full specifications.
            </p>
            {canSwitchToGuided && (
              <div
                role="group"
                aria-label="Project layout mode"
                className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1"
              >
                <button
                  type="button"
                  onClick={onSwitchToGuided}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-muted transition-colors hover:text-ink"
                >
                  <MoveHorizontal className="h-3.5 w-3.5" />
                  Guided
                </button>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 font-mono text-[11px] font-semibold text-white dark:text-slate-950">
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Grid
                </span>
              </div>
            )}
          </div>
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
                  onSelectDomain(pill.id);
                }}
                className={`relative rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border-signal text-white dark:text-slate-950'
                    : 'border-line bg-surface text-muted hover:border-signal/60 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-signal"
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
                theme={theme}
                indexLabel={getProjectIndexLabel(featured)}
                onSelect={onOpenProject}
                onQuickPreview={onQuickPreview}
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
                    theme={theme}
                    indexLabel={getProjectIndexLabel(project)}
                    onSelect={onOpenProject}
                    onQuickPreview={onQuickPreview}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}

          {filteredProjects.length === 0 && (
            <div className="rounded-2xl border border-line bg-surface p-8 text-center">
              <p className="font-mono text-sm text-muted">
                No projects match this domain filter yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectDomain(null);
                }}
                className="mt-4 rounded-full border border-signal bg-signal/10 px-4 py-2 font-mono text-xs font-medium text-signal hover:bg-signal hover:text-white dark:hover:text-slate-950"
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
  theme,
  activeDomain,
  onSelectDomain,
  selectedProject,
  onSelectProject,
  onOpenLightbox,
}: ProjectGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false,
  );
  const [viewMode, setViewMode] = useState<'guided' | 'grid'>('guided');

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
    onSelectProject(project);
  };

  const handleQuickPreview = (project: Project) => {
    const galleryImages = project.galleries?.flatMap((g) => g.images) ?? [];
    if (galleryImages.length > 0) {
      onOpenLightbox(galleryImages, 0);
    } else {
      onSelectProject(project);
    }
  };

  const canUseGuided = isDesktop && !shouldReduceMotion && filteredProjects.length > 0;
  const useGuidedHorizontal = canUseGuided && viewMode === 'guided';

  return (
    <>
      {useGuidedHorizontal ? (
        <DesktopGuidedProjects
          theme={theme}
          filteredProjects={filteredProjects}
          activeDomain={activeDomain}
          filterPills={filterPills}
          onSelectDomain={onSelectDomain}
          onOpenProject={handleOpenProject}
          onQuickPreview={handleQuickPreview}
          onSwitchToGrid={() => setViewMode('grid')}
        />
      ) : (
        <VerticalProjectGrid
          theme={theme}
          filteredProjects={filteredProjects}
          featured={featured}
          secondary={secondary}
          activeDomain={activeDomain}
          filterPills={filterPills}
          onSelectDomain={onSelectDomain}
          onOpenProject={handleOpenProject}
          onQuickPreview={handleQuickPreview}
          canSwitchToGuided={canUseGuided}
          onSwitchToGuided={() => setViewMode('guided')}
        />
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => {
          onSelectProject(null);
        }}
        onOpenLightbox={onOpenLightbox}
      />
    </>
  );
}
