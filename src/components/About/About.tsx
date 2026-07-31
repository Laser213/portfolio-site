import { useEffect, useRef } from 'react'
import { fadeUp } from '../../utils/animations'

const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js',
  'PostgreSQL', 'Supabase', 'Convex', 'Python',
  'GSAP', 'Webflow', 'OAuth/OIDC', 'REST APIs',
]

export default function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const tween = fadeUp(ref.current, 0.08)
    return () => {
      if (tween && 'revert' in tween) tween.revert()
    }
  }, [])

  return (
    <section id="about" ref={ref} className="section-shell">
      <div className="mx-auto max-w-6xl px-5 md:px-10 lg:px-12">
        <h2 className="section-title about-title" data-animate>
          Design instinct.
        </h2>
        <div className="about-layout">
          <div className="about-copy">
            <p data-animate>
              I'm an experience shaper who thrives at the intersection of design and engineering.
              I've shipped platforms that have generated millions in revenue, served tens of
              thousands of users, and meaningfully improved conversion rates.
            </p>
            <p data-animate>
              My background in product strategy and UX research means I understand why we're building it and who it's for. I care deeply about building and designing delightful products.
            </p>
          </div>
          <div className="about-stack">
            <div className="skill-cloud" data-animate>
              {skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
