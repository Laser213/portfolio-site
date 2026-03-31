import { useEffect, useRef } from 'react'
import { caseStudies } from '../../data/caseStudies'
import CaseStudyCard from './CaseStudyCard'
import { staggerCards } from '../../utils/animations'
import styles from './CaseStudies.module.css'

export default function CaseStudies() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const tween = staggerCards(ref.current)
    return () => {
      if (tween && 'revert' in tween) tween.revert()
    }
  }, [])

  return (
    <section id="work" ref={ref} className={`${styles.section} section`}>
      <div className="container">
        <span className="label" data-animate>Selected Work</span>
        <h2 className={styles.heading} data-animate>
          Things I've Built
        </h2>
        <div className={styles.grid}>
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  )
}
