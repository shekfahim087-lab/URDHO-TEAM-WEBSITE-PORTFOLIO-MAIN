import { lazy, Suspense, useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import { LanguageProvider, useLang } from './context/LanguageContext'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import WhatsAppFab from './components/WhatsAppFab'
import Hero from './sections/Hero'
import About from './sections/About'
import Team from './sections/Team'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Skills from './sections/Skills'
import Innovation from './sections/Innovation'
import Contact from './sections/Contact'

const Story = lazy(() => import('./sections/Story'))

function Site() {
  const [loaded, setLoaded] = useState(false)
  const { lang } = useLang()
  const { scrollYProgress } = useScroll()
  const done = useCallback(() => setLoaded(true), [])
  return (
    <>
      <AnimatePresence>{!loaded && <Preloader onDone={done} />}</AnimatePresence>
      {loaded && (
        <div className={`site lang-${lang}`}>
          <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
          <Navbar />
          <main>
            <Hero /><Suspense fallback={null}><Story /></Suspense><About /><Team /><Projects /><Services /><Skills /><Innovation /><Contact />
          </main>
          <Footer />
          <BackToTop />
          <WhatsAppFab />
        </div>
      )}
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider><Site /></LanguageProvider>
    </MotionConfig>
  )
}
