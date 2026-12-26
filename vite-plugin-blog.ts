import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { marked } from 'marked'
import type { Plugin } from 'vite'

const SITE = 'https://kevinkai.dev'
const BLOG_META = {
  title: '部落格｜Kevin Kai 周于凱',
  description: '周于凱（Kevin Kai）的部落格：開發筆記與作品紀錄。',
}

export interface Post {
  slug: string
  lang: 'zh' | 'en'
  title: string
  date: string
  summary: string
  draft: boolean
  html: string
}

// Posts are named <slug>.<zh|en>.md and start with a `key: value` block
// between two `---` lines. Markdown is rendered here, at build time, so no
// parser is shipped to the browser.
function parsePost(file: string, source: string): Post {
  const name = /^([a-z0-9-]+)\.(zh|en)\.md$/.exec(basename(file))
  if (!name) throw new Error(`Blog post "${file}" must be named <slug>.zh.md or <slug>.en.md`)
  const parts = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source)
  if (!parts) throw new Error(`Blog post "${file}" has no front matter block`)

  const meta: Record<string, string> = {}
  for (const line of parts[1].split(/\r?\n/)) {
    const at = line.indexOf(':')
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim()
  }
  if (!meta.title) throw new Error(`Blog post "${file}" needs a title`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? '')) {
    throw new Error(`Blog post "${file}" needs a date like 2026-12-27`)
  }

  return {
    slug: name[1],
    lang: name[2] as Post['lang'],
    title: meta.title,
    date: meta.date,
    summary: meta.summary ?? '',
    draft: meta.draft === 'true',
    html: marked.parse(parts[2], { async: false }),
  }
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function metaTags(title: string, description: string, path: string, type: string) {
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${SITE}${path}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Kevin Kai" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${SITE}${path}" />
    <meta property="og:image" content="${SITE}/images/og.jpg" />
    <meta name="twitter:card" content="summary_large_image" />`
}

export default function blog(): Plugin {
  let outDir = ''
  let postsDir = ''
  let isBuild = false

  return {
    name: 'blog',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
      postsDir = resolve(config.root, 'src/content/blog')
      isBuild = config.command === 'build'
    },
    transform(code, id) {
      if (!id.endsWith('.md')) return
      const post = parsePost(id, code)
      // Drafts show up in `npm run dev` only.
      return { code: `export default ${JSON.stringify(isBuild && post.draft ? null : post)}`, map: null }
    },
    // Give every blog URL a real HTML file, so links shared elsewhere show the
    // right title and deep links also work on GitHub Pages.
    writeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const block = /<!--meta-->[\s\S]*<!--\/meta-->/
      if (!block.test(template)) throw new Error('index.html is missing its <!--meta--> block')

      const page = (path: string, tags: string) => {
        mkdirSync(join(outDir, path), { recursive: true })
        writeFileSync(join(outDir, path, 'index.html'), template.replace(block, () => tags))
      }

      const posts = readdirSync(postsDir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => parsePost(f, readFileSync(join(postsDir, f), 'utf8')))
        .filter((p) => !p.draft)
      // One page per slug; the Chinese version supplies the preview text.
      const bySlug = new Map<string, Post>()
      for (const p of posts) if (p.lang === 'zh' || !bySlug.has(p.slug)) bySlug.set(p.slug, p)

      page('blog', metaTags(BLOG_META.title, BLOG_META.description, '/blog/', 'website'))
      for (const p of bySlug.values()) {
        page(`blog/${p.slug}`, metaTags(`${p.title}｜Kevin Kai`, p.summary, `/blog/${p.slug}/`, 'article'))
      }

      const urls = ['/', '/blog/', ...[...bySlug.keys()].map((slug) => `/blog/${slug}/`)]
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      )
    },
  }
}
