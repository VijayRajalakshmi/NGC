import { Link } from 'react-router-dom'
import { ExternalLink, CheckCircle2 } from 'lucide-react'
import PageShell from '../common/PageShell.jsx'
import Container from '../common/Container.jsx'
import Breadcrumb from '../common/Breadcrumb.jsx'
import SEO from '../seo/SEO.jsx'
import { BreadcrumbSchema } from '../seo/StructuredData.jsx'
import ProjectEnquiryForm from '../forms/ProjectEnquiryForm.jsx'

export default function CaseStudyLayout({ project }) {
  if (!project) {
    return (
      <PageShell>
        <Container style={{ paddingBlock: '6rem', textAlign: 'center' }}>
          <h2>Case Study Not Found</h2>
          <Link to="/work" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Back to Selected Work
          </Link>
        </Container>
      </PageShell>
    )
  }

  const {
    slug,
    name,
    tagline,
    industry,
    website,
    location,
    technologies = [],
    metaTitle,
    metaDescription,
    overview,
    challenge,
    solution,
    deliverables = [],
    resultsSummary,
  } = project

  const breadcrumbs = [
    { label: 'Work', to: '/work' },
    { label: name, to: `/work/${slug}` },
  ]

  return (
    <PageShell>
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonical={`/work/${slug}`}
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '840px' }}>
            <span className="badge badge-accent">{industry}</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.75rem', marginBottom: '1rem' }}>
              {name}
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.75rem' }}>
              {tagline} • Serving {location}
            </p>
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Visit Live Client Website</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </Container>
      </section>

      {/* Project Overview */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div style={{ maxWidth: '860px', marginInline: 'auto' }}>
            <span className="eyebrow">Project Context</span>
            <h2>Business Background & Scope</h2>
            <p className="lead" style={{ marginTop: '1rem', color: 'var(--color-text-secondary)' }}>
              {overview}
            </p>

            <div style={{ marginBlock: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '2rem' }}>
              <div style={{ backgroundColor: 'var(--color-light-bg)', padding: '2rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-error)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>The Challenge</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {challenge}
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-light-bg)', padding: '2rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-success)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Engineered Solution</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {solution}
                </p>
              </div>
            </div>

            <h3 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Delivered Architecture & Features</h3>
            <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '3rem' }}>
              {deliverables.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <CheckCircle2 size={19} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <span style={{ fontSize: '0.95rem', color: 'var(--color-text-dark)', fontWeight: 600 }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: '#F0F9FF', border: '1px solid #BAE6FD', padding: '1.75rem', borderRadius: 'var(--radius-md)', marginBottom: '3rem' }}>
              <h4 style={{ color: '#0369A1', marginBottom: '0.5rem' }}>Technologies Deployed</h4>
              <p style={{ color: '#0C4A6E', margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                {technologies.join(' • ')}
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--color-light-bg)', border: '1px solid var(--color-light-border)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Business Impact Summary</h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {resultsSummary}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Inquiry Callout */}
      <section className="page-section section-soft">
        <Container>
          <div style={{ maxWidth: '820px', marginInline: 'auto' }}>
            <div className="section-header text-center">
              <span className="eyebrow">Start a Similar Project</span>
              <h2>Need a Proven Solution for Your Business?</h2>
              <p>
                Let’s engineer a tailored website or custom software system designed around your unique operational requirements.
              </p>
            </div>
            <ProjectEnquiryForm darkMode={false} defaultService={`Inquiry based on case study: ${name}`} />
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
