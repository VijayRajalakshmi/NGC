import portfolioData from './portfolioData.js'

const projects = portfolioData.map((p) => ({
  ...p,
  path: `/work/${p.slug}`,
  description: p.overview,
  purpose: p.tagline,
  built: p.technologies || [],
  services: p.deliverables || [],
  audit: {
    overview: p.overview,
    strengths: p.deliverables || [],
    opportunities: [],
    seo: ['Local SEO', 'JSON-LD Schema', 'Open Graph', 'Canonical Links'],
    conversion: ['Direct WhatsApp Link', 'Structured Inquiry Flow'],
    mobile: ['Responsive Viewport', 'Sub-second Load'],
    technical: p.technologies || [],
  },
  images: [],
}))

export { portfolioData }
export default projects
