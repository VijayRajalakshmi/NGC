import { Link } from 'react-router-dom'
import { Home, FileQuestion } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import SEO from '../../components/seo/SEO.jsx'

export default function NotFound() {
  return (
    <PageShell>
      <SEO
        title="Page Not Found (404) | Next Gen Crafter Technologies"
        description="The page you are looking for has been moved, renamed, or does not exist. Explore our web development, custom software, and digital growth services."
        noindex={true}
      />
      <section className="subpage-hero" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', paddingBlock: '6rem' }}>
        <Container style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', marginInline: 'auto' }}>
            <FileQuestion size={56} color="var(--color-primary)" style={{ margin: '0 auto 1.5rem' }} />
            <span className="badge badge-accent" style={{ marginBottom: '1rem' }}>Error 404</span>
            <h1 style={{ color: 'var(--color-text-primary)', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>
              Page Not Found
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2.5rem' }}>
              The URL you requested may have been updated during our website revamp, or the link may have been mistyped.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-primary">
                <Home size={17} />
                <span>Return to Homepage</span>
              </Link>
              <Link to="/services" className="btn btn-secondary">
                <span>View All Services</span>
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
