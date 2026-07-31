import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { heroReveal } from '../../utils/animations'
import ShaderBackground from './ShaderBackground'
import NameTrace from './NameTrace'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => heroReveal(ref.current!), ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="hero-section relative min-h-screen flex items-center overflow-hidden pt-28 pb-16">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] items-center gap-16 lg:gap-24">
        <div className="relative">
          <div className="hero-name">
            <NameTrace />
          </div>
          <p data-hero-sub className="hero-role">
            Product Designer <span aria-hidden="true">×</span> Engineer
          </p>
          <p data-hero-sub className="hero-copy">
            I build production platforms that drive real business outcomes. I have
            impacted $25M in revenue, delighted thousands of users, and doubled web
            conversion rates.
          </p>
          <div data-hero-cta className="flex gap-3 flex-wrap">
            <a
              href="#work"
              className="button-primary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View work
            </a>
            <a
              href="#contact"
              className="button-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact me
            </a>
          </div>
        </div>
        <div className="hero-orbit-wrap" aria-label="Animated generative artwork">
          <svg className="hero-orbit-line" viewBox="0 0 600 600" aria-hidden="true">
            <path d="M79 360C29 211 143 65 305 60c167-5 291 144 242 300-43 137-194 217-332 168C79 480 15 324 72 190" />
            <path d="M137 139c100-92 262-91 359 5" />
            <circle cx="520" cy="164" r="6" />
          </svg>
          <div className="hero-planet">
            <ShaderBackground />
            <div className="hero-planet-shine" />
          </div>
        </div>
      </div>
    </section>
  );
}
