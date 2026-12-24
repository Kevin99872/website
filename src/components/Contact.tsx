import { useLanguage } from '../contexts/LanguageContext'
import Section from './Section'

const EMAIL = 'kevin2005121103@gmail.com'

const LINKS = [
  { label: 'GitHub', handle: 'kevin99872', href: 'https://github.com/kevin99872' },
  { label: 'Facebook', handle: 'kevin.kai.81495', href: 'https://www.facebook.com/kevin.kai.81495/' },
  { label: 'Instagram', handle: 'k404n_error', href: 'https://www.instagram.com/k404n_error/' },
  {
    label: 'LinkedIn',
    handle: '周于凱kevin-kai',
    href: 'https://www.linkedin.com/in/%E5%91%A8%E4%BA%8E%E5%87%B1kevin-kai/',
  },
]

const ROW = 'grid gap-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline sm:gap-10'
const LINK =
  'break-all text-text underline decoration-border underline-offset-4 transition-colors hover:text-sakura-600 hover:decoration-sakura-500'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <Section id="contact" title={t.contact.title} jp={t.contact.jp} desc={t.contact.desc} tone="base">
      <dl className="divide-y divide-border border-y border-border text-sm">
        <div className={ROW}>
          <dt className="text-text-muted">{t.contact.emailCta}</dt>
          <dd>
            <a href={`mailto:${EMAIL}`} className={LINK}>
              {EMAIL}
            </a>
          </dd>
        </div>
        <div className={ROW}>
          <dt className="text-text-muted">{t.contact.hoursLabel}</dt>
          <dd className="text-text">{t.contact.hours}</dd>
        </div>
        {LINKS.map((link) => (
          <div key={link.label} className={ROW}>
            <dt className="text-text-muted">{link.label}</dt>
            <dd>
              <a href={link.href} target="_blank" rel="noreferrer" className={LINK}>
                {link.handle}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
