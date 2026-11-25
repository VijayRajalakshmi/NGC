import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react'
import PageShell from '../common/PageShell.jsx'
import Container from '../common/Container.jsx'
import Breadcrumb from '../common/Breadcrumb.jsx'
import SEO from '../seo/SEO.jsx'
import { BreadcrumbSchema, FAQSchema } from '../seo/StructuredData.jsx'
import ProjectEnquiryForm from '../forms/ProjectEnquiryForm.jsx'
import portfolioData from '../../data/portfolioData.js'
import siteConfig from '../../config/siteConfig.js'
import './IndustryPageLayout.css'

export default function IndustryPageLayout({ industry }) {
  const [openFaq, setOpenFaq] = useState(null)

  if (!industry) {
    return (
      <PageShell>
        <Container style={{ paddingBlock: '6rem', textAlign: 'center' }}>
          <h2>Industry Page Not Found</h2>
          <Link to="/industries" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Back to Industries
          </Link>
        </Container>
      </PageShell>
    )
  }

  const {
    slug,
    title,
    shortTitle,
    badge,
    metaTitle,
    metaDescription,
    heroHeadline,
    heroSubheadline,
    painPoints = [],
    solutions = [],
    deliverables = [],
    caseStudyRef,
    faqs = [],
  } = industry

  const breadcrumbs = [
    { label: 'Industries', to: '/industries' },
    { label: shortTitle, to: `/industries/${slug}` },
  ]

  const matchedProject = portfolioData.find((p) => p.slug === caseStudyRef) || portfolioData[0]

  return (
    <PageShell>
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonical={`/industries/${slug}`}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      {faqs.length > 0 && <FAQSchema faqs={faqs} />}

      {/* Hero Section */}
      <section className="industry-hero" aria-labelledby="ind-heading">
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div className="industry-hero-content">
            <span className="badge badge-accent">{badge || 'Industry Focus'}</span>
            <h1 id="ind-heading">{title}</h1>
            <p className="industry-hero-lead">{heroHeadline}: {heroSubheadline}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#industry-enquiry" className="btn btn-primary btn-lg">
                <span>Request Sector Solution</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(`Hi Next Gen Crafter, I would like to discuss technology solutions for ${shortTitle}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Pain Points Section */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Industry Friction</span>
            <h2>Common Technology Bottlenecks in {shortTitle}</h2>
            <p>
              We solve the operational obstacles that prevent businesses in this sector from scaling efficiency and client acquisition.
            </p>
          </div>

          <div className="industry-pain-grid">
            {painPoints.map((p, idx) => (
              <div key={idx} className="industry-pain-card">
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Engineered Solutions */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-light-bg)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Engineered Architecture</span>
            <h2>How Our Solutions Eliminate These Bottlenecks</h2>
            <p>
              Tailored web applications, quote calculators, and lead management systems designed for this industry’s exact customer journey.
            </p>
          </div>

          <div className="industry-solutions-grid">
            {solutions.map((s, idx) => (
              <div key={idx} className="industry-solution-box">
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Deliverables Checklist */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Deliverable Package</span>
            <h2>What We Implement for {shortTitle} Clients</h2>
            <p>Standard architectural features included in our sector development engagements.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {deliverables.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  backgroundColor: 'var(--color-light-bg)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-light-border)',
                }}
              >
                <CheckCircle2 size={19} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-text-dark)' }}>{item}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Verified Project Reference */}
      {matchedProject && (
        <section className="page-section section-soft">
          <Container>
            <div className="section-header">
              <span className="eyebrow">Sector Case Study</span>
              <h2>Verified Delivery: {matchedProject.name}</h2>
              <p>{matchedProject.overview}</p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '2.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
              }}
            >
              <div>
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-primary)' }}>The Challenge</strong>
                <p style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  {matchedProject.challenge}
                </p>
              </div>
              <div>
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-primary)' }}>Our Solution</strong>
                <p style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  {matchedProject.solution}
                </p>
              </div>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <Link to={`/work/${matchedProject.slug}`} style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                View Full Project Breakdown →
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* Sector FAQs */}
      {faqs.length > 0 && (
        <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
          <Container>
            <div className="section-header text-center">
              <span className="eyebrow">Clarifications</span>
              <h2>{shortTitle} Questions & Answers</h2>
            </div>

            <div className="faq-accordion-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={idx} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform var(--transition-fast)',
                          color: isOpen ? 'var(--color-accent)' : 'inherit',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div className="faq-answer-panel">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Conversion Form */}
      <section id="industry-enquiry" className="page-section section-soft">
        <Container>
          <div style={{ maxWidth: '820px', marginInline: 'auto' }}>
            <div className="section-header text-center">
              <span className="eyebrow">Consultation</span>
              <h2>Build Your {shortTitle} Solution</h2>
              <p>
                Share your current operational requirements. Our technical team will prepare a tailored scope and budget estimate.
              </p>
            </div>

            <ProjectEnquiryForm darkMode={false} defaultService={`Industry: ${title}`} />
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
