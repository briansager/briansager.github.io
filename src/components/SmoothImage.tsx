import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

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
  onLoad,
  ...rest
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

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
        className={`${className} transition-opacity duration-300 motion-reduce:transition-none ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </span>
  );
}
