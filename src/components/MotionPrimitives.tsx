import { useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Check, Copy } from 'lucide-react';

/**
 * Tactile pill toggle switch with subtle mid-flight squash-and-stretch on the thumb.
 */
export function SquashToggleSwitch({
  checked,
  size = 'sm',
  label,
}: {
  checked: boolean;
  size?: 'xs' | 'sm';
  label?: string;
}) {
  const prefersReduced = useReducedMotion();
  const isXs = size === 'xs';
  const trackClasses = isXs ? 'h-5 w-9 p-0.5' : 'h-6 w-11 p-0.5';
  const thumbClasses = isXs ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <span className="inline-flex items-center gap-2">
      {label && (
        <span className="font-mono text-[11px] font-medium text-signal">{label}</span>
      )}
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 ${trackClasses} ${
          checked
            ? 'justify-end border-[#03552D] bg-signal shadow-inner'
            : 'justify-start border-[#95A79A] bg-[#CBD5CC] shadow-inner'
        }`}
      >
        <motion.span
          layout
          transition={
            prefersReduced
              ? { duration: 0.08 }
              : { type: 'spring', stiffness: 520, damping: 28, mass: 0.7 }
          }
          animate={
            prefersReduced
              ? undefined
              : {
                  scaleX: [1, 1.34, 0.94, 1],
                  scaleY: [1, 0.84, 1.04, 1],
                }
          }
          key={checked ? 'on' : 'off'}
          className={`${thumbClasses} block rounded-full bg-white shadow-sm ring-1 ${
            checked ? 'ring-black/10' : 'ring-[#0B1A13]/20'
          }`}
        />
      </span>
    </span>
  );
}

/**
 * Button-to-Progress interaction for copying email with animated progress sweep -> confirmed check.
 */
export function CopyEmailProgressButton({
  email,
  variant = 'bordered',
  className = '',
}: {
  email: string;
  variant?: 'bordered' | 'subtle';
  className?: string;
}) {
  const [phase, setPhase] = useState<'idle' | 'progress' | 'done'>('idle');
  const timersRef = useRef<number[]>([]);
  const prefersReduced = useReducedMotion();

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleCopy = async () => {
    if (phase === 'progress') return;
    clearTimers();
    setPhase('progress');

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // clipboard unavailable
    }

    const doneTimer = window.setTimeout(
      () => setPhase('done'),
      prefersReduced ? 60 : 380,
    );
    const resetTimer = window.setTimeout(
      () => setPhase('idle'),
      prefersReduced ? 1800 : 2300,
    );
    timersRef.current.push(doneTimer, resetTimer);
  };

  const baseStyles =
    variant === 'bordered'
      ? 'relative inline-flex min-h-[42px] shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-md border border-line bg-canvas px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-signal/60'
      : 'relative inline-flex min-h-[38px] shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-md border border-transparent px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line hover:bg-canvas hover:text-ink';

  return (
    <motion.button
      type="button"
      layout
      onClick={handleCopy}
      whileTap={prefersReduced ? undefined : { scaleX: 1.02, scaleY: 0.96 }}
      transition={{ type: 'spring', stiffness: 480, damping: 32 }}
      className={`${baseStyles} ${
        phase === 'done' ? 'border-signal/50 bg-signal/[0.06] text-signal' : ''
      } ${className}`}
      aria-label="Copy email address"
    >
      {/* Animated progress fill bar during the button-to-progress morph */}
      <AnimatePresence>
        {phase === 'progress' && (
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0.9 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute inset-0 bg-signal/15"
          />
        )}
      </AnimatePresence>

      {/* Bottom accent progress hairline */}
      <AnimatePresence>
        {phase === 'progress' && (
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-signal"
          />
        )}
      </AnimatePresence>

      <span className="relative z-10 inline-flex items-center gap-1.5">
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'idle' && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-1.5"
            >
              <Copy className="h-3.5 w-3.5 text-muted" />
              <span>{email}</span>
            </motion.span>
          )}

          {phase === 'progress' && (
            <motion.span
              key="progress"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-2 text-signal"
            >
              <svg
                className="h-3.5 w-3.5 -rotate-90"
                viewBox="0 0 18 18"
                aria-hidden="true"
              >
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="9"
                  cy="9"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={44}
                  initial={{ strokeDashoffset: 40 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.34, ease: 'easeOut' }}
                />
              </svg>
              <span>Copying...</span>
            </motion.span>
          )}

          {phase === 'done' && (
            <motion.span
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 520, damping: 26 }}
              className="inline-flex items-center gap-1.5 font-semibold text-signal"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Copied email</span>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}

/**
 * Velocity Tilt wrapper: responds subtly to cursor position + movement velocity,
 * damped via springs and clamped to professional angles so text stays crisp.
 */
export function VelocityTiltCard({
  children,
  className = '',
  maxTilt = 2.4,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24, mass: 0.55 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24, mass: 0.55 });

  const clamp = (val: number, limit: number) => Math.max(-limit, Math.min(limit, val));

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const now = performance.now();
    let vx = 0;
    let vy = 0;
    if (lastPointerRef.current) {
      const dt = Math.max(8, now - lastPointerRef.current.t);
      vx = (e.clientX - lastPointerRef.current.x) / dt; // px/ms
      vy = (e.clientY - lastPointerRef.current.y) / dt;
    }
    lastPointerRef.current = { x: e.clientX, y: e.clientY, t: now };

    const targetY = clamp(nx * maxTilt * 1.5 + vx * maxTilt * 0.55, maxTilt);
    const targetX = clamp(-ny * maxTilt * 1.5 - vy * maxTilt * 0.55, maxTilt);

    rotateXRaw.set(targetX);
    rotateYRaw.set(targetY);
  };

  const handlePointerLeave = () => {
    lastPointerRef.current = null;
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
