import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export interface LinkPreviewMeta {
  title: string;
  domain: string;
  description: string;
  badge: string;
  accentColor: string;
  imageSrc?: string;
  /** Safe live scaled iframe preview only for first-party static GitHub Pages sites */
  liveIframeUrl?: string;
  brandKind?: 'linkedin' | 'github' | 'resume' | 'credly' | 'personal' | 'project';
}

const CARD_WIDTH = 312;
const HOVER_DELAY_MS = 1000;
const CLOSE_GRACE_MS = 180;

function getPreviewMeta(href: string): LinkPreviewMeta {
  const { profile } = portfolioData;
  const normalized = href.trim();

  if (normalized.includes('personal-portfolio')) {
    return {
      title: 'Personal & Creative Portfolio',
      domain: 'briansager.github.io/personal-portfolio',
      description:
        'Preserved interactive archive featuring dark-mode visuals, project orbit, and creative experiments.',
      badge: 'First-Party Archive',
      accentColor: '#046A38',
      liveIframeUrl: 'https://briansager.github.io/personal-portfolio/',
      brandKind: 'personal',
    };
  }

  if (normalized.includes('linkedin.com')) {
    return {
      title: `${profile.name} on LinkedIn`,
      domain: 'linkedin.com/in/brianjamessager',
      description:
        'Verified professional profile with FlyRank AI, Oikos Technologies, FEU Tech education, and endorsements.',
      badge: 'Verified Profile',
      accentColor: '#0A66C2',
      imageSrc: profile.portraitSrc,
      brandKind: 'linkedin',
    };
  }

  if (normalized.includes('github.com/briansager/SynAck')) {
    return {
      title: 'briansager/SynAck Repository',
      domain: 'github.com/briansager/SynAck',
      description:
        'Source code for the 39-protocol packet simulator, Wireshark display filter parser, and outage modes.',
      badge: 'Public GitHub Repo',
      accentColor: '#0369A1',
      imageSrc: '/assets/images/synack-2.png',
      brandKind: 'project',
    };
  }

  if (normalized.includes('syn-ack.vercel.app')) {
    return {
      title: 'SynAck Live Simulator',
      domain: 'syn-ack.vercel.app',
      description:
        'Interactive browser network simulator with live latency, jitter, packet-loss, and Packet X-Ray.',
      badge: 'Live Web App',
      accentColor: '#0369A1',
      imageSrc: '/assets/images/synack-1.png',
      brandKind: 'project',
    };
  }

  if (normalized.includes('github.com/briansager/InkBlade')) {
    return {
      title: 'briansager/InkBlade Repository',
      domain: 'github.com/briansager/InkBlade',
      description:
        'Client-side Three.js & GLSL 3D action RPG source code with procedural rigs and combat AI.',
      badge: 'Public GitHub Repo',
      accentColor: '#925E06',
      imageSrc: '/assets/images/inkblade-2.png',
      brandKind: 'project',
    };
  }

  if (normalized.includes('briansager.github.io/InkBlade')) {
    return {
      title: 'InkBlade Live Playable Build',
      domain: 'briansager.github.io/InkBlade',
      description:
        'Playable 3D Murim open-world action RPG running directly in the browser with zero installs.',
      badge: 'Live Web App',
      accentColor: '#925E06',
      imageSrc: '/assets/images/inkblade-1.png',
      brandKind: 'project',
    };
  }

  if (normalized.includes('github.com/briansager')) {
    return {
      title: 'Brian James S. Sager on GitHub',
      domain: 'github.com/briansager',
      description:
        'Public repositories, commit history, backend projects, and engineering coursework.',
      badge: 'Verified GitHub',
      accentColor: '#0B1A13',
      imageSrc: profile.portraitSrc,
      brandKind: 'github',
    };
  }

  if (normalized.includes('drive.google.com')) {
    return {
      title: 'Resume (PDF) on Google Drive',
      domain: 'drive.google.com',
      description:
        'View or download Brian James S. Sager’s latest engineering resume in PDF format.',
      badge: 'PDF Document',
      accentColor: '#046A38',
      brandKind: 'resume',
    };
  }

  if (normalized.includes('credly.com')) {
    return {
      title: 'Verified Credly Badges',
      domain: 'credly.com/users/brian-james-sager',
      description:
        'Independently verified Cisco, AWS Academy, IBM, and Certiport digital badges.',
      badge: 'Verified Credentials',
      accentColor: '#046A38',
      brandKind: 'credly',
    };
  }

  let parsedDomain = normalized;
  try {
    parsedDomain = new URL(normalized).hostname;
  } catch {
    // keep raw string
  }

  return {
    title: parsedDomain,
    domain: parsedDomain,
    description: 'External HTTPS destination opening safely in a new browser tab.',
    badge: 'External Link',
    accentColor: '#046A38',
    brandKind: 'project',
  };
}

