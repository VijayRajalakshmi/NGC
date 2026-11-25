import { Link } from 'react-router-dom'
import { ArrowRight, Compass, ShieldCheck, Target, Layers, MapPin } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import teamData from '../../data/teamData.js'

export default function About() {
  const breadcrumbs = [{ label: 'About Us', to: '/about' }]

  return (
    <PageShell>
      <SEO
        title="About Us | Next Gen Crafter Technologies Coimbatore"
        description="Learn about Next Gen Crafter Technologies: our engineering philosophy, leadership team, and commitment to high-performance web & software development in Coimbatore."
        canonical="/about"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Our Identity & Philosophy</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Craft. Create. Conquer.
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              Next Gen Crafter Technologies is a Coimbatore-based web development and software engineering company. We help businesses build digital products, streamline operations, and build long-term digital authority.
            </p>
            <Link to="/contact" className="btn btn-primary">
              <span>Talk to Our Team</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Engineering Philosophy */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Operating Principles</span>
            <h2>Technology Built Around Business Reality</h2>
            <p>
              We believe software is an investment that must produce practical operational savings and qualified customer enquiries.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-light-bg)' }}>
              <Compass size={28} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Business-First Architecture</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                We start with your operational bottleneck, target customer, and revenue workflow before writing a single line of frontend code.
              </p>
            </div>

            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-light-bg)' }}>
              <Target size={28} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Conversion Focus</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Every layout, headline, and button is structured around making it effortless for prospects to initiate a call or WhatsApp inquiry.
              </p>
            </div>

            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-light-bg)' }}>
              <Layers size={28} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Zero Template Bloat</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                We reject vulnerable 50-plugin templates. We engineer clean React and lightweight APIs that ensure sub-second speed.
              </p>
            </div>

            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-light-bg)' }}>
              <ShieldCheck size={28} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Authentic Partnership</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                No fake reviews, no inflated numbers, no hidden markups. You get direct access to engineers and full ownership of your code.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership & Team */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-light-bg)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">The Builders</span>
            <h2>Our Technical & Operational Team</h2>
            <p>
              Meet the verified software engineers and strategists building Next Gen Crafter Technologies.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
            {teamData.map((member) => (
              <div
                key={member.id}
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
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>{member.name}</h3>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {member.role}
                  </span>
                  <p style={{ marginTop: '1rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    {member.bio}
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--color-light-border)' }}>
                  <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: 700 }}>Core Expertise</span>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--color-text-dark)', fontWeight: 600 }}>
                    {member.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Geographic Footprint */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div className="section-header">
            <span className="eyebrow">Geographic Reach</span>
            <h2>Our Presence in Tamil Nadu & Beyond</h2>
            <p>
              Headquartered in Coimbatore, with active operations across key Indian commercial hubs.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <MapPin size={22} color="var(--color-accent)" />
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Coimbatore (Headquarters)</h3>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Primary engineering office overseeing software development, corporate website architecture, and client partnerships across RS Puram, Peelamedu, Gandhipuram, Tiruppur, and Pollachi.
              </p>
              <p style={{ margin: '1rem 0 0', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                Phone: +91 88381 71655
              </p>
            </div>

            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <MapPin size={22} color="var(--color-accent)" />
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Chennai Hub</h3>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Serving commercial enterprises, retail brands, and corporate service providers across Chennai and Tamil Nadu.
              </p>
              <p style={{ margin: '1rem 0 0', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                Phone: +91 88381 71655
              </p>
            </div>

            <div style={{ padding: '2rem', border: '1px solid var(--color-light-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <MapPin size={22} color="var(--color-accent)" />
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>National & Remote Expansion</h3>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Supporting startups and businesses in Bengaluru, Hyderabad, and remote clients globally with modern web and cloud software.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
