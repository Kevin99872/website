import { useLanguage } from '../contexts/LanguageContext'
import { useGithubRepos, repoThumbnail } from '../hooks/useGithubRepos'
import { repoOverrides } from '../data/repoOverrides'
import SectionHeading from './SectionHeading'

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

export default function Portfolio() {
  const { lang, t } = useLanguage()
  const { repos, status, githubUser } = useGithubRepos()

  const featured = repos.filter((r) => repoOverrides[r.name]?.featured)
  const rest = repos.filter((r) => !repoOverrides[r.name]?.featured)
  const ordered = [...featured, ...rest]

  return (
    <section id="portfolio" className="relative bg-bg px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.portfolio.title} jp={t.portfolio.jp} desc={t.portfolio.desc} />

        {status === 'loading' && (
          <p className="text-center text-sm text-text-muted">{t.portfolio.loading}</p>
        )}

        {status === 'error' && (
          <div className="text-center">
            <p className="text-sm text-text-muted">{t.portfolio.error}</p>
            <a
              href={`https://github.com/${githubUser}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block rounded-full border border-sakura-300 px-6 py-2 text-sm font-semibold text-sakura-600 hover:bg-sakura-50"
            >
              {t.portfolio.viewGithub}
            </a>
          </div>
        )}

        {status === 'success' && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ordered.map((repo) => {
                const override = repoOverrides[repo.name]
                const title = override?.title[lang] ?? repo.name
                const desc = override?.description[lang] ?? repo.description ?? ''
                const tag = override?.tag[lang]
                const dotColor = repo.language ? LANGUAGE_COLORS[repo.language] : undefined

                return (
                  <article
                    key={repo.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-sakura-50">
                      <img
                        src={repoThumbnail(repo.name)}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      {override?.featured && (
                        <span className="absolute left-3 top-3 rounded-full bg-sakura-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
                          {tag}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif-jp text-base font-semibold text-text">{title}</h3>
                        {repo.stargazers_count > 0 && (
                          <span className="flex shrink-0 items-center gap-1 text-xs text-text-muted">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-gold">
                              <path d="m12 2 2.9 6.26 6.9.6-5.2 4.6 1.6 6.79L12 16.9l-6.2 3.35 1.6-6.79-5.2-4.6 6.9-.6L12 2Z" />
                            </svg>
                            {repo.stargazers_count}
                          </span>
                        )}
                      </div>

                      {desc && (
                        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-text-muted">
                          {desc}
                        </p>
                      )}

                      {!override?.featured && tag && (
                        <span className="mt-3 w-fit rounded-full bg-sakura-50 px-2.5 py-1 text-[11px] font-medium text-sakura-600">
                          {tag}
                        </span>
                      )}

                      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 text-xs text-text-muted">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: dotColor ?? 'var(--color-sakura-400)' }}
                            />
                            {repo.language}
                          </span>
                        )}

                        <div className="flex items-center gap-3 text-xs font-semibold">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sakura-600 hover:underline"
                          >
                            {t.portfolio.viewRepo}
                          </a>
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sakura-600 hover:underline"
                            >
                              {t.portfolio.viewDemo}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="mt-12 flex justify-center">
              <a
                href={`https://github.com/${githubUser}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-sakura-300 px-6 py-2.5 text-sm font-semibold text-sakura-600 transition-colors hover:bg-sakura-50"
              >
                {t.portfolio.visitProfile}
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
