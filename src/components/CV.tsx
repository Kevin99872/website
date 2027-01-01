import { useLanguage } from '../contexts/LanguageContext'
import Section from './Section'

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
    <Section id="cv" title={t.cv.title} jp={t.cv.jp} desc={t.cv.summary} tone="soft">
      <div className="draw-rows">
        <div className="flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="min-w-0">
            <p className="font-medium text-text">{t.cv.pdfNote}</p>
            <p className="mt-1 text-xs leading-relaxed text-text-muted">{t.cv.fileNote}</p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href={pdfHref} target="_blank" rel="noreferrer" className="btn btn-primary">
              {t.cv.viewCta}
            </a>
            <a href={pdfHref} download={saveAs} className="btn btn-secondary">
              {t.cv.downloadCta}
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
