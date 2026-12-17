import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface PortfolioIntroLoaderProps {
  onComplete?: () => void;
}

export function PortfolioIntroLoader({ onComplete }: PortfolioIntroLoaderProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      const t = window.setTimeout(dismiss, 320);
      return () => window.clearTimeout(t);
    }

    const totalMs = 1350;
    const start = performance.now();
    let rafId = 0;
    let exitTimer: number | null = null;
    let fontsReady = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const tick = (now: number) => {
      if (dismissedRef.current) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / totalMs);
      // Smooth ease-out progression for an intentional, crisp feel
      const eased = 1 - Math.pow(1 - t, 3);
      const nextPct = Math.round(eased * 100);
      setProgress(nextPct);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (fontsReady || elapsed >= totalMs + 250) {
        exitTimer = window.setTimeout(dismiss, 140);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Hard safety cap so slow networks never stall a recruiter
    const hardCap = window.setTimeout(dismiss, 1850);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimer !== null) window.clearTimeout(exitTimer);
      window.clearTimeout(hardCap);
    };
  }, [shouldReduceMotion, dismiss]);

  const paddedProgress = String(progress).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Brian James S. Sager portfolio"
          initial={{ opacity: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#07090F] px-6 py-7 text-[#F4F7FC] will-change-transform sm:px-10 sm:py-9"
        >
          {/* Top Emerald-to-Gold Registration Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400"
          />

          {/* Top Bar: Minimal Monogram + Skip Button */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
            <div className="inline-flex items-center gap-2.5 font-sans text-xs font-extrabold uppercase tracking-[0.16em] text-slate-200">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-500/35 bg-[#0E1320] text-emerald-400">
                <Terminal className="h-4 w-4" />
              </span>
              <span>{portfolioData.profile.shortName}</span>
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0E1320] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300 transition-colors hover:border-emerald-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Skip</span>
              <ArrowRight className="h-3.5 w-3.5 text-emerald-400" />
            </button>
          </div>

          {/* Center Editorial Identity Reveal */}
          <div className="relative z-10 mx-auto my-auto w-full max-w-4xl text-center">
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-400 sm:text-xs"
            >
              {portfolioData.profile.eyebrow}
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-sans text-3xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-5xl md:text-6xl"
            >
              {portfolioData.profile.name}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 font-mono text-xs tracking-wide text-slate-400 sm:text-sm"
            >
              Embedded Systems · Edge AI · IoT · Software Engineering
            </motion.p>
          </div>

          {/* Bottom Progress Counter & Thin Hairline Bar */}
          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <div className="flex items-end justify-between gap-4 font-mono">
              <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Preparing Portfolio
              </span>
              <span className="text-2xl font-extrabold tabular-nums tracking-tight text-white sm:text-3xl">
                {paddedProgress}
                <span className="ml-0.5 text-sm font-semibold text-emerald-400">%</span>
              </span>
            </div>

            <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 will-change-transform"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
