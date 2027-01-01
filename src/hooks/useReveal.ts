import { useEffect } from 'react'

// Elements animated in src/motion.css when they scroll into view.
const SELECTOR = '.reveal, .wipe, .draw-top, .draw-bottom, .draw-rows > *'
const STAGGER_MS = 70

/** Marks elements with `data-in` once visible, including ones added later. */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('motion')) return

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            const el = target as HTMLElement
            el.style.setProperty('--wait', `${Math.min(i, 8) * STAGGER_MS}ms`)
            el.dataset.in = ''
            io.unobserve(el)
          })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const watch = (node: Element) => {
      if (node.matches(SELECTOR)) io.observe(node)
      node.querySelectorAll(SELECTOR).forEach((el) => io.observe(el))
    }

    watch(document.body)
    // Blog pages, "show all" rows and the GitHub list arrive after this runs.
    const added = new MutationObserver((records) => {
      for (const { addedNodes } of records) {
        addedNodes.forEach((node) => node instanceof Element && watch(node))
      }
    })
    added.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      added.disconnect()
    }
  }, [])
}
