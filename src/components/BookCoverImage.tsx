import { useState } from 'react';

interface BookCoverImageProps {
  src: string | null;
  alt: string;
  title?: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function BookCoverImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'auto_stories',
  fallbackLabel = 'No Cover Image',
}: BookCoverImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="flex flex-col items-center justify-center w-full h-full p-4 text-center bg-gradient-to-br from-light-surface-container-low to-light-surface-container text-light-outline select-none"
        role="img"
        aria-label={alt}
      >
        <span
          className="material-symbols-outlined text-[24px] mb-1 text-light-secondary"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="text-[12px] leading-[18px] font-body text-light-on-surface-variant line-clamp-2">
          {title || fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
