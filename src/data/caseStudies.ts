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
      'Shipped with a two-engineer team in four months.',
      'Scaled access for 1,000+ premium users.',
      'Led auth, RLS, CSP, and production API architecture.',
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
      'Designed the core agentic product experience.',
      'Built scrolldeck creation into the workflow.',
    ],
    tech: ['AI/ML', 'React', 'TypeScript', 'Convex'],
    metric: { label: 'Product', value: 'AI platform' },
  },
  {
    id: 'alt-street',
    title: 'Alt Street',
    subtitle: 'Complete site rebuild and platform refresh',
    bullets: [
      'Rebuilt the platform for 30,000+ users.',
      'Added personalization, progress tracking, previews, and auth flows.',
    ],
    tech: ['Webflow', 'JavaScript', 'API Integrations'],
    metric: { label: 'Active Users', value: '30K+' },
    link: 'https://www.altst.com',
  },
  {
    id: 'embeditor',
    title: 'The Embeditor',
    subtitle: 'A simpler way to build web experiments',
    bullets: [
      'Created live, on-page variation editing.',
      'Made experiment changes visible before launch.',
    ],
    tech: ['Web Design', 'UX', 'Conversion Optimization'],
    metric: { label: 'Capability', value: 'Live edits' },
    link: 'https://www.theembeditor.com',
  },
  {
    id: 'fundlaunch-website',
    title: 'fundlaunch.com',
    subtitle: 'High-traffic marketing site redesign',
    bullets: [
      'Redesigned the site for 1M+ annual viewers.',
      'Clarified the journey from discovery to conversion.',
    ],
    tech: ['Web Design', 'UX', 'Conversion Optimization'],
    metric: { label: 'Viewers', value: '1M+' },
    link: 'https://www.fundlaunch.com',
  },
  {
    id: 'fundlaunch-training',
    title: 'Call Funnel',
    subtitle: 'Conversion-optimized funnel redesign',
    bullets: [
      'Redesigned the funnel and booking experience.',
      'Roughly doubled conversion performance.',
    ],
    tech: ['UX Design', 'Analytics', 'A/B Testing'],
    metric: { label: 'Conversion Rate', value: '~13%' },
    link: 'https://www.fundlaunch.com/training',
  },

]
