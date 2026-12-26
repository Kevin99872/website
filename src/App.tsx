import { lazy, Suspense } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import { useRoute } from './router'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import CV from './components/CV'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MusicPlayer from './components/MusicPlayer'

const Blog = lazy(() => import('./components/Blog'))

export default function App() {
  const route = useRoute()

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Nav onHome={route.page === 'home'} />
        {route.page === 'home' ? (
          <main>
            <Hero />
            <About />
            <CV />
            <Experience />
            <Skills />
            <Portfolio />
            <Contact />
          </main>
        ) : (
          <main className="min-h-svh">
            <Suspense fallback={null}>
              <Blog slug={route.page === 'post' ? route.slug : undefined} />
            </Suspense>
          </main>
        )}
        <Footer />
        <MusicPlayer />
      </LanguageProvider>
    </ThemeProvider>
  )
}
