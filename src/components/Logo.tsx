// Sakura mark used as the site logo — five notched petals around a gold core.
// Petals inherit `currentColor` so the mark follows whatever text colour it
// sits in (sakura-600 in light mode, sakura-500 in dark).

// One petal, drawn tip-up around the origin, with the little V-notch that
// tells a cherry blossom apart from a plum blossom.
const PETAL =
  'M0 -8.4C1 -10.4 2.7 -11.2 4 -10.1C5.7 -8.7 6.1 -5 4.8 -2.3C3.8 -0.1 2 1.4 0 1.4C-2 1.4 -3.8 -0.1 -4.8 -2.3C-6.1 -5 -5.7 -8.7 -4 -10.1C-2.7 -11.2 -1 -10.4 0 -8.4Z'

const ANGLES = [0, 72, 144, 216, 288]

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-hidden="true">
      <g transform="translate(16 16)">
        {ANGLES.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path d={PETAL} fill="currentColor" />
            {/* Faint crease down the middle of each petal. */}
            <path
              d="M0 -8.2V-1.6"
              stroke="var(--color-surface)"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.35"
            />
          </g>
        ))}

        {/* Stamens + core. */}
        {ANGLES.map((deg) => (
          <circle
            key={`stamen-${deg}`}
            cx="0"
            cy="-4.3"
            r="0.75"
            fill="var(--color-gold)"
            transform={`rotate(${deg + 36})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.5" fill="var(--color-gold)" />
      </g>
    </svg>
  )
}
