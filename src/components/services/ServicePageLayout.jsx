import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Zap,
  Layers,
  MessageCircle,
} from 'lucide-react'
import PageShell from '../common/PageShell.jsx'
import Container from '../common/Container.jsx'
import Breadcrumb from '../common/Breadcrumb.jsx'
import SEO from '../seo/SEO.jsx'
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from '../seo/StructuredData.jsx'
import ProjectEnquiryForm from '../forms/ProjectEnquiryForm.jsx'
import portfolioData from '../../data/portfolioData.js'
import servicesData from '../../data/servicesData.js'
import siteConfig from '../../config/siteConfig.js'
import './ServicePageLayout.css'

export default function ServicePageLayout({ service }) {
  const [openFaq, setOpenFaq] = useState(null)

  if (!service) {
    return (
      <PageShell>
        <Container style={{ paddingBlock: '6rem', textAlign: 'center' }}>
          <h2>Service Not Found</h2>
          <p>The requested service page does not exist.</p>
          <Link to="/services" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Back to Services
          </Link>
        </Container>
      </PageShell>
    )
  }

  const {
    slug,
    category,
    title,
    shortTitle,
    badge,
    metaTitle,
    metaDescription,
    heroHeadline,
    heroSubheadline,
    problems = [],
    solution,
    deliverables = [],
    process = [],
    techStack = [],
    faqs = [],
    related = [],
  } = service

  const breadcrumbs = [
    { label: 'Services', to: '/services' },
    { label: shortTitle, to: `/services/${slug}` },
  ]

  const relevantProject = portfolioData[0] // Coimbatore Waterproofing or similar verified project

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx)
  }

  return (
    <PageShell>
      {/* 1. SEO & Schema Metadata */}
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonical={`/services/${slug}`}
      />
      <ServiceSchema
        name={title}
        description={metaDescription}
        path={`/services/${slug}`}
        serviceType={category}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      {faqs.length > 0 && <FAQSchema faqs={faqs} />}

      {/* 2. Hero Section & Breadcrumb */}
      <section className="service-hero" aria-labelledby="service-h1">
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div className="service-hero-layout">
            <div className="service-hero-copy">
              <span className="badge badge-accent">{badge || category}</span>
              <h1 id="service-h1">{title}</h1>
              <p className="service-hero-lead">{heroHeadline}: {heroSubheadline}</p>
              <div className="service-hero-ctas">
                <a href="#project-enquiry" className="btn btn-primary btn-lg">
                  <span>Start Your Project</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(`Hi Next Gen Crafter, I would like to inquire about ${title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Service Highlights Box */}
            <div className="service-hero-aside">
              <div className="service-aside-item">
                <Zap size={20} aria-hidden="true" />
                <div>
                  <strong>Engineered for Speed</strong>
                  <p>Targeting sub-second page loads and 90+ Lighthouse Core Web Vitals.</p>
                </div>
              </div>
              <div className="service-aside-item">
                <ShieldCheck size={20} aria-hidden="true" />
                <div>
                  <strong>Enterprise Security</strong>
                  <p>Zero vulnerable plugins, sanitized inputs, and encrypted database connections.</p>
                </div>
              </div>
              <div className="service-aside-item">
                <Layers size={20} aria-hidden="true" />
                <div>
                  <strong>100% IP Ownership</strong>
                  <p>Complete source code, database architecture, and deployment handover.</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3 & 4. Business Problems & Our Engineered Solution */}
      <section className="service-problems-section">
        <Container>
          <div className="section-header">
            <span className="eyebrow">The Real Problem</span>
            <h2>Operational Challenges We Eliminate</h2>
            <p>
              Many businesses struggle with technical debt, slow websites, and fragile tools that disrupt daily operations and lose customers.
            </p>
          </div>

          <div className="service-problems-grid">
            {problems.map((p, idx) => (
              <div key={idx} className="service-problem-box">
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Solution Callout */}
          {solution && (
            <div className="service-solution-callout">
              <h3>{solution.headline}</h3>
              <p>{solution.desc}</p>
            </div>
          )}
        </Container>
      </section>

      {/* 5. Features & Deliverables Checklist */}
      <section className="service-deliverables-section">
        <Container>
          <div className="section-header">
            <span className="eyebrow">Deliverables</span>
            <h2>What We Engineer & Deliver</h2>
            <p>
              A transparent, comprehensive checklist of deliverables included with our {shortTitle} engagements.
            </p>
          </div>

          <div className="deliverables-grid">
            {deliverables.map((item, idx) => (
              <div key={idx} className="deliverable-item">
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Development Process & Tech Stack */}
      <section className="service-process-section">
        <Container>
          <div className="section-header">
            <span className="eyebrow">Development Process</span>
            <h2>Predictable Step-by-Step Execution</h2>
            <p>
              From discovery through deployment, our engineering milestones keep you informed at every stage.
            </p>
          </div>

          <div className="service-process-steps">
            {process.map((step, idx) => (
              <div key={idx} className="service-step-card">
                <strong>{step.step}</strong>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Tech Stack Box */}
          {techStack.length > 0 && (
            <div className="service-tech-box">
              <h4>Technologies & Frameworks Deployed in this Service</h4>
              <div className="service-tech-tags">
                {techStack.map((tech) => (
                  <span key={tech} className="service-tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 7. Relevant Portfolio Project Showcase */}
      {relevantProject && (
        <section className="service-deliverables-section" style={{ backgroundColor: 'var(--color-white)' }}>
          <Container>
            <div className="section-header">
              <span className="eyebrow">Proven Experience</span>
              <h2>Verified Project Reference: {relevantProject.name}</h2>
              <p>{relevantProject.overview}</p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--color-light-bg)',
                border: '1px solid var(--color-light-border)',
                borderRadius: 'var(--radius-md)',
                padding: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
              }}
            >
              <div>
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Project Challenge</strong>
                <p style={{ marginTop: '0.5rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>{relevantProject.challenge}</p>
              </div>
              <div>
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Engineered Solution</strong>
                <p style={{ marginTop: '0.5rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>{relevantProject.solution}</p>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
              <Link to={`/work/${relevantProject.slug}`} style={{ color: 'var(--color-accent)', fontWeight: 700, fontSize: '0.9rem' }}>
                Read Detailed Case Study →
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* 8. Industry Applications */}
      <section className="service-problems-section" style={{ backgroundColor: 'var(--color-light-bg)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Industry Applications</span>
            <h2>Who We Build {shortTitle} For</h2>
            <p>
              Tailored technology implementations for growing businesses across core commercial sectors.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {siteConfig.industries.map((ind) => (
              <Link
                key={ind.slug}
                to={ind.path}
                style={{
                  backgroundColor: 'var(--color-white)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-light-border)',
                  textDecoration: 'none',
                }}
              >
                <h4 style={{ fontSize: '1.05rem', color: 'var(--color-text-dark)', marginBottom: '0.35rem' }}>{ind.title}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: 0 }}>View specific sector use-cases →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. FAQs Section */}
      {faqs.length > 0 && (
        <section className="service-process-section">
          <Container>
            <div className="section-header text-center">
              <span className="eyebrow">Common Questions</span>
              <h2>{shortTitle} FAQs</h2>
              <p>Everything you need to know about timelines, deliverables, and integration.</p>
            </div>

            <div className="faq-accordion-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={idx} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform var(--transition-fast)',
                          color: isOpen ? 'var(--color-accent)' : 'inherit',
                        }}
                        aria-hidden="true"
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

      {/* 10. Related Services */}
      {related.length > 0 && (
        <section className="service-related-section">
          <Container>
            <div className="section-header">
              <span className="eyebrow">Complementary Capabilities</span>
              <h2>Related Technology Services</h2>
              <p>Explore complementary services that enhance your digital architecture.</p>
            </div>

            <div className="related-services-grid">
              {related.map((relKey) => {
                const relService = servicesData[relKey]
                if (!relService) return null
                return (
                  <Link key={relKey} to={`/services/${relService.slug}`} className="related-service-card">
                    <div>
                      <span className="badge badge-accent" style={{ marginBottom: '0.75rem' }}>{relService.category}</span>
                      <h4>{relService.title}</h4>
                      <p>{relService.metaDescription}</p>
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', marginTop: '1.25rem' }}>
                      Learn More →
                    </span>
                  </Link>
                )
              })}
            </div>
          </Container>
        </section>
      )}

      {/* 11. Strong Lead Capture & Conversion Form */}
      <section id="project-enquiry" className="page-section section-soft" aria-labelledby="enquiry-form-title">
        <Container>
          <div style={{ maxWidth: '820px', marginInline: 'auto' }}>
            <div className="section-header text-center">
              <span className="eyebrow">Start Your Next Step</span>
              <h2 id="enquiry-form-title">
                Request a Consultation for {shortTitle}
              </h2>
              <p>
                Fill out your project parameters below. Our Coimbatore engineering team will review your specifications and contact you within 24 business hours.
              </p>
            </div>

            <ProjectEnquiryForm darkMode={false} defaultService={title} />
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
