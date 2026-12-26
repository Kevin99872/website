import { useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { getPosts } from '../data/posts'
import type { Lang } from '../i18n/translations'
import { blogHref, Link } from '../router'

const HOME_TITLE = 'Kevin Kai 周于凱｜休閒工程師'

function PostDate({ date, lang }: { date: string; lang: Lang }) {
  const text = new Date(`${date}T00:00:00`).toLocaleDateString(lang === 'zh' ? 'zh-TW' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  return (
    <time dateTime={date} className="text-sm text-text-muted">
      {text}
    </time>
  )
}

export default function Blog({ slug }: { slug?: string }) {
  const { lang, t } = useLanguage()
  const posts = getPosts(lang)
  const post = slug ? posts.find((p) => p.slug === slug) : undefined
  const title = post ? post.title : slug ? t.blog.notFound : t.blog.title

  useEffect(() => {
    document.title = `${title}｜Kevin Kai`
    return () => {
      document.title = HOME_TITLE
    }
  }, [title])

  if (slug) {
    return (
      <article className="mx-auto max-w-2xl px-5 pt-28 pb-24 sm:pt-32" lang={post && (post.lang === 'zh' ? 'zh-Hant' : 'en')}>
        <Link
          href={blogHref()}
          className="text-sm text-sakura-600 underline-offset-4 hover:underline"
        >
          ← {t.blog.back}
        </Link>
        <h1 className="mt-6 font-serif-jp text-3xl leading-snug font-bold text-balance text-text sm:text-4xl">
          {title}
        </h1>
        {post && (
          <>
            <p className="mt-4">
              <PostDate date={post.date} lang={lang} />
            </p>
            {/* Rendered at build time from our own Markdown files. */}
            <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
          </>
        )}
      </article>
    )
  }

  return (
    <div className="mx-auto max-w-[74.5rem] px-5 pt-28 pb-24 sm:pt-32">
      <header>
        <p className="font-serif-jp text-xs tracking-[0.25em] text-sakura-600">{t.blog.jp}</p>
        <h1 className="mt-2 font-serif-jp text-3xl font-bold text-text sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted">{t.blog.desc}</p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-12 border-y border-border py-6 text-sm text-text-muted">{t.blog.empty}</p>
      ) : (
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={blogHref(p.slug)}
                className="group grid gap-2 py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline sm:gap-10"
              >
                <PostDate date={p.date} lang={lang} />
                <span className="min-w-0">
                  <span className="block font-serif-jp text-xl font-semibold text-text transition-colors group-hover:text-sakura-600 sm:text-2xl">
                    {p.title}
                  </span>
                  {p.summary && (
                    <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-text-muted">{p.summary}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
