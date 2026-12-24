import { useMemo } from 'react'

interface Petal {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  swayDuration: number
  opacity: number
  hue: number
}

const PETAL_COUNT = 9

function makePetals(): Petal[] {
  return Array.from({ length: PETAL_COUNT }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 7 + Math.random() * 7,
    duration: 9 + Math.random() * 8,
    delay: Math.random() * 14,
    drift: (Math.random() - 0.5) * 160,
    swayDuration: 3 + Math.random() * 3,
    opacity: 0.5 + Math.random() * 0.4,
    hue: Math.random() > 0.5 ? 0 : 8,
  }))
}

export default function SakuraPetals() {
  const petals = useMemo(() => makePetals(), [])

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: 0,
            animation: `fall ${p.duration}s linear ${p.delay}s infinite backwards`,
            ['--drift' as string]: `${p.drift}px`,
            ['--petal-opacity' as string]: p.opacity,
          }}
        >
          <span
            className="block h-full w-full"
            style={{
              background: `linear-gradient(135deg, var(--color-sakura-200), var(--color-sakura-400))`,
              borderRadius: '0% 70% 0% 70%',
              filter: `hue-rotate(${p.hue}deg)`,
              animation: `sway ${p.swayDuration}s ease-in-out infinite`,
            }}
          />
        </span>
      ))}
    </div>
  )
}
