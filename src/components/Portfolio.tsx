import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useGithubRepos, repoThumbnail } from '../hooks/useGithubRepos'
import { repoOverrides } from '../data/repoOverrides'
import FeaturedWorks from './FeaturedWorks'
import Section from './Section'

const LANGUAGE_COLORS: Record<string, string> = {
  'C#': '#178600',
  Python: '#3572A5',
  'C++': '#f34b7d',
  C: '#555555',
  Java: '#b07219',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  SCSS: '#c6538c',
  CSS: '#563d7c',
  'Jupyter Notebook': '#DA5B0B',
}

const INITIAL_COUNT = 5

const linkClass = 'font-medium text-sakura-600 underline-offset-4 hover:underline'

export default function Portfolio() {
  const { lang, t } = useLanguage()
  const { repos, status, githubUser } = useGithubRepos()
  const [showAll, setShowAll] = useState(false)

  const featured = repos.filter((r) => repoOverrides[r.name]?.featured)
  const rest = repos.filter((r) => !repoOverrides[r.name]?.featured)
  const ordered = [...featured, ...rest]
  const visible = showAll ? ordered : ordered.slice(0, INITIAL_COUNT)

  const toggleLabel = showAll
    ? { zh: '收合', en: 'Show fewer' }[lang]
    : { zh: `顯示全部 ${ordered.length} 個專案`, en: `Show all ${ordered.length} projects` }[lang]

  return (
    <Section id="portfolio" title={t.portfolio.title} jp={t.portfolio.jp} desc={t.portfolio.desc} tone="soft">
      <FeaturedWorks />

      <h3 className="mt-20 mb-5 font-serif-jp text-xl font-bold text-text">{t.portfolio.moreTitle}</h3>

      {status === 'loading' && (
        <p role="status" className="border-y border-border py-6 text-sm text-text-muted">
          {t.portfolio.loading}
        </p>
      )}

      {status === 'error' && (
        <div role="alert" className="border-y border-border py-6">
          <p className="text-sm leading-relaxed text-text-muted">{t.portfolio.error}</p>
          <a
            href={`https://github.com/${githubUser}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary mt-4"
          >
            {t.portfolio.viewGithub}
          </a>
        </div>
      )}

      {status === 'success' && (
        <>
          <ul id="portfolio-list" className="divide-y divide-border border-y border-border">
            {visible.map((repo) => {
              const override = repoOverrides[repo.name]
              const title = override?.title[lang] ?? repo.name
              const desc = override?.description[lang] ?? repo.description ?? ''
              const tag = override?.tag[lang]
              const dotColor = repo.language ? LANGUAGE_COLORS[repo.language] : undefined

              return (
                <li key={repo.id}>
                  <article className="grid gap-6 py-6 sm:grid-cols-[minmax(0,1fr)_11rem]">
                    <div className="min-w-0">
                      {tag && (
                        <p
                          className={`mb-1.5 text-xs tracking-wide ${
                            override?.featured ? 'font-semibold text-sakura-600' : 'text-text-muted'
                          }`}
                        >
                          {tag}
                        </p>
                      )}
                      <h4 className="font-serif-jp text-lg font-semibold break-words text-text">{title}</h4>
                      {desc && (
                        <p className="mt-2 line-clamp-3 max-w-xl text-sm leading-relaxed text-text-muted">
                          {desc}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-muted">
                        {repo.language && (
                          <span className="flex items-center gap-1.5">
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: dotColor ?? 'var(--color-sakura-400)' }}
                            />
                            {repo.language}
                          </span>
                        )}
                        {repo.stargazers_count > 0 && (
                          <span className="flex items-center gap-1">
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-gold"
                            >
                              <path d="m12 2 2.9 6.26 6.9.6-5.2 4.6 1.6 6.79L12 16.9l-6.2 3.35 1.6-6.79-5.2-4.6 6.9-.6L12 2Z" />
                            </svg>
                            {repo.stargazers_count}
                          </span>
                        )}
                        <a href={repo.html_url} target="_blank" rel="noreferrer" className={linkClass}>
                          {t.portfolio.viewRepo}
                        </a>
                        {repo.homepage && (
                          <a href={repo.homepage} target="_blank" rel="noreferrer" className={linkClass}>
                            {t.portfolio.viewDemo}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="hidden aspect-video self-start overflow-hidden rounded-md border border-border bg-bg sm:block">
                      <img
                        src={repoThumbnail(repo.name)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            {ordered.length > INITIAL_COUNT && (
              <button
                type="button"
                aria-expanded={showAll}
                aria-controls="portfolio-list"
                onClick={() => setShowAll((v) => !v)}
                className={`cursor-pointer py-2 text-sm ${linkClass}`}
              >
                {toggleLabel}
              </button>
            )}
            <a
              href={`https://github.com/${githubUser}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary ml-auto"
            >
              {t.portfolio.visitProfile}
            </a>
          </div>
        </>
      )}
    </Section>
  )
}
