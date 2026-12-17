import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';
import { getProjectTheme } from '../data/projectThemes';
import type { Theme } from '../hooks/useTheme';
import { ProjectEmblem } from './ProjectEmblem';

interface OrbitalProjectShowcaseProps {
  theme: Theme;
  onOpenProject: (project: Project) => void;
}

const TWO_PI = Math.PI * 2;

function normalizeAngle(rad: number): number {
  let a = rad % TWO_PI;
  if (a > Math.PI) a -= TWO_PI;
  if (a < -Math.PI) a += TWO_PI;
  return a;
}

function shortestDelta(from: number, to: number): number {
  return normalizeAngle(to - from);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function OrbitalProjectShowcase({ theme, onOpenProject }: OrbitalProjectShowcaseProps) {
  const { projects } = portfolioData;
  const shouldReduceMotion = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isInViewRef = useRef(true);

  const count = projects.length;
  const stepAngle = count > 0 ? TWO_PI / count : TWO_PI;

  const [activeIdx, setActiveIdx] = useState(0);
  const [stageWidth, setStageWidth] = useState(960);
  const [isAutoOrbit, setIsAutoOrbit] = useState(!shouldReduceMotion);
  const [isHovered, setIsHovered] = useState(false);

  const angleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const isAutoOrbitRef = useRef(isAutoOrbit);
  const isHoveredRef = useRef(false);
  const activeIdxRef = useRef(0);
  const omegaRef = useRef(0.2);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    moved: boolean;
    lockedAxis: 'none' | 'x' | 'y';
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    moved: false,
    lockedAxis: 'none',
  });

  useEffect(() => {
    isAutoOrbitRef.current = isAutoOrbit;
  }, [isAutoOrbit]);

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsAutoOrbit(false);
    }
  }, [shouldReduceMotion]);

  // Measure available stage width to dynamically tailor Phone vs Tablet vs Desktop PC geometry
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setStageWidth(w);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isPhone = stageWidth < 560;
  const isTablet = stageWidth >= 560 && stageWidth < 920;

  const stageHeight = isPhone ? 344 : isTablet ? 408 : 464;
  const cardWidth = isPhone ? 172 : isTablet ? 192 : 218;
  const cardHeight = isPhone ? 248 : isTablet ? 278 : 314;
  const radiusX = isPhone
    ? Math.min(140, stageWidth * 0.36)
    : isTablet
      ? Math.min(256, stageWidth * 0.36)
      : Math.min(378, stageWidth * 0.35);
  const radiusZ = isPhone ? 155 : isTablet ? 220 : 280;
  const radiusY = isPhone ? 18 : isTablet ? 32 : 44;
  const rollY = isPhone ? -6 : isTablet ? -14 : -20;

  const geomRef = useRef({
    radiusX,
    radiusZ,
    radiusY,
    rollY,
    isPhone,
  });
  geomRef.current = { radiusX, radiusZ, radiusY, rollY, isPhone };

  const selectIndex = useCallback(
    (nextIdx: number, pauseOrbit = true) => {
      const normalized = ((nextIdx % count) + count) % count;
      if (pauseOrbit) setIsAutoOrbit(false);
      activeIdxRef.current = normalized;
      setActiveIdx(normalized);
      const desired = -normalized * stepAngle;
      const delta = shortestDelta(angleRef.current, desired);
      targetAngleRef.current = angleRef.current + delta;
    },
    [count, stepAngle],
  );

  // Pause the orbital rAF loop completely when off-screen or tab is hidden (huge ThinkPad battery/GPU win)
  useEffect(() => {
    if (count === 0) return;

    let rafId = 0;
    let lastTime = performance.now();

    const applyCardTransforms = (baseAngle: number, elapsedSec: number) => {
      const g = geomRef.current;

      for (let i = 0; i < count; i++) {
        const node = cardRefs.current[i];
        if (!node) continue;

        const theta = baseAngle + i * stepAngle;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const depth = (cosT + 1) * 0.5;

        const x = sinT * g.radiusX;
        const z = cosT * g.radiusZ;
        const floatY = shouldReduceMotion ? 0 : Math.sin(elapsedSec * 1.45 + i * 0.85) * 3;
        const y = cosT * g.radiusY + sinT * g.rollY + floatY;

        const scale = lerp(g.isPhone ? 0.56 : 0.62, 1.0, Math.pow(depth, 0.88));
        const rotateY = -sinT * (g.isPhone ? 24 : 30);
        const rotateZ = sinT * (g.isPhone ? -2 : -3.8);
        const opacity = lerp(g.isPhone ? 0.2 : 0.3, 1.0, Math.pow(depth, 0.88));
        const zIndex = Math.round(depth * 100);

        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(
          1,
        )}px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(
          3,
        )})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = String(zIndex);
      }
    };

    // Apply initial positions immediately so cards never flash unpositioned
    applyCardTransforms(angleRef.current, performance.now() / 1000);

    const startLoop = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isInViewRef.current || document.hidden) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!dragRef.current.active) {
        if (isAutoOrbitRef.current && !shouldReduceMotion) {
          const desiredOmega = isHoveredRef.current ? 0.05 : 0.21;
          omegaRef.current = lerp(omegaRef.current, desiredOmega, Math.min(1, dt * 6));
          angleRef.current -= omegaRef.current * dt;
          targetAngleRef.current = angleRef.current;

          if (!isHoveredRef.current) {
            const rawIdx = Math.round(-angleRef.current / stepAngle);
            const normalizedIdx = ((rawIdx % count) + count) % count;
            if (normalizedIdx !== activeIdxRef.current) {
              activeIdxRef.current = normalizedIdx;
              setActiveIdx(normalizedIdx);
            }
          }
        } else {
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) > 0.0005) {
            angleRef.current += diff * Math.min(1, dt * 9.5);
          } else {
            angleRef.current = targetAngleRef.current;
          }
        }
      }

      applyCardTransforms(angleRef.current, now / 1000);
      rafId = requestAnimationFrame(tick);
    };

    const sectionEl = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isInViewRef.current = Boolean(entry?.isIntersecting);
          if (isInViewRef.current && !document.hidden) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { rootMargin: '120px 0px' },
      );
      observer.observe(sectionEl);
    }

    const onVisibilityChange = () => {
      if (!document.hidden && isInViewRef.current) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [count, stepAngle, shouldReduceMotion]);

  const snapToNearest = useCallback(() => {
    const rawIdx = Math.round(-angleRef.current / stepAngle);
    const normalizedIdx = ((rawIdx % count) + count) % count;
    selectIndex(normalizedIdx, true);
  }, [count, stepAngle, selectIndex]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      moved: false,
      lockedAxis: 'none',
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const totalDx = e.clientX - drag.startX;
    const totalDy = e.clientY - drag.startY;

    if (drag.lockedAxis === 'none') {
      if (Math.abs(totalDx) > 8 && Math.abs(totalDx) > Math.abs(totalDy)) {
        drag.lockedAxis = 'x';
        drag.moved = true;
        setIsAutoOrbit(false);
        try {
          stageRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      } else if (Math.abs(totalDy) > 10 && Math.abs(totalDy) > Math.abs(totalDx)) {
        drag.lockedAxis = 'y';
        drag.active = false;
        return;
      } else {
        return;
      }
    }

    if (drag.lockedAxis === 'x') {
      const dx = e.clientX - drag.lastX;
      drag.lastX = e.clientX;
      const sensitivity = isPhone ? 0.0085 : 0.0046;
      angleRef.current += dx * sensitivity;
      targetAngleRef.current = angleRef.current;
    }
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const wasDragged = drag.moved;
    drag.active = false;
    drag.lockedAxis = 'none';

    if (wasDragged) {
      try {
        stageRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      snapToNearest();
    }
  };

  const handleCardClick = (project: Project, idx: number) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }

    if (idx === activeIdx) {
      onOpenProject(project);
    } else {
      selectIndex(idx, true);
    }
  };

  const activeProject = projects[activeIdx] ?? projects[0];
  const activeVisual = getProjectTheme(activeProject);
  const activeAccent = theme === 'dark' ? activeVisual.accentDark : activeVisual.accentLight;
  const accentFg = theme === 'dark' ? 'text-slate-950' : 'text-white';
  const paddedCurrent = String(activeIdx + 1).padStart(2, '0');
  const paddedTotal = String(count).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive 3D project emblem orbit"
      className="relative overflow-hidden border-b border-line bg-canvas/80 py-14 sm:py-20"
    >
      {/* Zero-Blur Radial Ambient Spotlight Behind Orbital Center */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(ellipse 55% 48% at 50% 50%, ${activeAccent}22 0%, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 -z-0 transition-opacity duration-500"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              <span>00</span>
              <span className="kda-diamond" aria-hidden="true" />
              <span>Interactive Journal Vault</span>
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              Project{' '}
              <span className="text-stroke-ink">Orbit</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-muted">
              {isPhone
                ? 'Swipe horizontally or tap any journal cover.'
                : 'Hover to slow orbit · Drag ring or click front issue to inspect.'}
            </span>
            <button
              type="button"
              onClick={() => setIsAutoOrbit((prev) => !prev)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition-colors hover:border-signal/60 hover:text-signal"
            >
              {isAutoOrbit ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-signal" />
                  <span>Orbiting</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-signal" />
                  <span>Resume</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dedicated 3D Orbital Stage (Full Width, Dedicated PC vs Phone Geometry) */}
        <div className="relative mt-6 select-none sm:mt-8">
          {/* Monumental Background Outlined Watermark (THE BADDEST Editorial Backdrop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="whitespace-nowrap font-sans text-[5.5rem] font-extrabold uppercase tracking-tighter text-ink/[0.035] dark:text-ink/[0.045] sm:text-[9rem] lg:text-[12rem]">
              {activeVisual.shortTitle}
            </span>
          </div>

          {/* Tilted Orbital Halo Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: `${Math.round(radiusX * 2.18)}px`,
              height: `${Math.round(radiusY * 3.8 + 78)}px`,
            }}
          >
            <div
              className="h-full w-full rounded-[50%] border border-dashed opacity-35 transition-colors duration-500"
              style={{
                borderColor: activeAccent,
                transform: `rotate(${isPhone ? -2.5 : -4.5}deg)`,
              }}
            />
          </div>

          {/* 3D Perspective Orbital Viewport */}
          <div
            ref={stageRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{
              height: `${stageHeight}px`,
              perspective: isPhone ? '900px' : '1250px',
            }}
            className="relative w-full touch-pan-y cursor-grab overflow-visible active:cursor-grabbing"
          >
            <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
              {projects.map((project, idx) => {
                const visual = getProjectTheme(project);
                const isFront = idx === activeIdx;
                const plateAccent = visual.accentDark;
                const paddedIdx = String(idx + 1).padStart(2, '0');
                const shortDomain = project.category.split('&')[0].trim().toUpperCase();
                const coverIdx = visual.orbitalImageIndex ?? 0;
                const coverImage =
                  visual.orbitalPlateSrc ??
                  project.galleries?.[0]?.images?.[coverIdx]?.src ??
                  project.galleries?.[0]?.images?.[0]?.src;
                const coverPosition = visual.orbitalObjectPosition ?? 'center';
                const coverZoom = visual.orbitalZoom ?? 1;

                return (
                  <button
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleCardClick(project, idx)}
                    data-cursor={isFront ? 'inspect' : undefined}
                    aria-label={
                      isFront
                        ? `Inspect ${project.title} case study`
                        : `Rotate to ${project.code}: ${visual.shortTitle}`
                    }
                    style={{
                      width: `${cardWidth}px`,
                      height: `${cardHeight}px`,
                      marginLeft: `${-cardWidth / 2}px`,
                      marginTop: `${-cardHeight / 2}px`,
                      borderColor: isFront ? plateAccent : 'rgba(148, 163, 184, 0.28)',
                      boxShadow: isFront
                        ? `0 22px 40px -14px rgba(5, 8, 16, 0.72), 0 0 0 1px ${plateAccent}90`
                        : '0 14px 24px -14px rgba(5, 8, 16, 0.45)',
                      willChange: 'transform, opacity',
                    }}
                    className={`group absolute left-1/2 top-1/2 overflow-hidden rounded-xl border bg-[#060911] text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                      isFront ? 'border-2' : ''
                    }`}
                  >
                    {/* Base Obsidian Backdrop */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(155deg, #101729 0%, #060911 58%, #04060B 100%)`,
                      }}
                    />

                    {/* Full-Bleed Journal Cover Photography with Tuned Atmospheric Opacity */}
                    {coverImage && (
                      <img
                        src={coverImage}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        style={{
                          objectPosition: coverPosition,
                          transformOrigin: coverPosition,
                          transform: `scale(${(isFront ? coverZoom * 1.03 : coverZoom).toFixed(3)})`,
                        }}
                        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ${
                          isFront ? 'opacity-65 group-hover:opacity-75' : 'opacity-42'
                        }`}
                      />
                    )}

                    {/* K/DA Editorial Color Glaze + Top/Bottom Contrast Scrims */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(170deg, rgba(5,7,14,0.84) 0%, ${plateAccent}24 34%, rgba(5,7,14,0.34) 52%, rgba(4,6,11,0.92) 82%, #04060B 100%)`,
                      }}
                    />

                    {/* Subtle Micro-Grid Texture */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-15"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(226,232,240,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.18) 1px, transparent 1px)',
                        backgroundSize: '22px 22px',
                      }}
                    />

                    {/* Signature THE BADDEST Diagonal Chrome & Accent Blade Slash */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(132deg, transparent 46.8%, ${plateAccent}40 48.8%, rgba(255,255,255,0.24) 49.8%, transparent 51.6%)`,
                      }}
                    />

                    {/* Top Iridescent K/DA Registration Edge on Front Issue */}
                    {isFront && (
                      <span
                        aria-hidden="true"
                        className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px]"
                      />
                    )}

                    {/* Editorial Journal Cover Content Stack */}
                    <div className="relative z-10 flex h-full flex-col justify-between p-3.5">
                      {/* Top Magazine Masthead Line */}
                      <div className="flex items-center justify-between border-b border-white/20 pb-2 font-mono text-[9px] font-bold tracking-[0.18em]">
                        <span style={{ color: plateAccent }}>
                          VOL.{paddedIdx} · {project.code}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-200/90">
                          <span
                            className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px]"
                            style={{ backgroundColor: plateAccent }}
                          />
                          {project.period ?? `${paddedIdx}/${paddedTotal}`}
                        </span>
                      </div>

                      {/* Upper-Left Crisp Emblem Seal */}
                      <div className="flex flex-1 items-start justify-between pt-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#05070E]/88 p-1.5">
                          <ProjectEmblem
                            projectId={project.id}
                            accent={plateAccent}
                            className="h-full w-full"
                          />
                        </div>
                        <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-white/70">
                          ISSUE {paddedIdx}
                        </span>
                      </div>

                      {/* Bottom Editorial Journal Cover Typography Plate */}
                      <div className="border-t border-white/20 pt-2.5">
                        <div className="flex items-center justify-between gap-1 font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                          <span className="truncate">{shortDomain}</span>
                          <span style={{ color: plateAccent }}>FEATURE</span>
                        </div>

                        <p className="mt-1 line-clamp-2 font-sans text-base font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-lg">
                          {visual.shortTitle}
                        </p>

                        <p className="mt-1 line-clamp-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-slate-300/90">
                          {visual.punchySubtitle}
                        </p>

                        <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/15 pt-1.5">
                          <span
                            className="truncate font-mono text-[10px] font-bold uppercase tracking-wider"
                            style={{ color: plateAccent }}
                          >
                            {visual.headlineMetric.value}
                          </span>
                          <span className="truncate font-mono text-[8px] uppercase tracking-wider text-slate-300">
                            {visual.headlineMetric.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grounded Active Journal Issue Telemetry & Navigation Bar */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-line bg-surface px-4 py-3.5 shadow-sm sm:px-5">
          <div
            aria-hidden="true"
            className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
          />

          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Active Project Identity */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex min-w-0 items-center gap-3.5"
              >
                <div className="relative flex h-12 w-16 flex-none items-center justify-center overflow-hidden rounded-lg border border-line bg-[#070A12]">
                  {activeVisual.orbitalPlateSrc || activeProject.galleries?.[0]?.images?.[0]?.src ? (
                    <img
                      src={
                        activeVisual.orbitalPlateSrc ??
                        activeProject.galleries?.[0]?.images?.[activeVisual.orbitalImageIndex ?? 0]
                          ?.src ??
                        activeProject.galleries?.[0]?.images?.[0]?.src
                      }
                      alt={`${activeVisual.shortTitle} cover`}
                      style={{
                        objectPosition: activeVisual.orbitalObjectPosition ?? 'center',
                      }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectEmblem
                      projectId={activeProject.id}
                      accent={activeVisual.accentDark}
                      className="h-8 w-8"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="font-bold tabular-nums" style={{ color: activeAccent }}>
                      {paddedCurrent} / {paddedTotal}
                    </span>
                    <span className="text-line">·</span>
                    <span className="font-bold uppercase tracking-wider text-ink">
                      {activeProject.code}
                    </span>
                    <span className="hidden text-line sm:inline">·</span>
                    <span className="hidden truncate uppercase tracking-wider text-muted sm:inline">
                      {activeVisual.punchySubtitle}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-sans text-base font-extrabold uppercase tracking-tight text-ink sm:text-lg">
                    {activeProject.title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Step Controls & Primary Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIdx - 1, true)}
                  aria-label="Previous project emblem"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(activeIdx + 1, true)}
                  aria-label="Next project emblem"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-canvas px-3.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" style={{ color: activeAccent }} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 ${accentFg}`}
                  style={{ backgroundColor: activeAccent }}
                >
                  Inspect Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
