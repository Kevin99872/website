import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import SakuraPetals from './components/SakuraPetals'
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

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SakuraPetals />
        <Nav />
        <main>
          <Hero />
          <About />
          <CV />
          <Experience />
          <Skills />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
        <MusicPlayer />
      </LanguageProvider>
    </ThemeProvider>
  )
}
