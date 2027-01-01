import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { layOutNow } from './lazyLayout'

const BASE = import.meta.env.BASE_URL

export type Route = { page: 'home' } | { page: 'blog' } | { page: 'post'; slug: string }

export const sectionHref = (id: string) => (id === 'home' ? BASE : `${BASE}#${id}`)
export const blogHref = (slug?: string) => (slug ? `${BASE}blog/${slug}/` : `${BASE}blog/`)

function parseRoute(pathname: string): Route {
  const path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : ''
  const [first, slug] = path.split('/')
  if (first !== 'blog') return { page: 'home' }
  return slug ? { page: 'post', slug } : { page: 'blog' }
}

const listeners = new Set<() => void>()
function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

// True when the page about to render should set its own scroll position: the
// first load and link clicks, but not back/forward, which the browser restores.
let scrollOnRender = true

function scrollToHash(behavior: ScrollBehavior) {
  layOutNow()
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (target) target.scrollIntoView({ behavior })
  else window.scrollTo({ top: 0, behavior })
}

function navigate(href: string) {
  const url = new URL(href, location.href)
  const samePage = url.pathname === location.pathname
  if (url.href !== location.href) history.pushState(null, '', url)
  if (samePage) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollToHash(reduced ? 'instant' : 'smooth')
    return
  }
  scrollOnRender = true
  listeners.forEach((listener) => listener())
}

export function useRoute(): Route {
  const pathname = useSyncExternalStore(subscribe, () => location.pathname)

  useEffect(() => {
    if (!scrollOnRender) return
    scrollOnRender = false
    if (location.hash || window.scrollY > 0) scrollToHash('instant')
  }, [pathname])

  return parseRoute(pathname)
}

/** Internal link: swaps the page without a reload, so the music keeps playing. */
export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handleClick} {...rest} />
}
