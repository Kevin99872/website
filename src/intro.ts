// Opening animation: a Yoshino cherry grows from a sprout into an old spreading
// tree, blooms, and the camera flies through the blossom into the site.
//
// The shape follows the real tree: a short stout trunk with level bark marks,
// limbs that rise and then arch outward into an umbrella crown about as wide as
// it is tall, drooping twigs, and flowers that open on bare wood, from dark pink
// buds to nearly white. index.html decides whether it runs (html.intro).

const GROW = 3800 // sprout to full bloom
const HOLD = 250
const ZOOM = 2000 // into the blossom
const FADE_AT = GROW + HOLD + 1250 // the site starts to show through
const FADE = 750 // matches the transition in intro.css

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ramp = (v: number, from: number, to: number) => clamp((v - from) / (to - from))
const smooth = (t: number) => t * t * (3 - 2 * t)
const rad = (deg: number) => (deg * Math.PI) / 180

// Seeded, so everybody sees the same, checked tree.
function makeRandom(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const random = makeRandom(20)
const between = (a: number, b: number) => a + (b - a) * random()

// --- the tree -------------------------------------------------------------
// World units: 1 is roughly the height of the tree, y grows downward, and the
// trunk stands at 0,0. Angles are measured from straight up.

const STEPS = 8

interface Branch {
  depth: number
  parent: Branch | null
  at: number // where on the parent it starts, 0–1
  angle: number
  bend: number // change of direction from base to tip
  wobble: number
  length: number
  width: number
  birth: number // age at which it appears, 0–1
  span: number // how long it takes to reach full length
  grown: number
  xs: Float32Array
  ys: Float32Array
}

interface Bloom {
  branch: Branch
  at: number
  dx: number
  dy: number
  size: number
  spin: number
  opens: number
  behind: boolean
  shade: number
  leaf: boolean
}

const branches: Branch[] = []
const blooms: Bloom[] = []

function addBranch(parent: Branch | null, at: number, angle: number, bend: number, length: number, width: number, span: number) {
  const branch: Branch = {
    depth: parent ? parent.depth + 1 : 0,
    parent,
    at,
    angle,
    bend,
    wobble: between(-1, 1),
    length,
    width,
    // Appears once the parent has grown past this point (inverse of grownAt).
    birth: parent ? parent.birth + parent.span * (1 - Math.sqrt(1 - at * 0.96)) : 0,
    span,
    grown: 0,
    xs: new Float32Array(STEPS + 1),
    ys: new Float32Array(STEPS + 1),
  }
  branches.push(branch)
  return branch
}

function growTree() {
  const trunk = addBranch(null, 0, rad(-5), rad(12), 0.27, 0.104, 0.3)
  const limbs: [number, number, number, number][] = [
    // at, angle, bend, length
    [0.66, -58, -24, 0.5],
    [0.74, 52, 30, 0.52],
    [0.88, -30, -34, 0.49],
    [0.96, 22, 34, 0.5],
    [1, -4, 10, 0.44],
  ]
  for (const [at, angle, bend, length] of limbs) {
    const limb = addBranch(trunk, at, rad(angle), rad(bend), length, at === 1 ? 0.056 : 0.052, 0.34)
    for (let i = 0; i < 6; i++) {
      const side = i % 2 ? 1 : -1
      const pos = 0.3 + i * 0.14
      const here = limb.angle + limb.bend * pos
      const bough = addBranch(limb, Math.min(pos, 1), here + side * rad(between(24, 46)), side * rad(between(4, 26)) + Math.sign(here) * rad(12), between(0.19, 0.26) * (1.1 - pos * 0.25), 0.019, 0.26)
      for (let j = 0; j < 4; j++) {
        const s = j % 2 ? 1 : -1
        const p = 0.34 + j * 0.22
        const dir = bough.angle + bough.bend * p
        // Thin wood hangs under its own weight.
        const twig = addBranch(bough, Math.min(p, 1), dir + s * rad(between(22, 48)), Math.sign(dir || s) * rad(between(18, 46)), between(0.1, 0.16), 0.0075, 0.2)
        for (let k = 0; k < 2; k++) {
          const d = twig.angle + twig.bend * 0.6
          addBranch(twig, 0.5 + k * 0.45, d + (k ? 1 : -1) * rad(between(15, 42)), Math.sign(d || 1) * rad(between(20, 50)), between(0.05, 0.085), 0.0035, 0.14)
        }
      }
    }
  }

  for (const branch of branches) {
    if (branch.depth < 2) continue
    const count = branch.depth === 2 ? 6 : branch.depth === 3 ? 6 : 3
    for (let i = 0; i < count; i++) {
      const at = branch.depth === 2 ? between(0.25, 1) : between(0.15, 1)
      blooms.push({
        branch,
        at,
        dx: between(-0.018, 0.018),
        dy: between(-0.02, 0.014),
        size: between(0.062, 0.108),
        spin: between(0, Math.PI * 2),
        opens: between(0.7, 0.9),
        behind: random() < 0.42,
        shade: random(),
        leaf: random() < 0.4,
      })
    }
  }
}

function placeBranches(age: number) {
  // Young trees are narrow and upright; the crown spreads as they get older.
  const spread = lerp(0.42, 1, smooth(ramp(age, 0.2, 0.75)))
  for (const b of branches) {
    const u = ramp(age, b.birth, b.birth + b.span)
    b.grown = 1 - (1 - u) * (1 - u)
    let x = 0
    let y = 0
    if (b.parent) [x, y] = pointOn(b.parent, b.at)
    const step = b.length / STEPS
    b.xs[0] = x
    b.ys[0] = y
    for (let i = 1; i <= STEPS; i++) {
      const t = (i - 0.5) / STEPS
      const angle = (b.angle + b.bend * t) * spread + Math.sin(t * 7 + b.wobble * 5) * 0.13
      x += Math.sin(angle) * step
      y -= Math.cos(angle) * step
      b.xs[i] = x
      b.ys[i] = y
    }
  }
}

function pointOn(b: Branch, at: number): [number, number] {
  const f = clamp(at) * STEPS
  const i = Math.min(Math.floor(f), STEPS - 1)
  return [lerp(b.xs[i], b.xs[i + 1], f - i), lerp(b.ys[i], b.ys[i + 1], f - i)]
}

function widthAt(b: Branch, t: number, age: number) {
  const thick = Math.pow(ramp(age, b.birth, 0.86), b.depth ? 1.5 : 2)
  const flare = b.depth === 0 ? 1 + 0.75 * Math.exp(-t * 9) : 1
  const tip = b.depth === 0 ? 0.74 : 0.3
  return lerp(0.0035, b.width * lerp(1, tip, t) * flare, thick)
}

// --- pictures, drawn once and reused ----------------------------------------

function picture(size: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')!
  c.translate(size / 2, size / 2)
  c.scale(size / 2, size / 2)
  draw(c)
  return canvas
}

/** One flower with five notched petals, radius 1. */
function flower(c: CanvasRenderingContext2D, edge: string, heart: string, detail: boolean) {
  const fill = c.createRadialGradient(0, 0, 0.05, 0, 0, 0.98)
  fill.addColorStop(0, heart)
  fill.addColorStop(0.42, edge)
  fill.addColorStop(1, edge)
  for (let i = 0; i < 5; i++) {
    c.save()
    c.rotate((i * Math.PI * 2) / 5)
    c.beginPath()
    c.moveTo(0, 0)
    c.bezierCurveTo(-0.3, -0.2, -0.58, -0.62, -0.3, -0.92)
    c.quadraticCurveTo(-0.14, -1, 0, -0.84)
    c.quadraticCurveTo(0.14, -1, 0.3, -0.92)
    c.bezierCurveTo(0.58, -0.62, 0.3, -0.2, 0, 0)
    c.fillStyle = fill
    c.fill()
    if (detail) {
      c.strokeStyle = 'rgba(193, 78, 112, 0.16)'
      c.lineWidth = 0.008
      c.stroke()
      for (const v of [-0.14, -0.05, 0.05, 0.14]) {
        c.beginPath()
        c.moveTo(v * 0.4, -0.2)
        c.quadraticCurveTo(v * 1.5, -0.5, v * 1.7, -0.78)
        c.stroke()
      }
    }
    c.restore()
  }
  if (!detail) return
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2
    const r = i % 2 ? 0.3 : 0.4
    c.strokeStyle = 'rgba(214, 120, 148, 0.75)'
    c.lineWidth = 0.011
    c.beginPath()
    c.moveTo(0, 0)
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    c.stroke()
    c.fillStyle = '#e7b45c'
    c.beginPath()
    c.arc(Math.cos(a) * r, Math.sin(a) * r, 0.028, 0, 7)
    c.fill()
  }
  c.fillStyle = '#a9c07a'
  c.beginPath()
  c.arc(0, 0, 0.05, 0, 7)
  c.fill()
}

