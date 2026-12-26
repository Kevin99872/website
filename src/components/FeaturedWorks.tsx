import { useLanguage } from '../contexts/LanguageContext'
import { featuredWorks, type FeaturedWork } from '../data/featuredWorks'

const IMAGES = `${import.meta.env.BASE_URL}images/work/`

function Work({ work, lead }: { work: FeaturedWork; lead: boolean }) {
  const { lang, t } = useLanguage()
  const shot = `${IMAGES}${work.image}.${lang}`

  return (
    <article className={lead ? 'md:col-span-2' : 'flex flex-col'}>
      <a
        href={work.site}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden rounded-md border border-border transition-colors hover:border-sakura-400"
      >
        <img
          src={`${shot}-1280.webp`}
          srcSet={`${shot}-640.webp 640w, ${shot}-1280.webp 1280w`}
          sizes={lead ? '(min-width: 1024px) 850px, 100vw' : '(min-width: 1024px) 410px, (min-width: 768px) 50vw, 100vw'}
          alt=""
          width={1280}
          height={720}
          loading="lazy"
          className="block h-auto w-full"
        />
      </a>

      <div
        className={
          lead
            ? 'mt-6 grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]'
            : 'mt-5 flex flex-1 flex-col gap-3'
        }
      >
        <div>
          <p className="flex items-center gap-2.5 text-sm font-medium text-text-muted">
            <img src={`${IMAGES}${work.icon}`} alt="" width={24} height={24} loading="lazy" className="h-6 w-6 rounded" />
            {work.name}
          </p>
          <h3
            className={`mt-2.5 font-serif-jp leading-snug font-bold text-balance text-text ${
              lead ? 'text-2xl' : 'text-xl'
            }`}
          >
            {work.headline[lang]}
          </h3>
        </div>

        <div className="flex flex-1 flex-col">
          <p className="text-sm leading-relaxed text-text-muted">{work.description[lang]}</p>
          <p className="mt-3 mb-5 text-xs leading-relaxed text-text-muted">
            {work.platforms}
            <br />
            {work.stack}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={work.site} target="_blank" rel="noreferrer" className="btn btn-primary">
              {new URL(work.site).host}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-3 w-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3h8v8M13 3 3 13" />
              </svg>
            </a>
            <a
              href={work.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${work.name}: ${t.portfolio.viewRepo}`}
              className="text-sm font-medium text-sakura-600 underline-offset-4 hover:underline"
            >
              {t.portfolio.viewRepo}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function FeaturedWorks() {
  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {featuredWorks.map((work, i) => (
        <Work key={work.name} work={work} lead={i === 0} />
      ))}
    </div>
  )
}
