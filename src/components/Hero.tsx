import { useLanguage } from '../contexts/LanguageContext'
import SakuraPetals from './SakuraPetals'
import Typewriter from './Typewriter'

export default function Hero() {
  const { t, lang } = useLanguage()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#1c1417]">
      {/* public/images/hero-bg.jpg */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/hero-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
      <SakuraPetals />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:pb-24">
        <p className="font-serif-jp text-xs tracking-[0.3em] text-[#f0c3cf]">{t.hero.greeting}</p>
        <h1 className="mt-4 font-serif-jp text-5xl font-bold leading-tight text-white sm:text-7xl">
          {t.hero.name}
          <span className="mt-1 block text-lg font-normal tracking-wide text-white/70 sm:ml-4 sm:mt-0 sm:inline sm:text-2xl">
            {t.hero.nameEn}
          </span>
        </h1>

        <p className="mt-6 min-h-[3.5rem] text-base text-white/90 sm:min-h-0 sm:text-lg">
          {t.hero.introPrefix}{' '}
          <span className="font-medium text-[#f0c3cf]">
            <Typewriter key={lang} words={t.hero.roles} />
          </span>
        </p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">{t.hero.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => scrollTo('portfolio')}
            className="btn bg-white text-[#2d2226] hover:bg-[#f6dfe5]"
          >
            {t.hero.cta}
          </button>
          <button
            onClick={() => scrollTo('cv')}
            className="btn border-white/40 text-white hover:border-white hover:bg-white/10"
          >
            {t.cv.viewCta}
          </button>
        </div>
      </div>
    </section>
  )
}
