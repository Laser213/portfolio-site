export interface CaseStudy {
  id: string
  title: string
  subtitle: string
  bullets: string[]
  tech: string[]
  metric: { label: string; value: string }
  link?: string
  featured?: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'fund-launch-portal',
    title: 'Fund Launch Portal',
    subtitle: 'Production-grade financial education platform',
    bullets: [
      'Architected and shipped as part of a 2-engineer team (React/Next.js, Supabase), generating over $2M in revenue within 4 months.',
      'Designed scalable Postgres/Supabase architecture supporting 1,000+ premium users contributing to $25M+ total company revenue.',
      'Led security implementation: OIDC, OAuth 2.0, Postgres RLS, and strict Content Security Policies.',
      'Built production APIs powering analytics dashboards, onboarding flows, and reporting features.',
      'Delivered multiple MVP features under aggressive timelines, enabling CTO hire and dedicated engineering function.',
    ],
    tech: ['React', 'Next.js', 'Supabase', 'PostgreSQL', 'TypeScript'],
    metric: { label: 'Revenue Generated', value: '$2M+' },
    link: 'https://www.fundlaunch.com',
    featured: true,
  },
    {
    id: 'fund-launch-ai',
    title: 'Fund Launch AI',
    subtitle: 'Agentic fund launch platform',
    bullets: [
      'Worked on design and experience of an agentic "fund launch" platform.',
      'Integrated scrolldeck building capabilities.',
    ],
    tech: ['AI/ML', 'React', 'TypeScript', 'Convex'],
    metric: { label: 'Platform Type', value: 'Agentic AI' },
  },
  {
    id: 'alt-street',
    title: 'Alt Street',
    subtitle: 'Complete site rebuild and platform refresh',
    bullets: [
      'Rebuilt the entire platform on Webflow serving 30,000+ users.',
      'Implemented personalization, video progress tracking, video previews, and refined authentication flows.',
    ],
    tech: ['Webflow', 'JavaScript', 'API Integrations'],
    metric: { label: 'Active Users', value: '30K+' },
    link: 'https://www.altst.com',
  },
  {
    id: 'embeditor',
    title: 'The Embeditor',
    subtitle: 'Personal Project: Simplifying Web Split testing',
    bullets: [
      'Live site variation editing tool',
    ],
    tech: ['Web Design', 'UX', 'Conversion Optimization'],
    metric: { label: 'Live', value: 'Editing' },
    link: 'https://www.theembeditor.com',
  },
  {
    id: 'fundlaunch-website',
    title: 'fundlaunch.com',
    subtitle: 'High-traffic marketing site redesign',
    bullets: [
      'Redesigned the website reaching 1+ million viewers over the past year.',
    ],
    tech: ['Web Design', 'UX', 'Conversion Optimization'],
    metric: { label: 'Viewers', value: '1M+' },
    link: 'https://www.fundlaunch.com',
  },
  {
    id: 'fundlaunch-training',
    title: 'Training Funnel',
    subtitle: 'Conversion-optimized funnel redesign',
    bullets: [
      'Approximately doubled conversion rate to ~13% booked calls per unique visitor through funnel redesign and improved UX.',
    ],
    tech: ['UX Design', 'Analytics', 'A/B Testing'],
    metric: { label: 'Conversion Rate', value: '~13%' },
    link: 'https://www.fundlaunch.com/training',
  },

]
