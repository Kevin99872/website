import { useLanguage } from '../contexts/LanguageContext'
import Section from './Section'

export default function About() {
  const { t } = useLanguage()

  return (
    <Section id="about" title={t.about.title} jp={t.about.jp} tone="soft">
      <div className="grid items-start gap-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
        <div className="wipe">
          <img
            src={`${import.meta.env.BASE_URL}images/avatar.webp`}
            alt="Kevin Kai"
            width={706}
            height={807}
            className="aspect-[4/5] w-40 rounded-md border border-border object-cover object-top md:w-full"
          />
        </div>

        <div className="min-w-0 max-w-2xl">
          <p className="reveal font-serif-jp text-xl leading-relaxed text-text sm:text-2xl">{t.about.quote}</p>

          <div className="draw-top mt-6 space-y-4 pt-6">
            {t.about.paragraphs.map((p, i) => (
              <p key={i} className="reveal leading-7 text-text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      <dl className="draw-rows mt-12 text-sm">
        <div className="grid gap-2 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-10">
          <dt className="text-text-muted">{t.about.traitsTitle}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-text">
              {t.about.traits.map((trait) => (
                <li key={trait} className="not-last:after:ml-3 not-last:after:text-sakura-300 not-last:after:content-['/']">
                  {trait}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="grid gap-2 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-10">
          <dt className="text-text-muted">{t.about.levelLabel}</dt>
          <dd className="text-text">{t.about.level}</dd>
        </div>
      </dl>
    </Section>
  )
}
