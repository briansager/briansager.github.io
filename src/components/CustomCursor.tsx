import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface CustomCursorProps {
  disabled?: boolean;
}

export function CustomCursor({ disabled = false }: CustomCursorProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [inspecting, setInspecting] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isFinePointer || shouldReduceMotion || disabled) {
      setVisible(false);
      setInspecting(false);
      return;
    }

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isOverInspectable = Boolean(target?.closest('[data-cursor="inspect"]'));
      const isOverLink = Boolean(target?.closest('a[href]'));
      setInspecting(isOverInspectable && !isOverLink);
    };

    const handleLeave = () => {
      setVisible(false);
      setInspecting(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer, shouldReduceMotion, disabled, mouseX, mouseY]);

  if (!isFinePointer || shouldReduceMotion || disabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          opacity: visible ? 1 : 0,
          scale: visible ? 1 : 0.6,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        {inspecting ? (
          <motion.div
            key="inspect-pill"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="inline-flex items-center gap-1 rounded-full border border-signal/80 bg-signal/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-950 shadow-[0_8px_24px_-6px_var(--accent-primary)] backdrop-blur-md"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.div>
        ) : (
          <motion.div
            key="default-dot"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.85 }}
            transition={{ duration: 0.15 }}
            className="h-2 w-2 rounded-full bg-signal shadow-[0_0_10px_var(--accent-primary)]"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