function PreviewVisual({ meta }: { meta: LinkPreviewMeta }) {
  const [iframeReady, setIframeReady] = useState(false);

  if (meta.liveIframeUrl) {
    return (
      <div className="relative h-36 w-full overflow-hidden border-b border-line bg-[#0B111A]">
        {!iframeReady && (
          <div className="skeleton-shimmer absolute inset-0 flex flex-col justify-between bg-[#0F1722] p-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-2/3 rounded bg-white/15" />
              <div className="h-2 w-1/2 rounded bg-white/10" />
            </div>
          </div>
        )}
        <iframe
          src={meta.liveIframeUrl}
          title={meta.title}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          tabIndex={-1}
          onLoad={() => setIframeReady(true)}
          className={`pointer-events-none h-[576px] w-[1248px] origin-top-left scale-[0.25] border-0 transition-opacity duration-300 ${
            iframeReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  if (meta.brandKind === 'project' && meta.imageSrc) {
    return (
      <div className="relative h-36 w-full overflow-hidden border-b border-line bg-canvas">
        <img
          src={meta.imageSrc}
          alt={`${meta.title} preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  if (meta.brandKind === 'linkedin' || meta.brandKind === 'github') {
    const isLinkedIn = meta.brandKind === 'linkedin';
    return (
      <div
        className={`relative border-b border-line px-3.5 py-3 ${
          isLinkedIn ? 'bg-[#F0F7FF]' : 'bg-[#F4F6F5]'
        }`}
      >
        <div
          aria-hidden="true"
          className="mb-2.5 h-1.5 w-16 rounded-full"
          style={{ backgroundColor: meta.accentColor }}
        />
        <div className="flex items-center gap-3">
          {meta.imageSrc && (
            <img
              src={meta.imageSrc}
              alt="Brian James S. Sager"
              loading="lazy"
              decoding="async"
              className="h-11 w-11 flex-none rounded-md border border-line bg-white object-cover object-top"
            />
          )}
          <div className="min-w-0">
            <p className="truncate font-sans text-xs font-bold text-ink">
              Brian James S. Sager
            </p>
            <p className="truncate font-mono text-[10px] text-muted">
              {isLinkedIn
                ? 'Backend AI Intern · Junior IT Associate'
                : 'github.com/briansager · Public repos'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (meta.brandKind === 'resume') {
    return (
      <div className="border-b border-line bg-canvas px-4 py-3">
        <div className="rounded border border-line bg-surface p-2.5 shadow-sm">
          <div className="flex items-center justify-between border-b border-line pb-1.5">
            <span className="font-sans text-[11px] font-bold text-ink">
              Brian James S. Sager
            </span>
            <span className="rounded bg-signal/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-signal">
              PDF
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-line" />
            <div className="h-1.5 w-3/5 rounded-full bg-line" />
            <div className="h-1.5 w-2/3 rounded-full bg-signal/25" />
          </div>
        </div>
      </div>
    );
  }

  // Credly / generic verified card header
  return (
    <div className="border-b border-line bg-[#F4F8F5] px-3.5 py-3">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-2 w-2 rounded-full bg-signal" />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-signal">
          Independently Verified Badges
        </span>
      </div>
      <p className="mt-1.5 font-mono text-[11px] text-muted">
        Cisco CCST · AWS Academy · IBM · Certiport
      </p>
    </div>
  );
}

interface LinkPreviewProps {
  href: string;
  children: ReactElement<{
    onMouseEnter?: (e: ReactMouseEvent<HTMLElement>) => void;
    onMouseLeave?: (e: ReactMouseEvent<HTMLElement>) => void;
    onClick?: (e: ReactMouseEvent<HTMLElement>) => void;
  }>;
  metaOverride?: Partial<LinkPreviewMeta>;
}

/**
 * Wraps any external link so hovering for ~1 second displays a safe,
 * origin-aware destination preview card without blocking clicks or touch navigation.
 */
export function LinkPreview({ href, children, metaOverride }: LinkPreviewProps) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    placement: 'top' | 'bottom';
    originX: number;
  } | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const anchorElRef = useRef<HTMLElement | null>(null);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Dismiss on scroll or Escape so floating preview never detaches from its link
  useEffect(() => {
    if (!open) return;
    const handleDismiss = () => setOpen(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('scroll', handleDismiss, { passive: true });
    window.addEventListener('resize', handleDismiss, { passive: true });
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('scroll', handleDismiss);
      window.removeEventListener('resize', handleDismiss);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const computeCoords = useCallback((el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const estimatedHeight = 250;
    const spaceBelow = window.innerHeight - rect.bottom;
    const placement: 'top' | 'bottom' =
      spaceBelow < estimatedHeight && rect.top > estimatedHeight ? 'top' : 'bottom';

    const rawLeft = rect.left + rect.width / 2 - CARD_WIDTH / 2;
    const clampedLeft = Math.max(
      12,
      Math.min(window.innerWidth - CARD_WIDTH - 12, rawLeft),
    );
    const originX = Math.max(
      16,
      Math.min(CARD_WIDTH - 16, rect.left + rect.width / 2 - clampedLeft),
    );

    setCoords({
      top: placement === 'bottom' ? rect.bottom + 10 : rect.top - 10,
      left: clampedLeft,
      placement,
      originX,
    });
  }, []);

  const scheduleOpen = (e: ReactMouseEvent<HTMLElement>) => {
    // Skip hover popovers on coarse touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    clearTimers();
    anchorElRef.current = e.currentTarget;
    openTimerRef.current = window.setTimeout(() => {
      if (anchorElRef.current) {
        computeCoords(anchorElRef.current);
        setOpen(true);
      }
    }, HOVER_DELAY_MS);
  };

  const scheduleClose = () => {
    clearTimers();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, CLOSE_GRACE_MS);
  };

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  if (!isValidElement(children)) {
    return children;
  }

  const baseMeta = getPreviewMeta(href);
  const meta: LinkPreviewMeta = { ...baseMeta, ...metaOverride };

  const wrappedChild = cloneElement(children, {
    onMouseEnter: (e: ReactMouseEvent<HTMLElement>) => {
      children.props.onMouseEnter?.(e);
      scheduleOpen(e);
    },
    onMouseLeave: (e: ReactMouseEvent<HTMLElement>) => {
      children.props.onMouseLeave?.(e);
      scheduleClose();
    },
    onClick: (e: ReactMouseEvent<HTMLElement>) => {
      clearTimers();
      setOpen(false);
      children.props.onClick?.(e);
    },
  });

  const portal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && coords && (
              <div
                data-link-preview-portal="true"
                style={{
                  position: 'fixed',
                  top: coords.top,
                  left: coords.left,
                  width: CARD_WIDTH,
                  transform: coords.placement === 'top' ? 'translateY(-100%)' : undefined,
                  zIndex: 80,
                }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <motion.div
                  role="tooltip"
                  style={{
                    transformOrigin: `${coords.originX}px ${
                      coords.placement === 'bottom' ? '0%' : '100%'
                    }`,
                  }}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.93,
                          y: coords.placement === 'bottom' ? -6 : 6,
                        }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.95,
                          y: coords.placement === 'bottom' ? -4 : 4,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.75 }}
                  className="overflow-hidden rounded-lg border border-line bg-surface shadow-xl shadow-ink/10"
                >
                  {/* Safe HTTPS Verification Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-line bg-canvas px-3 py-1.5">
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[10px] font-medium text-signal">
                      <Lock className="h-3 w-3 flex-none" />
                      <span className="truncate">{meta.domain}</span>
                    </span>
                    <span className="shrink-0 rounded bg-signal/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-signal">
                      {meta.badge}
                    </span>
                  </div>

                  {/* Site Visual Preview */}
                  <PreviewVisual meta={meta} />

                  {/* Preview Title, Summary & Safe Destination Footer */}
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-sans text-xs font-bold leading-snug text-ink">
                        {meta.title}
                      </p>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] font-semibold text-signal underline-offset-2 hover:underline"
                      >
                        Open
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      {meta.description}
                    </p>
                    <p className="mt-2 truncate border-t border-line pt-1.5 font-mono text-[10px] text-muted">
                      {href}
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <>
      {wrappedChild}
      {portal}
    </>
  );
}
