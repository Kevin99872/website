import { useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { useLanguage } from '../contexts/LanguageContext'
import Section from './Section'

const INITIAL_COUNT = 8

// One date column shared by the timeline and every list below, so they align.
const ROW = 'grid gap-x-6 gap-y-1 sm:grid-cols-[9rem_minmax(0,1fr)]'
const DATE = 'text-xs leading-6 tabular-nums text-text-muted'

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-14">
      <h3 className="draw-bottom pb-3 [--line:var(--color-text-muted)] font-serif-jp text-lg font-semibold text-text">
        {title}
      </h3>
      <ul className="draw-rows draw-rows-joined">{children}</ul>
    </div>
  )
}

function Row({ date, title, note }: { date: string; title: string; note?: string }) {
  return (
    <li className={`${ROW} py-3`}>
      <p className={DATE}>{date}</p>
      <div className="min-w-0 break-words">
        <p className="text-sm leading-6 text-text">{title}</p>
        {note && <p className="text-sm leading-relaxed text-text-muted">{note}</p>}
      </div>
    </li>
  )
}

export default function Experience() {
  const { lang, t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const { items } = t.experience
  const visible = expanded ? items : items.slice(0, INITIAL_COUNT)

  const toggle = () => {
    flushSync(() => setExpanded(!expanded))
    // Collapsing removes rows above the button; keep it on screen.
    if (expanded) toggleRef.current?.scrollIntoView({ block: 'nearest' })
  }

  const label = expanded
    ? lang === 'zh' ? '收合' : 'Show less'
    : lang === 'zh' ? `顯示全部 ${items.length} 筆` : `Show all ${items.length}`

  return (
    <Section
      id="experience"
      title={t.experience.title}
      jp={t.experience.jp}
      desc={t.experience.desc}
      tone="soft"
    >
      <ol id="experience-timeline" className="draw-rows">
        {visible.map((item, i) => (
          <li key={i} className={`${ROW} py-6`}>
            <p className={DATE}>{item.period}</p>
            <div className="min-w-0 break-words">
              <h3 className="font-serif-jp text-lg font-semibold leading-6 text-text">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-sakura-600">{item.org}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      {items.length > INITIAL_COUNT && (
        <button
          ref={toggleRef}
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls="experience-timeline"
          className="mt-4 cursor-pointer py-1 text-sm font-medium tabular-nums text-sakura-600 underline decoration-border underline-offset-4 transition-colors hover:decoration-current sm:ml-[10.5rem]"
        >
          {label}
        </button>
      )}

      <Group title={t.experience.educationTitle}>
        {t.experience.education.map((e) => (
          <Row key={e.school} date={e.period} title={e.school} note={e.desc} />
        ))}
      </Group>

      <Group title={t.experience.certificationsTitle}>
        {t.experience.certifications.map((c) => (
          <Row key={c.name} date={c.date} title={c.name} />
        ))}
      </Group>

      <Group title={t.experience.competitionsTitle}>
        {t.experience.competitions.map((c) => (
          <Row key={c.name} date={c.date} title={c.name} />
        ))}
      </Group>

      <Group title={t.experience.papersTitle}>
        {t.experience.papers.map((p) => (
          <Row key={p.title} date={p.date} title={p.title} note={p.venue} />
        ))}
      </Group>
    </Section>
  )
}
