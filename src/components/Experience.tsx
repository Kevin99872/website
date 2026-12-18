import { useLanguage } from '../contexts/LanguageContext'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="relative bg-bg-soft px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title={t.experience.title} jp={t.experience.jp} desc={t.experience.desc} />

        <ol className="relative border-l-2 border-sakura-200 pl-6">
          {t.experience.items.map((item, i) => (
            <li key={i} className="mb-10 last:mb-0">
              <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-surface bg-sakura-400" />
              <p className="text-xs font-semibold uppercase tracking-wider text-sakura-500">
                {item.period}
              </p>
              <h3 className="mt-1 font-serif-jp text-lg font-semibold text-text">{item.title}</h3>
              <p className="text-sm font-medium text-text-muted">{item.org}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{item.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <h3 className="font-serif-jp text-lg font-semibold text-sakura-600">
              {t.experience.educationTitle}
            </h3>
            <ul className="mt-4 space-y-4">
              {t.experience.education.map((e) => (
                <li key={e.school} className="border-l-2 border-sakura-200 pl-4">
                  <p className="text-xs font-medium text-text-muted">{e.period}</p>
                  <p className="font-medium text-text">{e.school}</p>
                  <p className="text-sm text-text-muted">{e.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h3 className="font-serif-jp text-lg font-semibold text-sakura-600">
                {t.experience.certificationsTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.experience.certifications.map((c) => (
                  <li key={c.name} className="flex justify-between gap-3 text-sm">
                    <span className="text-text">{c.name}</span>
                    <span className="shrink-0 text-text-muted">{c.date}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h3 className="font-serif-jp text-lg font-semibold text-sakura-600">
                {t.experience.competitionsTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.experience.competitions.map((c) => (
                  <li key={c.name} className="flex justify-between gap-3 text-sm">
                    <span className="text-text">{c.name}</span>
                    <span className="shrink-0 text-text-muted">{c.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="font-serif-jp text-lg font-semibold text-sakura-600">
            {t.experience.papersTitle}
          </h3>
          {t.experience.papers.length === 0 ? (
            <p className="mt-4 text-sm text-text-muted">{t.experience.papersEmpty}</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {t.experience.papers.map((p) => (
                <li key={p.title} className="border-l-2 border-sakura-200 pl-4">
                  <p className="text-xs font-medium text-text-muted">{p.date}</p>
                  <p className="font-medium text-text">{p.title}</p>
                  <p className="text-sm text-text-muted">{p.venue}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
