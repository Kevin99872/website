import { useLanguage } from '../contexts/LanguageContext'
import SectionHeading from './SectionHeading'

// Resume files live in public/cv/ (kevin-kai-cv-zh.pdf / kevin-kai-cv-en.pdf).
// ASCII file names keep the URL safe on any host; the `download` attribute is
// what gives the saved file its readable Chinese / English name.
const CV_FILES = {
  zh: { file: 'kevin-kai-cv-zh.pdf', saveAs: '周于凱-中文履歷表.pdf' },
  en: { file: 'kevin-kai-cv-en.pdf', saveAs: 'Kevin-Kai-Resume-EN.pdf' },
} as const

export default function CV() {
  const { lang, t } = useLanguage()
  const { file, saveAs } = CV_FILES[lang]
  const pdfHref = `${import.meta.env.BASE_URL}cv/${file}`

  return (
    <section id="cv" className="relative bg-bg px-6 py-24">
      <div className="mx-auto max-w-xl text-center">
        <SectionHeading title={t.cv.title} jp={t.cv.jp} desc={t.cv.summary} />

        <div className="rounded-3xl border border-border bg-surface p-10 shadow-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            className="mx-auto h-14 w-14 text-sakura-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6M9 16.5h6" />
          </svg>

          <p className="mt-4 text-sm text-text-muted">{t.cv.pdfNote}</p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={pdfHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-sakura-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sakura-500/30 transition-transform hover:-translate-y-0.5 hover:bg-sakura-600"
            >
              {t.cv.viewCta}
            </a>
            <a
              href={pdfHref}
              download={saveAs}
              className="rounded-full border border-sakura-300 px-8 py-3 text-sm font-semibold text-sakura-600 transition-colors hover:bg-sakura-50"
            >
              {t.cv.downloadCta}
            </a>
          </div>

          <p className="mt-4 text-xs text-text-muted">{t.cv.fileNote}</p>
        </div>
      </div>
    </section>
  )
}
