import { useEffect, useRef } from 'react'
import { fadeUp } from '../../utils/animations'
import styles from './About.module.css'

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
    <section id="about" ref={ref} className="section">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.bio}>
            <span className="label" data-animate>About</span>
            <h2 className={styles.heading} data-animate>
              Building products<br />that matter.
            </h2>
            <p className={styles.text} data-animate>
              I'm an experience shaper who thrives at the intersection of design and engineering.
              I've shipped platforms that have generated millions in revenue, served tens of
              thousands of users, and meaningfully improved conversion rates.
            </p>
            <p className={styles.text} data-animate>
              My background in product strategy and UX research means I understand why we're building it and who it's for. I care deeply about building and designing delightful products.
            </p>
          </div>
          <div className={styles.skillsBlock}>
            <span className="label" data-animate>Stack</span>
            <div className={styles.skills} data-animate>
              {skills.map((skill) => (
                <span key={skill} className={styles.skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
