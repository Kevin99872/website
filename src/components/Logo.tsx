// Site logo — a geometric "K" on a rounded sakura-gradient tile.
// Colours come from the theme variables so it works in light and dark mode:
// the tile uses the sakura ramp, the K uses the surface colour for contrast.
// public/favicon.svg is the same mark with fixed colours.

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id="logo-tile" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-sakura-400)" />
          <stop offset="1" stopColor="var(--color-sakura-600)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#logo-tile)" />
      <path
        d="M23 16V48M43 16L24 32L43 48"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
