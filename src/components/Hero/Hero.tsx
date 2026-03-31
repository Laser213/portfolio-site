import { useEffect, useRef } from 'react'
import { heroReveal } from '../../utils/animations'
import styles from './Hero.module.css'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = heroReveal(ref.current)
    return () => {
      if ('revert' in ctx) (ctx as gsap.core.Timeline).revert()
    }
  }, [])

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.content}>
        <div className={styles.nameBlock}>
          <div className={styles.lineWrap}>
            <h1 data-hero-line className={styles.firstName}>
              Andrew
            </h1>
          </div>
          <div className={styles.lineWrap}>
            <h1 data-hero-line className={styles.lastName}>
              Pochman
            </h1>
          </div>
        </div>
        <p data-hero-sub className={styles.tagline}>
          Product Designer & Engineer
        </p>
        <p data-hero-sub className={styles.description}>
          I build production platforms that drive real business outcomes. I have
          impacted $25M in revenue, delighted over 100k users, and doubled web
          conversion rates.
        </p>
        <div data-hero-cta className={styles.actions}>
          <a
            href="#work"
            className={styles.cta}
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#work")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className={styles.ctaSecondary}
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
