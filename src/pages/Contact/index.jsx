import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import ProjectEnquiryForm from '../../components/forms/ProjectEnquiryForm.jsx'
import siteConfig from '../../config/siteConfig.js'

export default function Contact() {
  const breadcrumbs = [{ label: 'Contact Us', to: '/contact' }]

  return (
    <PageShell>
      <SEO
        title="Contact Next Gen Crafter Technologies | Coimbatore Office"
        description="Contact Next Gen Crafter Technologies for website development, custom software engineering, and CRM solutions. Call +91 88381 71655 or visit us in Coimbatore."
        canonical="/contact"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Direct Consultation</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Let’s Engineer Your Next Digital Project
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
              Speak directly with our senior developers in Coimbatore to discuss requirements, architecture, timelines, and transparent project estimates.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Contact Grid */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-light-bg)' }}>
        <Container>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3.5rem' }}>
            {/* Contact Channels & Office Details */}
            <div>
              <span className="eyebrow">Get in Touch</span>
              <h2 style={{ marginBottom: '1.5rem' }}>Direct Communication Channels</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ backgroundColor: 'var(--color-white)', padding: '1.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-light-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <Phone size={20} color="var(--color-accent)" />
                    <h3 style={{ fontSize: '1.15rem', margin: 0 }}>Primary Phone / WhatsApp</h3>
                  </div>
                  <a href={`tel:${siteConfig.contact.primaryPhoneRaw}`} style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-accent)', textDecoration: 'none', display: 'block', marginBottom: '0.25rem' }}>
                    +91 88381 71655
                  </a>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: 0 }}>
                    Available Mon–Sat: 9:00 AM – 7:30 PM IST for project consultations.
                  </p>
                </div>

                <div style={{ backgroundColor: 'var(--color-white)', padding: '1.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-light-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <Mail size={20} color="var(--color-accent)" />
                    <h3 style={{ fontSize: '1.15rem', margin: 0 }}>Official Email</h3>
                  </div>
                  <a href={`mailto:${siteConfig.contact.email}`} style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text-dark)', textDecoration: 'none', display: 'block', marginBottom: '0.25rem' }}>
                    {siteConfig.contact.email}
                  </a>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: 0 }}>
                    Send RFPs, specification docs, and project scopes for fast technical review.
                  </p>
                </div>

                <div style={{ backgroundColor: 'var(--color-white)', padding: '1.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-light-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <MapPin size={20} color="var(--color-accent)" />
                    <h3 style={{ fontSize: '1.15rem', margin: 0 }}>Coimbatore Office Location</h3>
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                    Coimbatore, Tamil Nadu, India. Serving clients in RS Puram, Gandhipuram, Peelamedu, Saravanampatti, Tiruppur, Pollachi, Chennai, and across India.
                  </p>
                </div>
              </div>

              {/* Instant WhatsApp Quick Link */}
              <div style={{ padding: '1.75rem', backgroundColor: '#075E54', color: '#fff', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ color: '#fff', fontSize: '1.15rem', marginBottom: '0.35rem' }}>Prefer a Quick WhatsApp Chat?</h4>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
                  Connect with our technical lead directly on WhatsApp to check availability and initial feasibility.
                </p>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>

              {/* Instagram & Social Media */}
              <div style={{ marginTop: '1.5rem', padding: '1.75rem', backgroundColor: 'var(--color-white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-light-border)' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--color-text-dark)' }}>Follow Our Engineering Updates</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                  See behind-the-scenes engineering builds, design systems, and client launches on our official channels.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <a
                    href={siteConfig.socialProfiles.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                  >
                    <FaInstagram size={15} color="#E1306C" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={siteConfig.socialProfiles.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                  >
                    <FaLinkedinIn size={15} color="#0A66C2" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                  >
                    <Mail size={15} color="var(--color-accent)" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Lead Capture Form */}
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <span className="eyebrow">Project Form</span>
                <h2>Send Project Parameters</h2>
              </div>
              <ProjectEnquiryForm darkMode={false} />
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
