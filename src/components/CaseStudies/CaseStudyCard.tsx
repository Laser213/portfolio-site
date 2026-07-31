import type { CaseStudy } from '../../data/caseStudies'

interface Props {
  study: CaseStudy
}

export default function CaseStudyCard({ study }: Props) {
  const cardNumber = String(
    ['fund-launch-portal', 'fund-launch-ai', 'alt-street', 'embeditor', 'fundlaunch-website', 'fundlaunch-training']
      .indexOf(study.id) + 1,
  ).padStart(2, '0')

  const Tag = study.link ? 'a' : 'article'
  const linkProps = study.link
    ? { href: study.link, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <Tag
      data-card
      className={`case-card ${study.featured ? 'case-card-featured' : ''}`}
      {...linkProps}
    >
      <div className="card-aurora" aria-hidden="true" />
      <div className="card-topline">
        <span>Case {cardNumber}</span>
        <span>{study.link ? 'View project ↗' : 'Case study'}</span>
      </div>

      <div className="card-content">
        <div className="card-project">
          <h3>
            {study.title}
          </h3>
          <p className="card-subtitle">
            {study.subtitle}
          </p>
        </div>

        <ul className="card-bullets">
          {study.bullets.map((bullet, i) => (
            <li key={i}>
              {bullet}
            </li>
          ))}
        </ul>

        <div className="card-footer">
          <div className="card-metric">
            <span className="card-metric-label">
              {study.metric.label}
            </span>
            <span className="card-metric-value">
              {study.metric.value}
            </span>
          </div>
          <div className="card-tags">
            {study.tech.map((t) => (
              <span key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Tag>
  )
}
