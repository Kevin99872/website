import type { Post } from '../../vite-plugin-blog'
import type { Lang } from '../i18n/translations'

// To publish a post, add src/content/blog/<slug>.zh.md (and optionally
// <slug>.en.md). See README.md for the front matter.
const files = import.meta.glob<Post | null>('../content/blog/*.md', { eager: true, import: 'default' })

const all = Object.values(files).filter((p): p is Post => p !== null)

/** Posts in the reader's language, newest first; untranslated ones fall back. */
export function getPosts(lang: Lang): Post[] {
  const bySlug = new Map<string, Post>()
  for (const post of all) {
    if (post.lang === lang || !bySlug.has(post.slug)) bySlug.set(post.slug, post)
  }
  return [...bySlug.values()].sort((a, b) => b.date.localeCompare(a.date))
}
