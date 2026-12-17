import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';

export function getImageFileName(src?: string): string {
  if (!src) return 'image';
  const clean = src.split('?')[0].split('#')[0];
  return clean.substring(clean.lastIndexOf('/') + 1) || clean;
}

interface MissingImagePlaceholderProps {
  src?: string;
  className?: string;
  compact?: boolean;
}

export function MissingImagePlaceholder({
  src,
  className = '',
  compact = false,
}: MissingImagePlaceholderProps) {
  return (
    <span
      role="img"
      aria-label={`Image not found: ${getImageFileName(src)}`}
      className={`flex h-full min-h-[64px] w-full flex-col items-center justify-center gap-1 bg-canvas/80 p-1.5 text-center ${className}`}
    >
      {!compact && <ImageOff className="h-4 w-4 text-muted" aria-hidden="true" />}
      <span className="max-w-full break-all font-mono text-[9px] leading-tight text-muted sm:text-[10px]">
        {getImageFileName(src)}
      </span>
    </span>
  );
}

interface SmoothImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  showShimmer?: boolean;
}

export function SmoothImage({
  className = '',
  wrapperClassName = '',
  showShimmer = true,
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  onLoad,
  onError,
  ...rest
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [skeletonGone, setSkeletonGone] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
      setSkeletonGone(true);
    } else {
      setLoaded(false);
      setSkeletonGone(false);
    }
  }, [src]);

  useEffect(() => {
    if (!loaded || skeletonGone) return;
    const timer = window.setTimeout(() => setSkeletonGone(true), 340);
    return () => window.clearTimeout(timer);
  }, [loaded, skeletonGone]);

  if (failed) {
    return (
      <span className={`relative block overflow-hidden ${wrapperClassName}`}>
        <MissingImagePlaceholder src={src} compact={wrapperClassName.includes('h-14')} />
      </span>
    );
  }

  const fetchPriorityAttr = fetchPriority
    ? ({ fetchpriority: fetchPriority } as ImgHTMLAttributes<HTMLImageElement>)
    : undefined;

  return (
    <span className={`relative block overflow-hidden ${wrapperClassName}`}>
      {/* Editorial Skeleton Handoff Layer: cross-dissolves cleanly once real image decodes */}
      {showShimmer && !skeletonGone && (
        <span
          aria-hidden="true"
          className={`skeleton-shimmer pointer-events-none absolute inset-0 z-10 overflow-hidden bg-surface-elevated transition-opacity duration-300 ease-out motion-reduce:transition-none ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 opacity-45">
            <span className="h-1.5 w-2/5 rounded-full bg-line" />
            <span className="h-1.5 w-1/4 rounded-full bg-line" />
          </span>
        </span>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setFailed(true);
          onError?.(e);
        }}
        className={`${className} transition-[opacity,transform] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
          loaded ? 'scale-100 opacity-100' : 'scale-[1.018] opacity-0'
        }`}
        {...fetchPriorityAttr}
        {...rest}
      />
    </span>
  );
}
