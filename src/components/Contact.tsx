import { useLanguage } from '../contexts/LanguageContext'
import SectionHeading from './SectionHeading'

const EMAIL = 'kevin2005121103@gmail.com'

const LINKS = [
  {
    key: 'github',
    href: 'https://github.com/kevin99872',
    label: 'GitHub',
    icon: (
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.94c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .28.18.61.69.5A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    ),
  },
  {
    key: 'facebook',
    href: 'https://www.facebook.com/kevin.kai.81495/',
    label: 'Facebook',
    icon: (
      <path d="M13.5 21v-7.6h2.55l.38-2.96h-2.93V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46A21 21 0 0 0 14.2 4.3c-2.24 0-3.78 1.37-3.78 3.87v2.16H7.85v2.97h2.57V21h3.08Z" />
    ),
  },
  {
    key: 'instagram',
    href: 'https://www.instagram.com/k404n_error/',
    label: 'Instagram',
    icon: (
      <path d="M12 2.2c2.7 0 3 .01 4.05.06 1.05.05 1.77.2 2.4.45.65.25 1.2.6 1.75 1.15.5.5.9 1.1 1.15 1.75.25.63.4 1.35.45 2.4.05 1.05.06 1.35.06 4.05s-.01 3-.06 4.05c-.05 1.05-.2 1.77-.45 2.4a4.9 4.9 0 0 1-1.15 1.75 4.9 4.9 0 0 1-1.75 1.15c-.63.25-1.35.4-2.4.45-1.05.05-1.35.06-4.05.06s-3-.01-4.05-.06c-1.05-.05-1.77-.2-2.4-.45a4.9 4.9 0 0 1-1.75-1.15 4.9 4.9 0 0 1-1.15-1.75c-.25-.63-.4-1.35-.45-2.4C2.21 15 2.2 14.7 2.2 12s.01-3 .06-4.05c.05-1.05.2-1.77.45-2.4.25-.65.6-1.2 1.15-1.75A4.9 4.9 0 0 1 5.6 2.65c.63-.25 1.35-.4 2.4-.45C9.05 2.21 9.35 2.2 12 2.2Zm0 1.8c-2.66 0-2.97.01-4.02.06-.86.04-1.33.18-1.64.3-.41.16-.7.35-1.02.65-.3.3-.5.6-.65 1.02-.12.31-.26.78-.3 1.64C4.31 8.53 4.3 8.84 4.3 11.5v1c0 2.66.01 2.97.06 4.02.04.86.18 1.33.3 1.64.16.41.35.7.65 1.02.3.3.6.5 1.02.65.31.12.78.26 1.64.3 1.05.05 1.36.06 4.02.06s2.97-.01 4.02-.06c.86-.04 1.33-.18 1.64-.3.41-.16.7-.35 1.02-.65.3-.3.5-.6.65-1.02.12-.31.26-.78.3-1.64.05-1.05.06-1.36.06-4.02s-.01-2.97-.06-4.02c-.04-.86-.18-1.33-.3-1.64a2.9 2.9 0 0 0-.65-1.02 2.9 2.9 0 0 0-1.02-.65c-.31-.12-.78-.26-1.64-.3-1.05-.05-1.36-.06-4.02-.06Zm0 3.75a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5Zm0 1.8a2.95 2.95 0 1 0 0 5.9 2.95 2.95 0 0 0 0-5.9Zm5.4-1.98a1.11 1.11 0 1 1-2.22 0 1.11 1.11 0 0 1 2.22 0Z" />
    ),
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/%E5%91%A8%E4%BA%8E%E5%87%B1kevin-kai/',
    label: 'LinkedIn',
    icon: (
      <>
        {/* dot + stem of the "i" */}
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Z" />
        {/* the "n" */}
        <path d="M10 9h4v1.6h.05a4.17 4.17 0 0 1 3.75-2.05c4 0 4.75 2.63 4.75 6.05V21h-4v-5.35c0-1.28-.03-2.92-1.78-2.92-1.78 0-2.05 1.39-2.05 2.83V21H10V9Z" />
      </>
    ),
  },
]

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="relative bg-bg-soft px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeading title={t.contact.title} jp={t.contact.jp} desc={t.contact.desc} />

        <a
          href={`mailto:${EMAIL}`}
          className="inline-block rounded-full bg-sakura-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sakura-500/30 transition-transform hover:-translate-y-0.5 hover:bg-sakura-600"
        >
          {t.contact.emailCta} — {EMAIL}
        </a>

        <p className="mt-4 text-sm text-text-muted">
          {t.contact.hoursLabel}：{t.contact.hours}
        </p>

        <div className="mt-10 flex justify-center gap-4">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-surface text-text-muted transition-colors hover:border-sakura-300 hover:text-sakura-600"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                {link.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
