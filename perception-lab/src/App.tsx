import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Idea from './components/Idea'
import HowItWorks from './components/HowItWorks'
import Frameworks from './components/Frameworks'
import Disciplines from './components/Disciplines'
import Audience from './components/Audience'
import Quiz from './components/Quiz'
import Founder from './components/Founder'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#lab" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <Nav />
        <main>
          <Hero />
          <Idea />
          <HowItWorks />
          <Frameworks />
          <Disciplines />
          <Audience />
          <Quiz />
          <Founder />
          <FinalCta />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
