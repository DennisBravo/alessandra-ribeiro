import React, { useState } from 'react';

interface ArchDividerProps {
  tone?: 'gold' | 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Signature horizontal line + brow-arch/tweezer motif directly inspired by the divider in the reference screenshots.
 */
export const ArchDivider: React.FC<ArchDividerProps> = ({
  tone = 'gold',
  align = 'left',
  className = '',
}) => {
  const strokeColor =
    tone === 'dark' ? '#231F1D' : tone === 'light' ? '#DFC89F' : '#C5A46D';

  return (
    <div
      className={`flex items-center ${align === 'center' ? 'justify-center' : 'justify-start'} ${className}`}
      aria-hidden="true"
    >
      <svg
        width="96"
        height="16"
        viewBox="0 0 96 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <line x1="0" y1="8.5" x2="30" y2="8.5" stroke={strokeColor} strokeWidth="1.2" />
        {/* Delicate minimalist brow arch + precision accent */}
        <path
          d="M36 10.5C41.5 4.2 51.5 3.6 60 8.5"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="48" cy="11.5" r="1.2" fill={strokeColor} />
        <line x1="66" y1="8.5" x2="96" y2="8.5" stroke={strokeColor} strokeWidth="1.2" />
      </svg>
    </div>
  );
};

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F4F2] to-[#EAE5DC] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ArchDivider align="center" className="mb-3" />
        <span className="font-display text-lg font-semibold text-[#231F1D]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
};
