import { useEffect, useRef } from 'react'
import { caseStudies } from '../../data/caseStudies'
import CaseStudyCard from './CaseStudyCard'
import { staggerCards } from '../../utils/animations'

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
    <section id="work" ref={ref} className="section-shell">
      <div className="mx-auto max-w-6xl px-5 md:px-10 lg:px-12">
        <div className="section-heading" data-animate>
          <div>
            <h2 className="section-title">Built to move<br />the needle.</h2>
          </div>
          <p className="section-intro">
            Product strategy, systems thinking, and production code in one practice.
          </p>
        </div>
        <div className="project-grid">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  )
}
