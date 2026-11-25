import { Link } from 'react-router-dom'
import { ArrowRight, Building2, GraduationCap, ShoppingBag, Stethoscope, Briefcase } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import siteConfig from '../../config/siteConfig.js'

const industryIcons = {
  'construction-interior-design': Building2,
  'education-training': GraduationCap,
  'ecommerce-retail': ShoppingBag,
  'healthcare': Stethoscope,
  'professional-services': Briefcase,
}

export default function Industries() {
  const breadcrumbs = [{ label: 'Industries', to: '/industries' }]

  return (
    <PageShell>
      <SEO
        title="Industry-Specific Technology Solutions | Next Gen Crafter"
        description="Tailored web and software engineering solutions for Construction, Education, Ecommerce, Healthcare, and Professional Services across Tamil Nadu."
        canonical="/industries"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Domain Engineering</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Specialized Digital Systems for Core Industry Verticals
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              We build specialized portfolio engines, admission funnels, D2C checkout systems, and clinic portals tailored to the operational demands of distinct commercial sectors.
            </p>
          </div>
        </Container>
      </section>

      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
            {siteConfig.industries.map((ind) => {
              const IconComp = industryIcons[ind.slug] || Building2
              return (
                <div
                  key={ind.slug}
                  style={{
                    backgroundColor: 'var(--color-light-bg)',
                    border: '1px solid var(--color-light-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-accent-subtle)',
                        color: 'var(--color-accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <IconComp size={24} aria-hidden="true" />
                    </div>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem' }}>{ind.title}</h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      {ind.shortDesc}
                    </p>
                  </div>
                  <Link
                    to={ind.path}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--color-accent)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    <span>View Sector Architecture</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              )
            })}
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
