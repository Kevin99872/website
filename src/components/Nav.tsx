import { useEffect, useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useLanguage } from '../contexts/LanguageContext'
import Logo from './Logo'

const SECTIONS = ['home', 'about', 'cv', 'experience', 'skills', 'portfolio', 'contact'] as const

export default function Nav() {
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/85 shadow-[0_2px_20px_-4px_hsl(var(--shadow-color)/0.3)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <button
          onClick={() => handleNavClick('home')}
          aria-label="Kevin Kai — home"
          className="group flex items-center gap-2 font-serif-jp text-lg font-semibold tracking-wide text-sakura-600 dark:text-sakura-500"
        >
          <Logo className="h-7 w-7 shrink-0 transition-transform duration-500 ease-out group-hover:rotate-[72deg] group-hover:scale-110" />
          Kevin Kai
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <button
                onClick={() => handleNavClick(id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === id
                    ? 'bg-sakura-100 text-sakura-700 dark:bg-sakura-100 dark:text-sakura-700'
                    : 'text-text-muted hover:bg-sakura-50 hover:text-sakura-600'
                }`}
              >
                {t.nav[id]}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-text-muted transition-colors hover:border-sakura-300 hover:text-sakura-600"
          >
            {lang === 'zh' ? '中 / EN' : 'EN / 中'}
          </button>

          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.theme.toggleToLight : t.theme.toggleToDark}
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-text-muted transition-colors hover:border-sakura-300 hover:text-sakura-600"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4.5 w-4.5">
                <circle cx="12" cy="12" r="4.5" />
                <path strokeLinecap="round" d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5">
                <path d="M20.5 14.5a8.5 8.5 0 1 1-9-13 7 7 0 0 0 9 13Z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-text-muted lg:hidden"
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
        <ul className="flex flex-col gap-1 border-t border-border bg-surface px-5 py-3 lg:hidden">
          {SECTIONS.map((id) => (
            <li key={id}>
              <button
                onClick={() => handleNavClick(id)}
                className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  active === id ? 'bg-sakura-100 text-sakura-700' : 'text-text-muted'
                }`}
              >
                {t.nav[id]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
