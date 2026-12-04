import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onPlayTick?: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
  onPlayTick,
}: ImageLightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;
  const activeImage = isOpen ? images[currentIndex] : null;
  const hasMultiple = images.length > 1;

  // Reset zoom whenever image changes or lightbox closes
  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex, isOpen]);

  useScrollLock(isOpen);

  // Capture-phase keyboard handler so Lightbox shortcuts never leak to underlying modals
  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key;
      const lower = key.toLowerCase();

      if (key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setIsZoomed(false);
        onPlayTick?.();
        onClose();
      } else if ((key === 'ArrowLeft' || lower === 'a') && hasMultiple) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setIsZoomed(false);
        onPlayTick?.();
        onNavigate((currentIndex - 1 + images.length) % images.length);
      } else if ((key === 'ArrowRight' || lower === 'd') && hasMultiple) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setIsZoomed(false);
        onPlayTick?.();
        onNavigate((currentIndex + 1) % images.length);
      } else if (key === 'Home' && hasMultiple) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setIsZoomed(false);
        onPlayTick?.();
        onNavigate(0);
      } else if (key === 'End' && hasMultiple) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setIsZoomed(false);
        onPlayTick?.();
        onNavigate(images.length - 1);
      } else if (lower === 'z' || key === '+' || key === '=' || key === ' ') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onPlayTick?.();
        setIsZoomed((prev) => !prev);
      } else if (key === '-' || key === '0') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onPlayTick?.();
        setIsZoomed(false);
      } else if (lower === 'f' || key === 'Enter') {
        // Prevent modal underneath from reacting to F/Enter while lightbox is open
        e.stopImmediatePropagation();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, currentIndex, hasMultiple, images.length, onClose, onNavigate, onPlayTick]);

  const handlePrev = () => {
    if (currentIndex === null || !hasMultiple) return;
    setIsZoomed(false);
    onPlayTick?.();
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (currentIndex === null || !hasMultiple) return;
    setIsZoomed(false);
    onPlayTick?.();
    onNavigate((currentIndex + 1) % images.length);
  };

  const handleToggleZoom = () => {
    onPlayTick?.();
    setIsZoomed((prev) => !prev);
  };

  const handleClose = () => {
    setIsZoomed(false);
    onPlayTick?.();
    onClose();
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (isZoomed || !hasMultiple || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (isZoomed || !hasMultiple || !touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeImage && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex flex-col bg-slate-950/92 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption ?? activeImage.alt ?? 'Image lightbox'}
        >
          {/* Top Control Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 border-b border-slate-800/80 bg-slate-950/75 px-4 py-3 sm:px-6"
          >
            <div className="flex min-w-0 items-center gap-3 font-mono text-xs text-slate-300">
              {hasMultiple && (
                <span className="flex-none rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-sky-400">
                  {currentIndex + 1} / {images.length}
                </span>
              )}
              <span className="truncate">{activeImage.caption ?? activeImage.alt}</span>
            </div>

            <div className="flex flex-none items-center gap-2">
              <button
                type="button"
                onClick={handleToggleZoom}
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/70 hover:text-sky-300 sm:h-9 sm:min-w-0"
                aria-label={isZoomed ? 'Zoom out to 1x' : 'Zoom in to 1.85x'}
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    <span className="hidden sm:inline">1x</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    <span className="hidden sm:inline">1.85x</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-sky-400/70 hover:text-white sm:h-9 sm:w-9"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Image Viewport */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-slate-100 shadow-lg transition-colors hover:border-sky-400 hover:text-sky-300 sm:left-5"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-slate-100 shadow-lg transition-colors hover:border-sky-400 hover:text-sky-300 sm:right-5"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  handleClose();
                }
              }}
              className={`flex h-full w-full p-4 sm:p-6 ${
                isZoomed
                  ? 'items-start justify-start overflow-auto'
                  : 'items-center justify-center overflow-hidden'
              }`}
            >
              <motion.img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                decoding="async"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleZoom();
                }}
                style={
                  isZoomed
                    ? {
                        width: '185%',
                        maxWidth: 'none',
                        maxHeight: 'none',
                      }
                    : undefined
                }
                className={`m-auto rounded-lg border border-slate-800 bg-slate-900/40 object-contain shadow-2xl transition-all duration-200 ${
                  isZoomed
                    ? 'cursor-zoom-out'
                    : 'max-h-[82vh] max-w-[92vw] cursor-zoom-in'
                }`}
              />
            </div>
          </div>

          {/* Bottom Hints */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/75 px-4 py-2 font-mono text-[11px] text-slate-400 sm:px-6"
          >
            <span>Click image or press Z / Space to {isZoomed ? 'reset zoom' : 'zoom in'}</span>
            <span>
              {hasMultiple
                ? '←/→ or A/D navigate · Z zoom · 0 reset · ESC close'
                : 'Z zoom · 0 reset · ESC close'}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