/** A bunch of small flowers, as seen from a distance. */
function cluster(edge: string, heart: string, shadow: string) {
  return picture(128, (c) => {
    for (let i = 0; i < 26; i++) {
      const a = between(0, Math.PI * 2)
      const r = Math.sqrt(random()) * 0.74
      c.save()
      c.translate(Math.cos(a) * r, Math.sin(a) * r)
      c.rotate(between(0, 6))
      c.scale(0.25, between(0.17, 0.25))
      flower(c, i < 10 ? shadow : edge, heart, false)
      c.restore()
    }
  })
}

// --- drawing ------------------------------------------------------------------

type Rgb = [number, number, number]
const mix = (a: Rgb, b: Rgb, t: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(' ')})`

function play(box: HTMLElement) {
  const canvas = document.createElement('canvas')
  const c = canvas.getContext('2d')
  const root = document.documentElement
  if (!c) return leave()

  const hint = document.createElement('p')
  let lang = navigator.language
  try {
    lang = localStorage.getItem('lang') ?? lang
  } catch {
    // Storage is blocked: the browser language will do.
  }
  hint.textContent = lang.startsWith('zh') ? '點一下跳過' : 'Click to skip'
  box.append(canvas, hint)

  const small = Math.min(innerWidth, innerHeight) < 600
  growTree()
  // A phone shows the crown so small that half the flowers, drawn larger, fill it.
  const flowers = small ? blooms.filter((_, i) => i % 2).map((b) => ({ ...b, size: b.size * 1.28 })) : blooms

  // Pictures are painted one per frame while there is only a sprout to draw.
  const lit: HTMLCanvasElement[] = []
  const shaded: HTMLCanvasElement[] = []
  const near: HTMLCanvasElement[] = []
  const closeUp = (edge: string, heart: string) => near.push(picture(small ? 400 : 560, (k) => flower(k, edge, heart, true)))
  const toPaint = [
    () => lit.push(cluster('#fff3f4', '#f3b6c6', '#f6d3db')),
    () => lit.push(cluster('#fde8ec', '#eda6ba', '#f0c0cc')),
    () => lit.push(cluster('#f8d0da', '#df86a1', '#e29fb3')),
    () => shaded.push(cluster('#e9b3c2', '#cf7c96', '#cf8fa4')),
    () => shaded.push(cluster('#dd9fb2', '#bd6a86', '#bf7c94')),
    () => closeUp('#fdeef1', '#ee9fb5'),
    () => closeUp('#fadde4', '#e487a1'),
    () => closeUp('#fff8f8', '#f4bccb'),
  ]
  const bud = picture(24, (k) => {
    k.fillStyle = '#d2587c'
    k.beginPath()
    k.ellipse(0, 0, 0.55, 0.9, 0, 0, 7)
    k.fill()
  })
  const marks = Array.from({ length: 26 }, () => [between(0.1, 0.95), between(-0.7, 0.45), between(0.18, 0.5)])
  const carpet = Array.from({ length: 190 }, () => {
    const a = between(0, Math.PI * 2)
    const r = Math.sqrt(random())
    return [Math.cos(a) * r * 0.66, 0.035 + Math.sin(a) * r * 0.035, between(0.003, 0.0065)]
  })
  const petals = Array.from({ length: 46 }, () => [between(-0.62, 0.62), between(-0.85, -0.3), between(0.1, 0.22), between(0, 6), between(0.006, 0.011)])
  // Rings of flowers the camera passes on its way in.
  const rings = Array.from({ length: 9 }, () =>
    Array.from({ length: 11 }, (_, i) => ({
      angle: (i / 11) * Math.PI * 2 + between(-0.25, 0.25),
      radius: between(0.3, 0.95),
      size: between(0.24, 0.44),
      spin: between(0, 6),
      tilt: between(0.62, 1),
      kind: Math.floor(between(0, 3)),
    })),
  )

  let width = 0
  let height = 0
  let ratio = 1
  let portrait: HTMLCanvasElement | null = null // the finished tree
  const resize = () => {
    ratio = Math.min(devicePixelRatio || 1, 1.5)
    width = innerWidth
    height = innerHeight
    portrait = null
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
  }
  resize()
  addEventListener('resize', resize)

  function drawBranch(k: CanvasRenderingContext2D, b: Branch, age: number) {
    if (b.grown <= 0) return
    const end = b.grown * STEPS
    const last = Math.ceil(end)
    const px = (i: number) => (i <= end ? b.xs[i] : lerp(b.xs[i - 1], b.xs[i], end - i + 1))
    const py = (i: number) => (i <= end ? b.ys[i] : lerp(b.ys[i - 1], b.ys[i], end - i + 1))

    if (b.depth > 1) {
      k.strokeStyle = b.depth === 2 ? '#3a2729' : '#4a3033'
      k.lineWidth = widthAt(b, 0.35, age)
      k.beginPath()
      k.moveTo(b.xs[0], b.ys[0])
      for (let i = 1; i <= last; i++) k.lineTo(px(i), py(i))
      k.stroke()
      return
    }

    k.fillStyle = '#33221f'
    k.beginPath()
    k.arc(px(last), py(last), widthAt(b, end / STEPS, age) / 2, 0, 7)
    k.fill()
    // Trunk and limbs taper, so they are filled outlines, plus a lit left side.
    for (const [from, to, colour] of [[-1, 1, '#33221f'], [-0.86, -0.15, '#5b403b']] as const) {
      const right: [number, number][] = []
      k.beginPath()
      for (let i = 0; i <= last; i++) {
        const a = Math.max(i - 1, 0)
        const z = Math.min(i + 1, STEPS)
        const dx = b.xs[z] - b.xs[a]
        const dy = b.ys[z] - b.ys[a]
        const long = Math.hypot(dx, dy) || 1
        const half = widthAt(b, i / STEPS, age) / 2
        const nx = (-dy / long) * half
        const ny = (dx / long) * half
        k.lineTo(px(i) - nx * from, py(i) - ny * from)
        right.push([px(i) - nx * to, py(i) - ny * to])
      }
      for (const [x, y] of right.reverse()) k.lineTo(x, y)
      k.closePath()
      k.fillStyle = colour
      k.fill()
    }
  }

  function drawBlooms(k: CanvasRenderingContext2D, age: number, behind: boolean, view: [number, number, number, number]) {
    for (const f of flowers) {
      if (f.behind !== behind || f.at > f.branch.grown) continue
      const [bx, by] = pointOn(f.branch, f.at)
      const x = bx + f.dx
      const y = by + f.dy
      if (x < view[0] || x > view[2] || y < view[1] || y > view[3]) continue

      // Summer leaves on the young tree; they turn and drop before the bloom.
      const leaf = f.leaf ? ramp(age, 0.16, 0.26) * (1 - ramp(age, 0.5, 0.62)) : 0
      if (leaf > 0) {
        const turn = ramp(age, 0.44, 0.54)
        k.globalAlpha = leaf
        k.fillStyle = mix([126, 160, 88], [201, 112, 58], turn)
        k.beginPath()
        k.ellipse(bx, by + ramp(age, 0.52, 0.62) * 0.05, 0.017 * leaf, 0.0075 * leaf, f.spin, 0, 7)
        k.fill()
      }

      const open = ramp(age, f.opens, f.opens + 0.1)
      if (open > 0) {
        const pop = 1 + 1.4 * Math.pow(open - 1, 3) + 0.4 * Math.pow(open - 1, 2)
        const size = f.size * Math.max(pop, 0.15)
        // Sunlight comes from above: the top of the crown is palest.
        const level = clamp((y + 0.84) / 0.5 + (f.shade - 0.5) * 0.8)
        const set = behind ? shaded : lit
        k.globalAlpha = 1
        k.drawImage(set[Math.min(Math.floor(level * set.length), set.length - 1)], x - size / 2, y - size / 2, size, size)
      } else if (age > 0.6) {
        k.globalAlpha = ramp(age, 0.6, 0.68)
        k.drawImage(bud, bx - 0.005, by - 0.002, 0.01, 0.013)
      }
    }
    k.globalAlpha = 1
  }

  function drawTree(k: CanvasRenderingContext2D, age: number, view: [number, number, number, number]) {
    k.lineCap = 'round'
    k.lineJoin = 'round'
    const bloomed = ramp(age, 0.84, 1)
    if (bloomed > 0) {
      k.fillStyle = `rgb(250 214 223 / ${0.75 * bloomed})`
      k.beginPath()
      for (const [x, y, r] of carpet) {
        k.moveTo(x + r, y)
        k.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI * 2)
      }
      k.fill()
    }
    placeBranches(age)
    drawBlooms(k, age, true, view)
    for (let i = branches.length - 1; i >= 0; i--) drawBranch(k, branches[i], age)

    // Cherry bark is ringed with short level marks.
    const trunk = branches[0]
    k.strokeStyle = `rgb(150 112 102 / ${0.7 * ramp(age, 0.55, 0.8)})`
    k.lineWidth = 0.0022
    for (const [at, side, long] of marks) {
      const [x, y] = pointOn(trunk, at)
      const half = widthAt(trunk, at, age) / 2
      k.beginPath()
      k.moveTo(x + side * half, y)
      k.lineTo(x + Math.min(side + long, 0.85) * half, y + 0.002)
      k.stroke()
    }

    // Seed leaves at the tip of the sprout.
    const sprout = ramp(age, 0.02, 0.07) * (1 - ramp(age, 0.16, 0.24))
    if (sprout > 0) {
      const [x, y] = pointOn(trunk, trunk.grown)
      k.fillStyle = '#9dbb6b'
      for (const s of [-1, 1]) {
        k.beginPath()
        k.ellipse(x + s * 0.011 * sprout, y - 0.004, 0.013 * sprout, 0.0058 * sprout, s * -0.5, 0, 7)
        k.fill()
      }
    }

    drawBlooms(k, age, false, view)
  }

  // Once in full bloom the tree no longer changes, so the zoom scales a picture
  // of it instead of drawing every branch and flower again.
  const FRAME = { left: -0.86, top: -1.12, width: 1.72, height: 1.24 }
  function paintPortrait(fit: number) {
    const scale = Math.min(fit * ratio * (small ? 1.6 : 2), 2600 / FRAME.width)
    const image = document.createElement('canvas')
    image.width = Math.ceil(FRAME.width * scale)
    image.height = Math.ceil(FRAME.height * scale)
    const k = image.getContext('2d')!
    k.scale(scale, scale)
    k.translate(-FRAME.left, -FRAME.top)
    drawTree(k, 1, [-9, -9, 9, 9])
    return image
  }

  function drawWorld(k: CanvasRenderingContext2D, time: number, age: number, inward: number) {
    const day = smooth(ramp(age, 0.05, 0.85))

    const sky = k.createLinearGradient(0, 0, 0, height)
    sky.addColorStop(0, mix([20, 14, 24], [70, 62, 98], day))
    sky.addColorStop(0.5, mix([34, 22, 34], [158, 112, 138], day))
    sky.addColorStop(0.82, mix([58, 34, 42], [240, 178, 158], day))
    sky.addColorStop(1, mix([30, 20, 24], [200, 130, 120], day))
    k.fillStyle = sky
    k.fillRect(0, 0, width, height)

    // The camera starts at the sprout, backs away as the tree grows, then dives.
    const fit = Math.min((width * 0.96) / 1.36, (height * 0.76) / 0.95)
    const back = Math.exp(lerp(Math.log(5.5), 0, smooth(ramp(age, 0.02, 0.6))))
    const dive = Math.pow(inward, 1.7)
    const scale = fit * back * Math.exp(dive * Math.log(26))
    const focus = [0.03, -0.66]
    const ease = smooth(ramp(inward, 0, 0.55))
    const ground = height * 0.84
    const fx = lerp(width / 2 + focus[0] * fit * back, width / 2, ease)
    const fy = lerp(ground + focus[1] * fit * back, height / 2, ease)
    const ox = inward > 0 ? fx - focus[0] * scale : width / 2
    const oy = inward > 0 ? fy - focus[1] * scale : ground

    k.save()
    k.translate(ox, oy)
    k.scale(scale, scale)
    const view: [number, number, number, number] = [-ox / scale - 0.1, -oy / scale - 0.1, (width - ox) / scale + 0.1, (height - oy) / scale + 0.1]

    k.fillStyle = mix([26, 19, 22], [74, 56, 62], day)
    k.beginPath()
    k.ellipse(0, 3.01, 7, 3.01, 0, 0, 7)
    k.fill()
    if (age < 1) drawTree(k, age, view)
    else k.drawImage((portrait ??= paintPortrait(fit)), FRAME.left, FRAME.top, FRAME.width, FRAME.height)

    const bloomed = ramp(age, 0.84, 1)
    if (bloomed > 0) {
      const t = (time - GROW * 0.84) / 1000
      for (const [x, y, speed, phase, size] of petals) {
        const fallen = y + t * speed
        if (fallen > 0.05) continue
        k.save()
        k.translate(x + Math.sin(t * 1.6 + phase) * 0.03 + t * 0.03, fallen)
        k.rotate(t * 1.4 + phase)
        k.fillStyle = `rgb(252 222 229 / ${bloomed})`
        k.beginPath()
        k.ellipse(0, 0, size, size * 0.55, 0, 0, 7)
        k.fill()
        k.restore()
      }
    }
    k.restore()
  }

  function draw(time: number) {
    const k = c!
    const age = ramp(time, 0, GROW)
    const inward = ramp(time, GROW + HOLD, GROW + HOLD + ZOOM)
    k.setTransform(ratio, 0, 0, ratio, 0, 0)

    // Inside the crown: keep flying past rings of flowers.
    const inside = smooth(ramp(inward, 0.3, 0.62))
    if (inside < 1) drawWorld(k, time, age, inward)
    if (inside > 0) {
      const haze = k.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.hypot(width, height) / 2)
      haze.addColorStop(0, `rgb(255 240 242 / ${inside})`)
      haze.addColorStop(1, `rgb(226 150 172 / ${inside})`)
      k.fillStyle = haze
      k.fillRect(0, 0, width, height)
      const reach = Math.hypot(width, height) / 2
      // Keeps its pace to the end, so the zoom never seems to stop.
      const travel = ramp(time, GROW + HOLD + ZOOM * 0.3, GROW + HOLD + ZOOM) * 5.2
      for (let i = rings.length - 1; i >= 0; i--) {
        const z = travel - i * 0.62 + 1.1
        if (z <= 0 || z > 4.2) continue
        const grow = 0.16 * Math.pow(2.5, z)
        k.globalAlpha = inside * ramp(z, 0, 0.6) * (1 - ramp(z, 3.4, 4.2))
        for (const f of rings[i]) {
          const size = f.size * grow * reach
          const x = width / 2 + Math.cos(f.angle + z * 0.05) * f.radius * grow * reach
          const y = height / 2 + Math.sin(f.angle + z * 0.05) * f.radius * grow * reach
          if (x < -size || x > width + size || y < -size || y > height + size) continue
          k.save()
          k.translate(x, y)
          k.rotate(f.spin + z * 0.12)
          k.scale(1, f.tilt)
          k.drawImage(near[f.kind], -size, -size, size * 2, size * 2)
          k.restore()
        }
      }
      k.globalAlpha = 1
    }
  }

  // `?intro=2400` freezes one moment, for checking the picture (dev only).
  if (import.meta.env.DEV) {
    const still = new URLSearchParams(location.search).get('intro')
    if (still) {
      clearTimeout(window.introTimer)
      for (const paint of toPaint) paint()
      draw(Number(still))
      return
    }
  }

  let time = 0
  let last = 0
  let leaving = false
  let frame = 0

  function leave() {
    if (leaving) return
    leaving = true
    clearTimeout(window.introTimer)
    removeEventListener('pointerdown', leave)
    removeEventListener('keydown', leave)
    root.classList.replace('intro', 'intro-out')
    setTimeout(() => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      box.replaceChildren()
    }, FADE)
    // By now the hero text has finished arriving too.
    setTimeout(() => root.classList.remove('intro-out'), 2000)
  }

  function tick(now: number) {
    // A busy moment pauses the growth instead of skipping part of it.
    if (last) time += Math.min(now - last, 50)
    last = now
    toPaint.shift()?.()
    draw(time)
    hint.hidden = time > GROW + HOLD
    if (time >= FADE_AT) leave()
    frame = requestAnimationFrame(tick)
  }

  addEventListener('pointerdown', leave)
  addEventListener('keydown', leave)

  // Let the page finish its own start-up work behind the cover first.
  function begin() {
    clearTimeout(latest)
    removeEventListener('load', begin)
    clearTimeout(window.introTimer)
    if (!leaving) frame = requestAnimationFrame(tick)
  }
  const latest = setTimeout(begin, 1500)
  if (document.readyState === 'complete') begin()
  else addEventListener('load', begin)
}

declare global {
  interface Window {
    /** Set in index.html: uncovers the page if this file never runs. */
    introTimer?: number
  }
}

const box = document.getElementById('intro')
if (box && document.documentElement.classList.contains('intro')) play(box)
