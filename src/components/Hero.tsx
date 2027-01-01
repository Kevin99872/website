import type { CSSProperties } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { Link, sectionHref } from '../router'
import SakuraPetals from './SakuraPetals'
import Typewriter from './Typewriter'

// Order in which the text appears after the opening animation (src/intro.css).
const rise = (i: number) => ({ '--i': i }) as CSSProperties

export default function Hero() {
  const { t, lang } = useLanguage()
  const images = `${import.meta.env.BASE_URL}images/`

  return (
    <section id="home" className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#1c1417]">
      {/* index.html preloads these two files; keep the media queries in step. */}
      <picture>
        <source media="(max-width: 640px) and (orientation: portrait)" srcSet={`${images}hero-portrait.webp`} />
        <img
          src={`${images}hero.webp`}
          alt=""
          width={1920}
          height={1027}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
      {/* Keeps the navigation readable over the bright blossoms. */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 to-transparent" />
      <SakuraPetals />

      <div className="relative z-10 mx-auto w-full max-w-[74.5rem] px-5 pb-20 pt-28 sm:pb-24">
        <p style={rise(0)} className="hero-rise font-serif-jp text-xs tracking-[0.3em] text-[#f0c3cf]">{t.hero.greeting}</p>
        <h1 style={rise(1)} className="hero-rise mt-4 font-serif-jp text-5xl font-bold leading-tight text-white sm:text-7xl">
          {t.hero.name}
          <span className="mt-1 block text-lg font-normal tracking-wide text-white/70 sm:ml-4 sm:mt-0 sm:inline sm:text-2xl">
            {t.hero.nameEn}
          </span>
        </h1>

        <p style={rise(2)} className="hero-rise mt-6 min-h-[3.5rem] text-base text-white/90 sm:min-h-0 sm:text-lg">
          {t.hero.introPrefix}{' '}
          <span className="font-medium text-[#f0c3cf]">
            <Typewriter key={lang} words={t.hero.roles} />
          </span>
        </p>
        <p style={rise(3)} className="hero-rise mt-2 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">{t.hero.tagline}</p>

        <div style={rise(4)} className="hero-rise mt-8 flex flex-wrap gap-3">
          <Link
            href={sectionHref('portfolio')}
            className="btn bg-white text-[#2d2226] hover:bg-[#f6dfe5]"
          >
            {t.hero.cta}
          </Link>
          <Link
            href={sectionHref('cv')}
            className="btn border-white/40 text-white hover:border-white hover:bg-white/10"
          >
            {t.cv.viewCta}
          </Link>
        </div>
      </div>
    </section>
  )
}
