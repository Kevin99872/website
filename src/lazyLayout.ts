// Laying out a whole page of Chinese text blocks a phone for over a second. On a
// fresh visit index.html therefore sets html.lazy, and sections below the fold
// wait (see .lazy-section in index.css). They are laid out one by one once the
// opening is over and the browser is idle, so their heights are exact before
// anybody jumps to a section.

const root = document.documentElement

/** Lays out every section now: call before scrolling to one. */
export const layOutNow = () => root.classList.remove('lazy')

const whenIdle = (run: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1000 }) : setTimeout(run, 120)

export function layOutWhenIdle() {
  const next = () => {
    if (!root.classList.contains('lazy')) return
    if (root.classList.contains('intro') || root.classList.contains('intro-out')) {
      setTimeout(next, 400)
      return
    }
    const section = document.querySelector<HTMLElement>('.lazy-section:not([data-ready])')
    if (!section) return layOutNow()
    section.dataset.ready = ''
    setTimeout(() => whenIdle(next), 60)
  }
  if (document.readyState === 'complete') whenIdle(next)
  else window.addEventListener('load', () => whenIdle(next), { once: true })
}
