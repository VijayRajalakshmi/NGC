import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import portfolioData from '../../data/portfolioData.js'

export default function Work() {
  const breadcrumbs = [{ label: 'Selected Work', to: '/work' }]

  return (
    <PageShell>
      <SEO
        title="Our Work & Case Studies | Next Gen Crafter Technologies"
        description="Explore verified client projects delivered by Next Gen Crafter Technologies across construction, specialized resale, and home services."
        canonical="/work"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Verified Project Records</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Engineered for Real Businesses. Verified in Production.
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              We present our projects with verified, documented context only. Explore how we architected solutions for local commercial businesses in Tamil Nadu.
            </p>
          </div>
        </Container>
      </section>

      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div style={{ display: 'grid', gap: '3rem' }}>
            {portfolioData.map((project, idx) => (
              <article
                key={project.slug}
                style={{
                  border: '1px solid var(--color-light-border)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-light-bg)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{ padding: '2rem', backgroundColor: 'var(--color-white)', borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <span className="badge badge-accent" style={{ marginBottom: '0.4rem' }}>{project.industry}</span>
                    <h2 style={{ fontSize: '1.6rem', color: 'var(--color-text-primary)', margin: 0 }}>{project.name}</h2>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', color: 'var(--color-primary)' }}>
                    0{idx + 1}
                  </span>
                </div>

                <div style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '2rem' }}>
                  <div>
                    <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Overview</strong>
                    <p style={{ marginTop: '0.5rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{project.overview}</p>

                    <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginTop: '1.25rem' }}>Technologies</strong>
                    <p style={{ marginTop: '0.35rem', color: 'var(--color-text-dark)', fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>
                      {project.technologies.join(' • ')}
                    </p>
                  </div>

                  <div>
                    <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>The Challenge</strong>
                    <p style={{ marginTop: '0.5rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{project.challenge}</p>

                    <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginTop: '1.25rem' }}>Engineered Solution</strong>
                    <p style={{ marginTop: '0.35rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{project.solution}</p>
                  </div>
                </div>

                <div style={{ padding: 'clamp(1rem, 3vw, 1.25rem) clamp(1.25rem, 4vw, 2.5rem)', backgroundColor: 'var(--color-white)', borderTop: '1px solid var(--color-light-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <Link to={`/work/${project.slug}`} className="btn btn-primary btn-sm">
                    <span>Read Full Case Study</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-text-secondary)', fontSize: '0.88rem', fontWeight: 600 }}
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="page-section section-soft" style={{ textAlign: 'center' }}>
        <Container>
          <div style={{ maxWidth: '700px', marginInline: 'auto' }}>
            <span className="eyebrow">Next Steps</span>
            <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '1rem' }}>Ready to Build Your Project?</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              We bring this same level of architectural rigor and conversion focus to every project we undertake.
            </p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              <span>Start Your Project</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
