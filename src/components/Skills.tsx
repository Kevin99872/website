import { useLanguage } from '../contexts/LanguageContext'
import Section from './Section'

const TIERS = [
  { min: 85, label: { zh: '精通', en: 'Advanced' }, className: 'font-semibold text-text' },
  { min: 70, label: { zh: '熟練', en: 'Proficient' }, className: 'text-text' },
  { min: 0, label: { zh: '熟悉', en: 'Familiar' }, className: 'text-text-muted' },
]

export default function Skills() {
  const { lang, t } = useLanguage()

  return (
    <Section id="skills" title={t.skills.title} jp={t.skills.jp} desc={t.skills.desc} tone="base">
      <div className="divide-y divide-border border-y border-border">
        {t.skills.categories.map((cat) => {
          const sorted = [...cat.items].sort((a, b) => b.level - a.level)
          const groups = TIERS.map((tier, i) => ({
            ...tier,
            items: sorted.filter(
              (s) => s.level >= tier.min && (i === 0 || s.level < TIERS[i - 1].min),
            ),
          })).filter((group) => group.items.length > 0)

          return (
            <div key={cat.name} className="grid gap-4 py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
              <div>
                <h3 className="font-serif-jp text-base font-semibold text-text">{cat.name}</h3>
                <p className="mt-1 text-xs tracking-widest text-text-muted">{cat.jp}</p>
              </div>

              <dl className="space-y-3">
                {groups.map((group) => (
                  <div key={group.min} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-4">
                    <dt className="text-xs text-text-muted">{group.label[lang]}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-x-6 gap-y-1.5">
                        {group.items.map((skill) => (
                          <li key={skill.name} className={`text-sm leading-6 ${group.className}`}>
                            {skill.name}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
