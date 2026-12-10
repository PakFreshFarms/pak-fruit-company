import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { MobileBar } from './components/MobileBar'
import Home from './pages/Home'

const RvPark = lazy(() => import('./pages/RvPark'))
const Rooms = lazy(() => import('./pages/Rooms'))
const Experience = lazy(() => import('./pages/Experience'))
const About = lazy(() => import('./pages/About'))
const Faq = lazy(() => import('./pages/Faq'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const titles: Record<string, string> = {
  '/': 'Denali RV Park & Motel | Your gateway to Denali National Park',
  '/rv-park': 'RV Park | Denali RV Park & Motel',
  '/motel-rooms': 'Motel Rooms | Denali RV Park & Motel',
  '/experience-denali': 'Experience Denali | Denali RV Park & Motel',
  '/about': 'About Us | Denali RV Park & Motel',
  '/faq': 'FAQ | Denali RV Park & Motel',
  '/contact': 'Contact | Denali RV Park & Motel',
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = titles[pathname] ?? 'Denali RV Park & Motel'
    if (hash) {
      // Wait for the lazy page to render before jumping to the anchor
      const t = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 350)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <a href="#main" className="sr-only z-[70] rounded-full bg-amber-500 px-4 py-2 font-semibold text-forest-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense fallback={<div className="min-h-screen bg-forest-950" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rv-park" element={<RvPark />} />
            <Route path="/motel-rooms" element={<Rooms />} />
            <Route path="/experience-denali" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <div className="bg-forest-950 pb-[4.75rem] md:pb-0">
        <Footer />
      </div>
      <MobileBar />
    </MotionConfig>
  )
}
