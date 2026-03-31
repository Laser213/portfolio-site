import type { CaseStudy } from '../../data/caseStudies'
import styles from './CaseStudyCard.module.css'

interface Props {
  study: CaseStudy
}

export default function CaseStudyCard({ study }: Props) {
  return (
    <article
      data-card
      className={`${styles.card} ${study.featured ? styles.featured : ''}`}
    >
      <div className={styles.metricBadge}>
        <span className={styles.metricValue}>{study.metric.value}</span>
        <span className={styles.metricLabel}>{study.metric.label}</span>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{study.title}</h3>
        <p className={styles.subtitle}>{study.subtitle}</p>

        <ul className={styles.bullets}>
          {study.bullets.map((bullet, i) => (
            <li key={i} className={styles.bullet}>{bullet}</li>
          ))}
        </ul>

        <div className={styles.tags}>
          {study.tech.map((t) => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>

        {study.link && (
          <a
            href={study.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            View Project &rarr;
          </a>
        )}
      </div>
    </article>
  )
}
