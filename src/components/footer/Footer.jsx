import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, MessageCircle, ArrowRight } from 'lucide-react'
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaGithub, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import Container from '../common/Container.jsx'
import siteConfig from '../../config/siteConfig.js'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <Container>
        {/* Top Pre-Footer Callout */}
        <div className="footer-top-cta">
          <div className="footer-top-cta-text">
            <h3>Have a Business Idea? Let’s Build Something That Works.</h3>
            <p>
              Connect with our Coimbatore engineering team to discuss custom website development, software architecture, or business automation.
            </p>
          </div>
          <div className="footer-top-cta-actions">
            <Link to="/contact" className="btn btn-primary">
              <span>Discuss Your Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Quick Chat</span>
            </a>
          </div>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-logo" aria-label="Next Gen Crafter Technologies Home">
              <img src="/Icon.png" alt="Next Gen Crafter Technologies Logo" className="footer-logo-img" />
              <div className="brand-text-wrap">
                <span className="brand-title">Next Gen Crafter</span>
                <span className="brand-tagline">Technologies</span>
              </div>
            </Link>
            <p className="footer-brand-desc">
              We design and develop high-performance websites, custom software, and intelligent digital solutions that help businesses operate efficiently, connect with customers, and scale confidently.
            </p>
            <div className="footer-social-links" aria-label="Social Profiles">
              <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="footer-social-icon footer-social-whatsapp" aria-label="WhatsApp Quick Chat" title="WhatsApp">
                <FaWhatsapp size={16} />
              </a>
              <a href={siteConfig.socialProfiles.instagram} target="_blank" rel="noopener noreferrer" className="footer-social-icon footer-social-instagram" aria-label="Instagram Profile" title="Instagram">
                <FaInstagram size={15} />
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="footer-social-icon footer-social-mail" aria-label="Email Us" title="Email Us">
                <FaEnvelope size={14} />
              </a>
              <a href={siteConfig.socialProfiles.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn Profile" title="LinkedIn">
                <FaLinkedinIn size={15} />
              </a>
              <a href={siteConfig.socialProfiles.facebook} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Facebook Page" title="Facebook">
                <FaFacebookF size={15} />
              </a>
              <a href={siteConfig.socialProfiles.github} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="GitHub Repository" title="GitHub">
                <FaGithub size={15} />
              </a>
            </div>
          </div>

          {/* Web Development Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Web Development</h4>
            <ul className="footer-link-list">
              <li><Link to="/services/web-development" className="footer-link">Web Development Company</Link></li>
              <li><Link to="/services/business-website-development" className="footer-link">Business Websites</Link></li>
              <li><Link to="/services/ecommerce-website-development" className="footer-link">Ecommerce Websites</Link></li>
              <li><Link to="/services/custom-web-applications" className="footer-link">Custom Web Applications</Link></li>
              <li><Link to="/services/website-redesign" className="footer-link">Website Redesign</Link></li>
              <li><Link to="/services/website-maintenance" className="footer-link">Website Maintenance</Link></li>
            </ul>
          </div>

          {/* Software Engineering Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Software Engineering</h4>
            <ul className="footer-link-list">
              <li><Link to="/services/software-development" className="footer-link">Software Company</Link></li>
              <li><Link to="/services/custom-software-development" className="footer-link">Custom Software</Link></li>
              <li><Link to="/services/crm-development" className="footer-link">CRM Development</Link></li>
              <li><Link to="/services/business-automation" className="footer-link">Business Automation</Link></li>
              <li><Link to="/services/api-integration" className="footer-link">API Integration</Link></li>
              <li><Link to="/services/saas-application-development" className="footer-link">SaaS Platforms</Link></li>
            </ul>
          </div>

          {/* Digital Growth & Industries */}
          <div className="footer-col">
            <h4 className="footer-col-title">Growth & Industries</h4>
            <ul className="footer-link-list">
              <li><Link to="/services/seo" className="footer-link">Technical SEO</Link></li>
              <li><Link to="/services/local-seo" className="footer-link">Local SEO Coimbatore</Link></li>
              <li><Link to="/services/digital-marketing" className="footer-link">Digital Marketing</Link></li>
              <li><Link to="/industries/construction-interior-design" className="footer-link">Construction & Interiors</Link></li>
              <li><Link to="/industries/education-training" className="footer-link">Education & Training</Link></li>
              <li><Link to="/industries/ecommerce-retail" className="footer-link">Ecommerce & Retail</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-col">
            <h4 className="footer-col-title">Get in Touch</h4>
            <ul className="footer-link-list">
              <li className="footer-contact-item">
                <MapPin size={17} aria-hidden="true" />
                <span>Coimbatore, Tamil Nadu, India (Headquarters)</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={17} aria-hidden="true" />
                <a href={`tel:${siteConfig.contact.primaryPhoneRaw}`} className="footer-link">
                  {siteConfig.contact.primaryPhone}
                </a>
              </li>
              <li className="footer-contact-item">
                <Mail size={17} aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`} className="footer-link">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li style={{ marginTop: '0.75rem' }}>
                <Link to="/free-website-audit" className="footer-link" style={{ color: 'var(--color-accent)', fontWeight: 700 }}>
                  Request Free Website Audit →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Regional Service Areas */}
        <div className="footer-service-areas">
          <h5>Service Areas & Coverage</h5>
          <div className="area-tags-wrap">
            {siteConfig.serviceAreas.map((area) => (
              <span key={area} className="area-tag">{area}</span>
            ))}
          </div>
        </div>

        {/* Copyright & Legal Links */}
        <div className="footer-bottom">
          <p>© {currentYear} Next Gen Crafter Technologies. All rights reserved. Craft. Create. Conquer.</p>
          <ul className="footer-bottom-links">
            <li><Link to="/about" className="footer-bottom-link">About Company</Link></li>
            <li><Link to="/pricing" className="footer-bottom-link">Pricing Models</Link></li>
            <li><Link to="/blog" className="footer-bottom-link">Insights & Blog</Link></li>
            <li><Link to="/contact" className="footer-bottom-link">Contact Us</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
