import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import CaseStudies from './components/CaseStudies/CaseStudies'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import SpaceBackdrop from './components/Ambience/SpaceBackdrop'
import CursorGlow from './components/CursorGlow/CursorGlow'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [])

  return (
    <>
      <SpaceBackdrop />
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <CaseStudies />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
