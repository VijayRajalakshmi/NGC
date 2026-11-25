import servicesData from './servicesData.js'

// Backward-compatible servicePages mapping with the complete 17-service catalog
const servicePages = Object.fromEntries(
  Object.entries(servicesData).map(([slug, s]) => [
    slug,
    {
      slug,
      path: `/services/${slug}`,
      title: s.title,
      shortTitle: s.shortTitle,
      metaTitle: s.metaTitle,
      metaDescription: s.metaDescription,
      intro: s.heroSubheadline || s.shortDesc,
      problem: s.problems?.[0]?.title || '',
      solution: s.solution?.desc || '',
      provide: s.deliverables || [],
      process: s.process?.map((p) => (typeof p === 'string' ? p : p.title || '')) || [],
      audience: s.audience || 'Growing businesses seeking high-performance digital systems.',
      faqs: s.faqs?.map((f) => (Array.isArray(f) ? f : [f.q, f.a])) || [],
      related: s.related || [],
      ...s,
    },
  ])
)

export { servicesData }
export default servicePages
