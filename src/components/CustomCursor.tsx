import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';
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
  const visibleRef = useRef(false);
  const inspectingRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);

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
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      if (inspectingRef.current) {
        inspectingRef.current = false;
        setInspecting(false);
      }
      lastTargetRef.current = null;
      return;
    }

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      // Skip DOM closest() traversal unless pointer moved onto a different element
      if (e.target !== lastTargetRef.current) {
        lastTargetRef.current = e.target;
        const target = e.target as HTMLElement | null;
        const isOverInspectable = Boolean(target?.closest('[data-cursor="inspect"]'));
        const isOverLink = Boolean(target?.closest('a[href]'));
        const nextInspect = isOverInspectable && !isOverLink;
        if (nextInspect !== inspectingRef.current) {
          inspectingRef.current = nextInspect;
          setInspecting(nextInspect);
        }
      }
    };

    const handleLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      if (inspectingRef.current) {
        inspectingRef.current = false;
        setInspecting(false);
      }
      lastTargetRef.current = null;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer, shouldReduceMotion, disabled, mouseX, mouseY]);

  if (!isFinePointer || shouldReduceMotion || disabled || !visible || !inspecting) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: mouseX,
        y: mouseY,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <div className="inline-flex items-center gap-1 rounded-full border border-signal/80 bg-signal px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-950 shadow-md">
        <span>Inspect</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </div>
    </motion.div>
  );
}
