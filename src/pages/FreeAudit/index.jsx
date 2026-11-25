import {
  CheckCircle2,
  Gauge,
  Layers,
  Search,
  Smartphone,
} from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import FreeAuditForm from '../../components/forms/FreeAuditForm.jsx'

const auditPillars = [
  {
    icon: Gauge,
    title: 'Core Web Vitals & Loading Speed',
    desc: 'We measure real-world mobile load speeds, Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and render-blocking scripts.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsiveness & Touch UX',
    desc: 'We inspect your interface on real iOS and Android screens to identify awkward line wraps, unclickable buttons, and navigation hurdles.',
  },
  {
    icon: Search,
    title: 'Technical SEO & Crawl Health',
    desc: 'We check your robots.txt, XML sitemap, canonical links, Open Graph tags, and JSON-LD structured schemas for search engine indexation.',
  },
  {
    icon: Layers,
    title: 'Conversion Architecture & Lead Leaks',
    desc: 'We analyze your headline clarity, trust badges, form fields, and WhatsApp contact availability to see where prospects drop off.',
  },
]

export default function FreeAudit() {
  const breadcrumbs = [{ label: 'Free Website Audit', to: '/free-website-audit' }]

  return (
    <PageShell>
      <SEO
        title="Free Website Audit Coimbatore | Next Gen Crafter Technologies"
        description="Request a complimentary, manual technical website audit by our Coimbatore software developers. We inspect speed, mobile UX, SEO, and conversion flow."
        canonical="/free-website-audit"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero with Embedded Form */}
      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-accent" style={{ marginBottom: '0.85rem' }}>Complimentary Engineering Review</span>
              <h1 style={{ color: 'var(--color-text-primary)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', lineHeight: 1.12, marginBottom: '1.25rem' }}>
                Discover Exactly Why Your Website Isn’t Generating Enough Enquiries.
              </h1>
              <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.75rem' }}>
                No automated bot scrapers spitting out generic templates. Our senior Coimbatore engineers manually review your site’s code, mobile speeds, technical SEO, and conversion paths.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--color-text-primary)' }}>
                  <CheckCircle2 size={18} color="var(--color-primary)" />
                  <span style={{ fontSize: '0.95rem' }}>Manual code & performance inspection by senior engineers</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--color-text-primary)' }}>
                  <CheckCircle2 size={18} color="var(--color-primary)" />
                  <span style={{ fontSize: '0.95rem' }}>Actionable PDF recommendations delivered within 24–48 hours</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--color-text-primary)' }}>
                  <CheckCircle2 size={18} color="var(--color-primary)" />
                  <span style={{ fontSize: '0.95rem' }}>100% Free with zero sales pressure or obligation</span>
                </div>
              </div>

              <div style={{ padding: '1.25rem', backgroundColor: 'var(--color-white)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  Prefer direct messaging? Send your URL to our team on WhatsApp at <strong>+91 88381 71655</strong> for a direct preliminary review.
                </p>
              </div>
            </div>

            {/* Form */}
            <div>
              <FreeAuditForm darkMode={false} />
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Pillars What We Audit */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div className="section-header text-center">
            <span className="eyebrow">Manual Evaluation</span>
            <h2>What Our Technical Audit Covers</h2>
            <p>
              We look past cosmetic colors to evaluate the four engineering factors that directly impact customer inquiries and search visibility.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {auditPillars.map((pillar) => {
              const IconComp = pillar.icon
              return (
                <div
                  key={pillar.title}
                  style={{
                    backgroundColor: 'var(--color-light-bg)',
                    padding: '2rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-light-border)',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--color-accent-subtle)',
                      color: 'var(--color-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <IconComp size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{pillar.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    {pillar.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* What You Receive */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-light-bg)', borderTop: '1px solid var(--color-light-border)' }}>
        <Container>
          <div style={{ maxWidth: '820px', marginInline: 'auto' }}>
            <div className="section-header text-center">
              <span className="eyebrow">Your Audit Report</span>
              <h2>What You Will Receive</h2>
              <p>A concise, prioritized summary of technical findings and recommended fixes.</p>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-light-border)' }}>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--color-text-dark)', marginBottom: '0.35rem' }}>1. Real-Device Speed Diagnostics</h4>
                <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
                  Exact waterfall breakdowns of images, fonts, and scripts delaying your mobile page loads.
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-light-border)' }}>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--color-text-dark)', marginBottom: '0.35rem' }}>2. SEO & Indexation Check</h4>
                <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
                  Identification of missing schema types, indexing blocks, and localized search opportunities for Coimbatore.
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-light-border)' }}>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--color-text-dark)', marginBottom: '0.35rem' }}>3. Prioritized Action Plan</h4>
                <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
                  A clear roadmap of high-impact fixes you can give to your current developers or hire us to resolve.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
