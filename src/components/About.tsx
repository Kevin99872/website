import { useLanguage } from '../contexts/LanguageContext'
import SectionHeading from './SectionHeading'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="relative bg-bg-soft px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title={t.about.title} jp={t.about.jp} />

        <div className="rounded-3xl border border-border bg-surface p-8 shadow-sm sm:p-10">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
            <img
              src={`${import.meta.env.BASE_URL}images/avatar.webp`}
              alt="Kevin Kai"
              width={706}
              height={807}
              className="aspect-[4/5] w-48 shrink-0 rounded-3xl border-4 border-sakura-100 object-cover object-top shadow-lg shadow-sakura-500/20 md:w-56"
            />

            <div className="min-w-0">
              <p className="font-serif-jp text-lg italic leading-relaxed text-sakura-600 sm:text-xl">
                "{t.about.quote}"
              </p>

              <div className="mt-6 space-y-4">
                {t.about.paragraphs.map((p, i) => (
                  <p key={i} className="leading-relaxed text-text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                {t.about.traitsTitle}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {t.about.traits.map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full bg-sakura-100 px-3 py-1 text-xs font-medium text-sakura-700"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                {t.about.levelLabel}
              </p>
              <p className="mt-2 font-serif-jp text-sakura-600">{t.about.level}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
