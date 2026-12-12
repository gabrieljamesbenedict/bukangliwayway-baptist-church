import { useId } from 'react';

interface ChurchCrestProps {
  variant?: 'light' | 'dark';
  size?: number;
  className?: string;
}

/**
 * Inline SVG church crest placeholder reflecting the Liwayway: New Beginnings symbolism:
 * Shield (Ephesians 6:16), Sunrise (Lamentations 3:22-23), Cross, and Praying Hands (1 Timothy 2:8).
 * Designed to be easily swapped with official logo-light / logo-dark image assets when supplied.
 */
export function ChurchCrest({
  variant = 'light',
  size = 44,
  className,
}: ChurchCrestProps) {
  const uid = useId().replace(/:/g, '');
  const skyGradientId = `liwayway-sky-${uid}`;
  const clipId = `liwayway-shield-${uid}`;
  const borderColor = variant === 'dark' ? '#F9C623' : '#243C96';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Bukangliwayway Baptist Church Crest"
    >
      <defs>
        <linearGradient id={skyGradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#243C96" />
          <stop offset="60%" stopColor="#6B3CA8" />
          <stop offset="100%" stopColor="#E682A8" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d="M32 4 L56 12 V31 C56 45 45.5 55.5 32 60 C18.5 55.5 8 45 8 31 V12 Z" />
        </clipPath>
      </defs>

      {/* Outer Shield — Ephesians 6:16 */}
      <path
        d="M32 4 L56 12 V31 C56 45 45.5 55.5 32 60 C18.5 55.5 8 45 8 31 V12 Z"
        fill={`url(#${skyGradientId})`}
        stroke={borderColor}
        strokeWidth="2.75"
      />

      {/* Inner Golden Dawn rim for crispness on both light and dark surfaces */}
      <path
        d="M32 6.8 L53.4 14 V31 C53.4 43.4 44 52.9 32 57.1 C20 52.9 10.6 43.4 10.6 31 V14 Z"
        fill="none"
        stroke="#F9C623"
        strokeWidth="1.2"
        opacity="0.9"
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Sunrise ("Liwayway") — Lamentations 3:22–23 */}
        <circle cx="32" cy="46" r="15.5" fill="#F9C623" opacity="0.24" />
        <circle cx="32" cy="46" r="9" fill="#F9C623" />

        {/* Subtle Dawn Rays */}
        <g stroke="#F9C623" strokeWidth="1.2" strokeLinecap="round" opacity="0.65">
          <line x1="32" y1="32" x2="32" y2="35" />
          <line x1="20" y1="36" x2="23" y2="38.5" />
          <line x1="44" y1="36" x2="41" y2="38.5" />
          <line x1="15" y1="43" x2="19" y2="44" />
          <line x1="49" y1="43" x2="45" y2="44" />
        </g>

        {/* Horizon Base */}
        <path d="M8 46.5 Q32 40.5 56 46.5 L56 62 L8 62 Z" fill="#243C96" />

        {/* Central Cross */}
        <rect x="29.6" y="11.5" width="4.8" height="27.5" rx="1.2" fill="#F9C623" />
        <rect x="20.8" y="19.2" width="22.4" height="4.6" rx="1.2" fill="#F9C623" />

        {/* Praying Hands — 1 Timothy 2:8 (Warm Flesh Tone used strictly as visual motif) */}
        <path
          d="M31.3 39.2 C29 42.3 26.6 46.8 25.2 51.8 L31.2 54 Z"
          fill="#DFA27A"
        />
        <path
          d="M32.7 39.2 C35 42.3 37.4 46.8 38.8 51.8 L32.8 54 Z"
          fill="#DFA27A"
        />
      </g>
    </svg>
  );
}
