// Builds small web fonts that hold only the characters this site uses, so a
// visit downloads a handful of files instead of 200+ Google Fonts slices.
//
//   npm run fonts            fetch new subsets (needs internet)
//   node scripts/fonts.mjs --check   warn about characters not covered yet
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT = join(ROOT, 'src/assets/fonts')
const CSS = join(ROOT, 'src/fonts.css')

// Each Japanese font is paired with a Traditional Chinese one that supplies
// only the characters it lacks.
const STACKS = [
  { families: ['Zen Kaku Gothic New', 'Noto Sans TC'], weights: [400, 500] },
  { families: ['Shippori Mincho', 'Noto Serif TC'], weights: [400, 700] },
]

const MODERN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'

function readChars(...dirs) {
  const chars = new Set()
  for (const dir of dirs) {
    for (const file of readdirSync(join(ROOT, dir))) {
      if (!/\.(tsx?|md)$/.test(file)) continue
      for (const c of readFileSync(join(ROOT, dir, file), 'utf8')) if (c.codePointAt(0) > 126) chars.add(c)
    }
  }
  return chars
}

// Characters found only in blog posts go in separate files, which browsers
// fetch when a post is open.
function groups() {
  const site = readChars('src', 'src/i18n', 'src/data', 'src/components')
  const blog = new Set([...readChars('src/content/blog')].filter((c) => !site.has(c)))
  for (let code = 32; code < 127; code++) site.add(String.fromCharCode(code))
  return { site, blog }
}

const hex = (c) => c.codePointAt(0).toString(16).toUpperCase()

function unicodeRange(chars) {
  const codes = chars.map((c) => c.codePointAt(0)).sort((a, b) => a - b)
  const out = []
  for (let i = 0; i < codes.length; i++) {
    const start = codes[i]
    while (codes[i + 1] === codes[i] + 1) i++
    out.push(start === codes[i] ? `U+${start.toString(16)}` : `U+${start.toString(16)}-${codes[i].toString(16)}`)
  }
  return out.join(',')
}

async function get(url, agent) {
  const res = await fetch(url, { headers: agent ? { 'User-Agent': agent } : {} })
  if (!res.ok) throw new Error(`${res.status} from ${url.slice(0, 120)}`)
  return res
}

// Without a modern browser's User-Agent, Google Fonts answers with TTF.
async function fetchFont(family, weight, chars, agent) {
  const text = encodeURIComponent(chars.join(''))
  const css = await (
    await get(`https://fonts.googleapis.com/css2?family=${family.replaceAll(' ', '+')}:wght@${weight}&text=${text}`, agent)
  ).text()
  const urls = [...css.matchAll(/url\((.*?)\)/g)].map((m) => m[1])
  if (urls.length !== 1) throw new Error(`Expected one file for ${family} ${weight}, got ${urls.length}`)
  return Buffer.from(await (await get(urls[0], agent)).arrayBuffer())
}

/** Code points a TTF really has glyphs for (cmap formats 4 and 12). */
function coverage(ttf) {
  const found = new Set()
  const tables = ttf.readUInt16BE(4)
  let cmap = 0
  for (let i = 0; i < tables; i++) {
    if (ttf.toString('latin1', 12 + i * 16, 16 + i * 16) === 'cmap') cmap = ttf.readUInt32BE(20 + i * 16)
  }
  if (!cmap) throw new Error('Font has no cmap table')
  for (let i = 0; i < ttf.readUInt16BE(cmap + 2); i++) {
    const at = cmap + ttf.readUInt32BE(cmap + 8 + i * 8)
    const format = ttf.readUInt16BE(at)
    if (format === 12) {
      for (let g = 0; g < ttf.readUInt32BE(at + 12); g++) {
        const end = ttf.readUInt32BE(at + 20 + g * 12)
        for (let c = ttf.readUInt32BE(at + 16 + g * 12); c <= end; c++) found.add(c)
      }
    } else if (format === 4) {
      const segX2 = ttf.readUInt16BE(at + 6)
      for (let s = 0; s < segX2; s += 2) {
        const end = ttf.readUInt16BE(at + 14 + s)
        const start = ttf.readUInt16BE(at + 16 + segX2 + s)
        const delta = ttf.readUInt16BE(at + 16 + segX2 * 2 + s)
        const offsetAt = at + 16 + segX2 * 3 + s
        const offset = ttf.readUInt16BE(offsetAt)
        for (let c = start; c <= end && c < 0xffff; c++) {
          const glyph = offset ? ttf.readUInt16BE(offsetAt + offset + (c - start) * 2) : (c + delta) & 0xffff
          if (glyph) found.add(c)
        }
      }
    }
  }
  return found
}

async function build() {
  const faces = []
  const files = []
  const missing = new Set()

  for (const [group, set] of Object.entries(groups())) {
    for (const { families, weights } of STACKS) {
      let rest = [...set].sort()
      for (const family of families) {
        if (rest.length === 0) break
        const has = coverage(await fetchFont(family, weights[0], rest))
        const covered = rest.filter((c) => has.has(c.codePointAt(0)))
        rest = rest.filter((c) => !has.has(c.codePointAt(0)))
        if (covered.length === 0) continue
        for (const weight of weights) {
          const name = `${family.toLowerCase().replaceAll(' ', '-')}-${weight}-${group}.woff2`
          files.push([name, await fetchFont(family, weight, covered, MODERN)])
          faces.push(`@font-face {
  font-family: "${family}";
  font-weight: ${weight};
  font-display: swap;
  src: url("./assets/fonts/${name}") format("woff2");
  unicode-range: ${unicodeRange(covered)};
}`)
        }
      }
      rest.forEach((c) => missing.add(c))
    }
  }

  // Everything downloaded, so it is safe to replace the old files.
  rmSync(OUT, { recursive: true, force: true })
  mkdirSync(OUT, { recursive: true })
  for (const [name, data] of files) writeFileSync(join(OUT, name), data)
  writeFileSync(
    CSS,
    `/* Generated by scripts/fonts.mjs (npm run fonts). Do not edit. */\n/* no-glyph: ${[...missing].map(hex).join(' ')} */\n${faces.join('\n')}\n`,
  )
  const total = files.reduce((sum, [, data]) => sum + data.length, 0)
  console.log(`Wrote ${files.length} font files, ${Math.round(total / 1024)} KB in total.`)
}

function check() {
  const css = readFileSync(CSS, 'utf8')
  const known = new Set((/no-glyph: ([^*]*)/.exec(css)?.[1] ?? '').trim().split(/\s+/).map((h) => parseInt(h, 16)))
  for (const [, from, to] of css.matchAll(/U\+([0-9a-f]+)(?:-([0-9a-f]+))?/gi)) {
    for (let c = parseInt(from, 16); c <= parseInt(to ?? from, 16); c++) known.add(c)
  }
  const { site, blog } = groups()
  const unknown = [...site, ...blog].filter((c) => !known.has(c.codePointAt(0)))
  // They still show, in a system font, so this is not worth failing a deploy.
  if (unknown.length) console.warn(`\n⚠ New characters without a web font: ${unknown.join('')}\n  Run "npm run fonts" and commit the result.\n`)
}

if (process.argv.includes('--check')) check()
else await build()
