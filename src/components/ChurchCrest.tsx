import './ChurchCrest.css';

interface ChurchCrestProps {
  variant?: 'light' | 'dark';
  size?: number;
  className?: string;
}

const ASPECT_RATIO = 301 / 512;

/**
 * Official Bukangliwayway Baptist Church crest (2025 Liwayway: New Beginnings).
 * Uses the black-outline PNG on light surfaces and the dark-orange-outline PNG on dark surfaces.
 */
export function ChurchCrest({
  variant = 'light',
  size = 48,
  className = '',
}: ChurchCrestProps) {
  const filename =
    variant === 'dark' ? 'logo-orange-outline.png' : 'logo-black-outline.png';
  const src = `${import.meta.env.BASE_URL}${filename}`;
  const computedWidth = Math.round(size * ASPECT_RATIO);

  return (
    <img
      src={src}
      alt="Bukangliwayway Baptist Church Crest"
      width={computedWidth}
      height={size}
      style={{ height: `${size}px`, width: 'auto' }}
      className={`church-crest church-crest--${variant}${className ? ` ${className}` : ''}`}
      decoding="async"
    />
  );
}
