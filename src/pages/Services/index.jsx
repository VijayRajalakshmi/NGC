import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import siteConfig from '../../config/siteConfig.js'

export default function Services() {
  const breadcrumbs = [{ label: 'Services', to: '/services' }]

  return (
    <PageShell>
      <SEO
        title="Web & Software Services Coimbatore | Next Gen Crafter"
        description="Explore our specialized services across Web Development, Custom Software Engineering, CRM Systems, and Digital Growth in Coimbatore, Tamil Nadu."
        canonical="/services"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Services Hub Hero */}
      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Next Gen Crafter Technologies • Service Catalog</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Engineered Web & Software Solutions for Scaling Businesses
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              We design and develop high-performance websites, custom business software, CRM platforms, and targeted digital growth funnels built for measurable business outcomes.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">
                <span>Start Your Project</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/free-website-audit" className="btn btn-secondary">
                <span>Request Free Website Audit</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Division 1: Web Development */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div className="section-header">
            <span className="badge badge-accent">Division 1 • Core Technology</span>
            <h2 style={{ marginTop: '0.75rem' }}>Web Development Services</h2>
            <p>
              High-performance, modern websites and custom web applications engineered with React.js, Vite, and clean modular CSS.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.75rem' }}>
            {siteConfig.serviceCategories[0].services.map((svc) => (
              <div
                key={svc.slug}
                style={{
                  backgroundColor: 'var(--color-light-bg)',
                  border: '1px solid var(--color-light-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem', minHeight: '3.2rem' }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem', minHeight: '4.4rem' }}>
                    {svc.shortDesc}
                  </p>
                </div>
                <Link
                  to={svc.path}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: 'var(--color-accent)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    marginTop: 'auto',
                  }}
                >
                  <span>Explore Service Details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Division 2: Software Development */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-light-bg)', borderTop: '1px solid var(--color-light-border)' }}>
        <Container>
          <div className="section-header">
            <span className="badge badge-accent">Division 2 • Core Technology</span>
            <h2 style={{ marginTop: '0.75rem' }}>Custom Software Development</h2>
            <p>
              Tailored software engineering, CRM platforms, and operational workflow automation designed around your business logic.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.75rem' }}>
            {siteConfig.serviceCategories[1].services.map((svc) => (
              <div
                key={svc.slug}
                style={{
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-light-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem', minHeight: '3.2rem' }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem', minHeight: '4.4rem' }}>
                    {svc.shortDesc}
                  </p>
                </div>
                <Link
                  to={svc.path}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: 'var(--color-accent)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    marginTop: 'auto',
                  }}
                >
                  <span>Explore Service Details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Division 3: Digital Growth & SEO */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)', borderTop: '1px solid var(--color-light-border)' }}>
        <Container>
          <div className="section-header">
            <span className="badge badge-dark" style={{ color: 'var(--color-accent)' }}>Division 3 • Supporting Growth</span>
            <h2 style={{ marginTop: '0.75rem' }}>Digital Growth & SEO Services</h2>
            <p>
              Connect your technology to active customer demand with code-level technical SEO, local search dominance, and conversion optimization.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.75rem' }}>
            {siteConfig.serviceCategories[2].services.map((svc) => (
              <div
                key={svc.slug}
                style={{
                  backgroundColor: 'var(--color-light-bg)',
                  border: '1px solid var(--color-light-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem', minHeight: '3.2rem' }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem', minHeight: '4.4rem' }}>
                    {svc.shortDesc}
                  </p>
                </div>
                <Link
                  to={svc.path}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: 'var(--color-accent)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    marginTop: 'auto',
                  }}
                >
                  <span>Explore Service Details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Free Audit Callout */}
      <section className="page-section section-soft" style={{ textAlign: 'center' }}>
        <Container>
          <div style={{ maxWidth: '720px', marginInline: 'auto' }}>
            <span className="eyebrow">Complimentary Diagnostic</span>
            <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '1rem' }}>
              Want to Know Why Your Current Website Isn’t Converting?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              Our senior developers will manually inspect your site’s page speed, mobile UX, technical SEO, and conversion flow, providing an actionable PDF report.
            </p>
            <Link to="/free-website-audit" className="btn btn-primary btn-lg">
              <span>Request Free Website Audit</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
