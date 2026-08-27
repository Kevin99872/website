import { useLanguage } from '../contexts/LanguageContext'
import SectionHeading from './SectionHeading'

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="relative bg-bg px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title={t.skills.title} jp={t.skills.jp} desc={t.skills.desc} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.categories.map((cat) => (
            <div
              key={cat.name}
              className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="font-serif-jp text-base font-semibold text-text">{cat.name}</h3>
                <span className="text-xs tracking-widest text-sakura-500">{cat.jp}</span>
              </div>

              <ul className="space-y-3">
                {cat.items.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-text-muted">{skill.name}</span>
                      <span className="text-xs text-sakura-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-sakura-50">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sakura-300 to-sakura-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
