import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  jp: string
  desc?: string
  /** `soft` alternates the background so neighbouring sections separate. */
  tone?: 'base' | 'soft'
  children: ReactNode
}

// Editorial two-column layout: heading in a narrow left rail, content on the right.
export default function Section({ id, title, jp, desc, tone = 'base', children }: Props) {
  return (
    <section
      id={id}
      className={`lazy-section draw-top px-5 py-20 sm:py-24 ${tone === 'soft' ? 'bg-bg-soft' : 'bg-bg'}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <p className="reveal font-serif-jp text-xs tracking-[0.25em] text-sakura-600">{jp}</p>
          <h2 className="reveal mt-2 font-serif-jp text-2xl font-bold text-text sm:text-3xl">{title}</h2>
          {desc && <p className="reveal mt-3 max-w-md text-sm leading-relaxed text-text-muted">{desc}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
