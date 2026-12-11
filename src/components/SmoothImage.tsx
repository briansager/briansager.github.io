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
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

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
      {showShimmer && !loaded && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 motion-safe:animate-pulse bg-surface-elevated/80"
        />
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
        className={`${className} transition-opacity duration-300 motion-reduce:transition-none ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...fetchPriorityAttr}
        {...rest}
      />
    </span>
  );
}
