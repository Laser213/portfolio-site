import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function fadeUp(el: HTMLElement, stagger = 0.1) {
  return gsap.from(el.querySelectorAll('[data-animate]'), {
    y: 60,
    opacity: 0,
    duration: 0.9,
    stagger,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  })
}

export function staggerCards(el: HTMLElement) {
  return gsap.from(el.querySelectorAll('[data-card]'), {
    y: 80,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 75%',
      toggleActions: 'play none none none',
    },
  })
}

export function heroReveal(el: HTMLElement) {
  const tl = gsap.timeline()
  const name = el.querySelector<HTMLElement>('[data-hero-line]')
  const heroContent = el.querySelectorAll(
    '[data-hero-sub], [data-hero-cta], .hero-orbit-wrap',
  )
  const nameEdges = el.querySelectorAll<SVGTextElement>('.name-wordmark-edge')
  const nav = document.querySelector('nav')
  const nebulae = document.querySelectorAll('.nebula')
  const orbitDrawings = document.querySelectorAll('.orbit-drawing')
  const grain = document.querySelector('.space-grain')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!name || reducedMotion) return tl

  window.scrollTo({ top: 0, behavior: 'auto' })

  const rect = name.getBoundingClientRect()
  const availableWidth = Math.min(window.innerWidth * 0.82, 760)
  const introScale = Math.max(0.9, Math.min(1.35, availableWidth / rect.width))
  const introX = window.innerWidth / 2 - (rect.left + rect.width / 2)
  const introY = window.innerHeight / 2 - (rect.top + rect.height / 2)

  gsap.set(name, {
    x: introX,
    y: introY,
    scale: introScale,
    transformOrigin: '50% 50%',
    zIndex: 50,
  })
  gsap.set(heroContent, { autoAlpha: 0, y: 24 })
  if (nav) gsap.set(nav, { autoAlpha: 0, y: -16 })
  gsap.set(nebulae, { opacity: 0 })
  gsap.set(orbitDrawings, { opacity: 0 })
  if (grain) gsap.set(grain, { opacity: 0 })

  tl.to(name, {
    x: 0,
    y: 0,
    scale: 1,
    duration: 1.25,
    ease: 'power4.inOut',
  }, 3.32)
    .to(nameEdges, {
      fill: '#f4f1ff',
      stroke: '#ffffff',
      duration: 1.05,
      ease: 'power2.out',
    }, 3.42)
    .to(nebulae, {
      opacity: 0.5,
      duration: 1.8,
      ease: 'power2.out',
    }, 3.18)
    .to(orbitDrawings, {
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
    }, 3.32)
    .to(grain, {
      opacity: 0.035,
      duration: 1.5,
      ease: 'power2.out',
    }, 3.32)
    .to(heroContent, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
    }, 3.72)
    .to(nav, {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, 3.82)
    .set(name, { clearProps: 'transform,zIndex' })
    .set(nebulae, { clearProps: 'opacity' })
    .set(orbitDrawings, { clearProps: 'opacity' })
    .set(grain, { clearProps: 'opacity' })
    .set(heroContent, { clearProps: 'opacity,visibility,transform' })
    .set(nav, { clearProps: 'opacity,visibility,transform' })

  return tl
}
