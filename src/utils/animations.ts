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
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

  tl.from(el.querySelectorAll('[data-hero-line]'), {
    y: 120,
    opacity: 0,
    duration: 1.2,
    stagger: 0.12,
  })
    .from(
      el.querySelectorAll('[data-hero-sub]'),
      { y: 40, opacity: 0, duration: 0.8 },
      '-=0.5',
    )
    .from(
      el.querySelectorAll('[data-hero-cta]'),
      { y: 30, opacity: 0, duration: 0.6 },
      '-=0.3',
    )

  return tl
}
