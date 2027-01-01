import { useEffect, useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useLanguage } from '../contexts/LanguageContext'
import { blogHref, Link, sectionHref } from '../router'
import Logo from './Logo'

const SECTIONS = ['home', 'about', 'portfolio', 'experience', 'skills', 'cv', 'contact'] as const
const ITEMS = [...SECTIONS, 'blog'] as const

const itemHref = (id: (typeof ITEMS)[number]) => (id === 'blog' ? blogHref() : sectionHref(id))

export default function Nav({ onHome }: { onHome: boolean }) {
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState<string>('home')
  const active = onHome ? section : 'blog'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!onHome) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [onHome])

  const close = () => setOpen(false)

  // Over the hero photo the bar is transparent with light text.
  const overHero = onHome && !scrolled && !open
  const control = `rounded-md border px-2.5 text-xs font-medium transition-colors ${
    overHero
      ? 'border-white/30 text-white hover:border-white'
      : 'border-border text-text-muted hover:border-sakura-500 hover:text-sakura-600'
  }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        overHero ? 'border-transparent bg-transparent' : 'border-border bg-bg/95 backdrop-blur-sm'
      }`}
    >
      <div className="progress-line" aria-hidden="true" />
      <nav className="mx-auto flex h-14 max-w-[74.5rem] items-center justify-between px-5">
        <Link
          href={sectionHref('home')}
          onClick={close}
          aria-label="Kevin Kai — home"
          className={`flex items-center gap-2.5 font-serif-jp text-base font-semibold tracking-wide ${
            overHero ? 'text-white' : 'text-text'
          }`}
        >
          <Logo className="h-7 w-7 shrink-0" />
          Kevin Kai
        </Link>

        <ul className="hidden h-full items-stretch gap-6 lg:flex">
          {ITEMS.map((id) => (
            <li key={id} className="flex">
              <Link
                href={itemHref(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`relative flex items-center pt-0.5 text-sm transition-colors ${
                  overHero
                    ? active === id
                      ? 'text-white'
                      : 'text-white/75 hover:text-white'
                    : active === id
                      ? 'text-text'
                      : 'text-text-muted hover:text-text'
                }`}
              >
                {t.nav[id]}
                <span className={`nav-line absolute inset-x-0 bottom-0 h-0.5 ${overHero ? 'bg-white' : 'bg-sakura-600'}`} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={toggleLang} aria-label={lang === 'zh' ? 'EN: switch to English' : '中文：切換為中文'} className={`h-8 ${control}`}>
            {lang === 'zh' ? 'EN' : '中文'}
          </button>

          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.theme.toggleToLight : t.theme.toggleToDark}
            className={`grid h-8 w-8 place-items-center !px-0 ${control}`}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <circle cx="12" cy="12" r="4.5" />
                <path strokeLinecap="round" d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M20.5 14.5a8.5 8.5 0 1 1-9-13 7 7 0 0 0 9 13Z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className={`grid h-8 w-8 place-items-center !px-0 lg:hidden ${control}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col border-t border-border bg-bg px-5 py-2 lg:hidden">
          {ITEMS.map((id) => (
            <li key={id}>
              <Link
                href={itemHref(id)}
                onClick={close}
                aria-current={active === id ? 'true' : undefined}
                className={`block w-full border-l-2 px-3 py-2.5 text-left text-sm ${
                  active === id ? 'border-sakura-600 text-text' : 'border-transparent text-text-muted'
                }`}
              >
                {t.nav[id]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
