import { useLanguage } from '../contexts/LanguageContext'
import Typewriter from './Typewriter'

export default function Hero() {
  const { t, lang } = useLanguage()

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg"
    >
      {/* public/images/hero-bg.jpg — falls back to a sakura gradient if missing */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            `url('${import.meta.env.BASE_URL}images/hero-bg.jpg'), radial-gradient(circle at 30% 20%, var(--color-sakura-100), transparent 55%), radial-gradient(circle at 75% 70%, var(--color-sakura-200), transparent 50%), linear-gradient(180deg, var(--color-bg-soft), var(--color-bg))`,
        }}
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-bg" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center rounded-[2rem] border border-white/15 bg-black/25 px-8 py-12 text-center shadow-2xl backdrop-blur-sm sm:px-16 sm:py-16">
        <span className="mb-3 font-serif-jp text-sm tracking-[0.3em] text-sakura-200">
          {t.hero.greeting}
        </span>
        <p className="mb-6 text-xs tracking-[0.25em] text-white/50">
          {t.hero.name} · {t.hero.nameEn}
        </p>

        <h1 className="max-w-2xl font-serif-jp text-3xl font-bold leading-snug text-white text-shadow-glow sm:text-5xl">
          {t.hero.introPrefix}{' '}
          <span className="text-sakura-300">
            <Typewriter key={lang} words={t.hero.roles} />
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
          {t.hero.tagline}
        </p>

        <button
          onClick={() =>
            document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="mt-10 rounded-full bg-sakura-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sakura-500/30 transition-transform hover:-translate-y-0.5 hover:bg-sakura-600"
        >
          {t.hero.cta}
        </button>
      </div>

      <button
        onClick={scrollToNext}
        aria-label={t.hero.scrollHint}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/70"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
        </svg>
      </button>
    </section>
  )
}
