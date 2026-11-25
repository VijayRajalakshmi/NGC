import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import pricingData from '../../data/pricingData.js'

export default function Pricing() {
  const [tab, setTab] = useState('web')
  const breadcrumbs = [{ label: 'Pricing Plans', to: '/pricing' }]

  return (
    <PageShell>
      <SEO
        title="Website & Custom Software Pricing Coimbatore | Next Gen Crafter"
        description="Transparent pricing models for corporate website development, custom software engineering, CRM systems, and maintenance in Coimbatore."
        canonical="/pricing"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Transparent Investment</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Predictable Project Pricing & Scope Guidelines
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              No surprise bills or hidden fees. We scope deliverables clearly with milestone-based payment terms and 100% intellectual property ownership upon completion.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setTab('web')}
                className={`btn ${tab === 'web' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Web Development Pricing
              </button>
              <button
                type="button"
                onClick={() => setTab('software')}
                className={`btn ${tab === 'software' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Software & Automation Pricing
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Cards */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          {tab === 'web' ? (
            <div>
              <div className="section-header">
                <span className="eyebrow">Web Development Tiers</span>
                <h2>Corporate & SME Website Packages</h2>
                <p>Designed for businesses needing fast load times, corporate authority, and qualified enquiries.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
                {pricingData.webPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    style={{
                      border: pkg.popular ? '2px solid var(--color-accent)' : '1px solid var(--color-light-border)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '2.5rem',
                      backgroundColor: 'var(--color-light-bg)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                    }}
                  >
                    {pkg.popular && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '-12px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          backgroundColor: 'var(--color-accent)',
                          color: '#fff',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          padding: '0.25rem 0.85rem',
                          borderRadius: 'var(--radius-full)',
                          textTransform: 'uppercase',
                        }}
                      >
                        Most Popular
                      </span>
                    )}

                    <div>
                      <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>{pkg.badge}</span>
                      <h3 style={{ fontSize: '1.5rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>{pkg.title}</h3>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-text-dark)', marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>
                        {pkg.budgetRange}
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '1.25rem' }}>
                        Typical Timeline: {pkg.timeline}
                      </span>
                      <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                        {pkg.description}
                      </p>

                      <div style={{ borderTop: '1px solid var(--color-light-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                        <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '1rem' }}>
                          Included Deliverables:
                        </strong>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                          {pkg.features.map((feat, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--color-text-dark)' }}>
                              <CheckCircle2 size={16} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link to="/contact" className={`btn ${pkg.popular ? 'btn-primary' : 'btn-outline-dark'}`} style={{ width: '100%' }}>
                      <span>{pkg.ctaText}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="section-header">
                <span className="eyebrow">Software & Automation</span>
                <h2>Custom Software & Operations Engineering</h2>
                <p>Tailored systems engineered around your exact daily operational workflow.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
                {pricingData.softwarePackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    style={{
                      border: '1px solid var(--color-light-border)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '2.5rem',
                      backgroundColor: 'var(--color-light-bg)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>{pkg.badge}</span>
                      <h3 style={{ fontSize: '1.5rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>{pkg.title}</h3>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-text-dark)', marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>
                        {pkg.budgetRange}
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '1.25rem' }}>
                        Typical Timeline: {pkg.timeline}
                      </span>
                      <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                        {pkg.description}
                      </p>

                      <div style={{ borderTop: '1px solid var(--color-light-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                        <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '1rem' }}>
                          Included Deliverables:
                        </strong>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                          {pkg.features.map((feat, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--color-text-dark)' }}>
                              <CheckCircle2 size={16} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link to="/contact" className="btn btn-outline-dark" style={{ width: '100%' }}>
                      <span>Inquire About {pkg.title}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Payment Terms Section */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-light-bg)', borderTop: '1px solid var(--color-light-border)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Payment Milestone Structure</span>
            <h2>Fair, Milestone-Based Terms</h2>
            <p>We work in transparent milestones tied directly to approved deliverables.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {pricingData.paymentTerms.map((term, i) => (
              <div key={i} style={{ backgroundColor: 'var(--color-white)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-light-border)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 800, color: 'var(--color-accent)' }}>
                  {term.percent}
                </span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.5rem', marginBottom: '0.5rem' }}>{term.phase}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {term.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
