import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-emerald-container via-light-surface-container to-ocean-container border border-border-subtle flex flex-col items-center justify-center gap-1.5 text-light-on-surface-variant p-3 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">
          ev_station
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-1">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
