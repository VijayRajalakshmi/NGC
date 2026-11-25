import { Link } from 'react-router-dom'
import { CheckCircle2, Home, MessageCircle } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import SEO from '../../components/seo/SEO.jsx'
import siteConfig from '../../config/siteConfig.js'

export default function ContactSuccess() {
  return (
    <PageShell>
      <SEO
        title="Thank You | Inquiry Received | Next Gen Crafter"
        description="Your project inquiry has been received by Next Gen Crafter Technologies. Our engineering team will review your requirements and reach out within 24 hours."
        noindex={true}
      />
      <section className="subpage-hero" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', paddingBlock: '6rem' }}>
        <Container style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', marginInline: 'auto' }}>
            <CheckCircle2 size={64} color="#10B981" style={{ margin: '0 auto 1.5rem' }} />
            <h1 style={{ color: 'var(--color-text-primary)', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>
              Inquiry Successfully Submitted
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              Thank you for reaching out to Next Gen Crafter Technologies. Our technical engineering team in Coimbatore has received your details and will contact you within 24 business hours.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-primary">
                <Home size={17} />
                <span>Return to Homepage</span>
              </Link>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
              <Link to="/work" className="btn btn-secondary">
                <span>Explore Selected Work</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
