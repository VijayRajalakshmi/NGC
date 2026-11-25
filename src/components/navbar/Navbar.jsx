import { useState, useEffect, useMemo } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Phone, X, ArrowRight } from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaEnvelope } from 'react-icons/fa'
import siteConfig from '../../config/siteConfig.js'
import PillNav from './PillNav.jsx'
import './Navbar.css'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false)
  const location = useLocation()

  // Scroll listener for sticky header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const [prevPathname, setPrevPathname] = useState(location.pathname)
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname)
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
      if (typeof document !== 'undefined') {
        document.body.classList.remove('menu-open')
      }
    }
  }

  const toggleMobileMenu = () => {
    const nextState = !isMobileMenuOpen
    setIsMobileMenuOpen(nextState)
    document.body.classList.toggle('menu-open', nextState)
  }

  const navItems = useMemo(
    () => [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      {
        label: 'Services',
        href: '/services',
        matchPrefix: '/services',
        dropdown: (
          <div className="mega-dropdown-menu" role="menu">
            {/* Column 1: Web Development */}
            <div className="dropdown-col">
              <div className="dropdown-col-title">Web Development</div>
              <ul className="dropdown-link-list">
                <li>
                  <Link to="/services/web-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">Web Development Company</span>
                    <span className="dropdown-item-desc">High-performance React & Vite architecture</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/business-website-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">Business Websites</span>
                    <span className="dropdown-item-desc">Corporate presence for SME trust</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/ecommerce-website-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">Ecommerce Development</span>
                    <span className="dropdown-item-desc">Fast checkout & UPI payments</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/custom-web-applications" className="dropdown-item-link">
                    <span className="dropdown-item-title">Custom Web Apps</span>
                    <span className="dropdown-item-desc">Full-stack portals & dashboards</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/website-redesign" className="dropdown-item-link">
                    <span className="dropdown-item-title">Website Redesign</span>
                    <span className="dropdown-item-desc">Speed, mobile UX & SEO revamp</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/website-maintenance" className="dropdown-item-link">
                    <span className="dropdown-item-title">Website Maintenance</span>
                    <span className="dropdown-item-desc">24/7 Uptime, backups & updates</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Software Development */}
            <div className="dropdown-col">
              <div className="dropdown-col-title">Software Development</div>
              <ul className="dropdown-link-list">
                <li>
                  <Link to="/services/software-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">Software Company</span>
                    <span className="dropdown-item-desc">Custom enterprise solutions</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/custom-software-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">Custom Software</span>
                    <span className="dropdown-item-desc">Tailored operational systems</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/crm-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">CRM Development</span>
                    <span className="dropdown-item-desc">Lead pipelines & WhatsApp tools</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/business-automation" className="dropdown-item-link">
                    <span className="dropdown-item-title">Business Automation</span>
                    <span className="dropdown-item-desc">Save 20+ hours on manual tasks</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/api-integration" className="dropdown-item-link">
                    <span className="dropdown-item-title">API Integration</span>
                    <span className="dropdown-item-desc">Payment, ERP & WhatsApp APIs</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/saas-application-development" className="dropdown-item-link">
                    <span className="dropdown-item-title">SaaS Development</span>
                    <span className="dropdown-item-desc">Multi-tenant cloud platforms</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Digital Growth & Lead Magnet */}
            <div className="dropdown-col">
              <div className="dropdown-col-title">Digital Growth & SEO</div>
              <ul className="dropdown-link-list">
                <li>
                  <Link to="/services/digital-growth" className="dropdown-item-link">
                    <span className="dropdown-item-title">Digital Growth Services</span>
                    <span className="dropdown-item-desc">Holistic customer acquisition</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/seo" className="dropdown-item-link">
                    <span className="dropdown-item-title">Technical SEO Services</span>
                    <span className="dropdown-item-desc">Top commercial Google rankings</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/local-seo" className="dropdown-item-link">
                    <span className="dropdown-item-title">Local SEO Coimbatore</span>
                    <span className="dropdown-item-desc">Dominate Google Maps & 3-pack</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/digital-marketing" className="dropdown-item-link">
                    <span className="dropdown-item-title">Digital Marketing</span>
                    <span className="dropdown-item-desc">High-intent B2B lead generation</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/google-business-profile" className="dropdown-item-link">
                    <span className="dropdown-item-title">Google Business Profile</span>
                    <span className="dropdown-item-desc">Local reviews & map visibility</span>
                  </Link>
                </li>
                <li style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)' }}>
                  <Link to="/free-website-audit" className="dropdown-item-link" style={{ backgroundColor: 'var(--color-accent-subtle)' }}>
                    <span className="dropdown-item-title" style={{ color: 'var(--color-accent)' }}>Get Free Website Audit →</span>
                    <span className="dropdown-item-desc">Actionable performance & SEO review</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        ),
      },
      {
        label: 'Industries',
        href: '/industries',
        matchPrefix: '/industries',
        dropdown: (
          <div className="mega-dropdown-menu" role="menu" style={{ width: '520px', gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div className="dropdown-col">
              <div className="dropdown-col-title">Sector Solutions</div>
              <ul className="dropdown-link-list">
                <li>
                  <Link to="/industries/construction-interior-design" className="dropdown-item-link">
                    <span className="dropdown-item-title">Construction & Interiors</span>
                    <span className="dropdown-item-desc">Builders, architects & designers</span>
                  </Link>
                </li>
                <li>
                  <Link to="/industries/education-training" className="dropdown-item-link">
                    <span className="dropdown-item-title">Education & Training</span>
                    <span className="dropdown-item-desc">Institutes, academies & schools</span>
                  </Link>
                </li>
                <li>
                  <Link to="/industries/ecommerce-retail" className="dropdown-item-link">
                    <span className="dropdown-item-title">Ecommerce & Retail</span>
                    <span className="dropdown-item-desc">Direct-to-consumer storefronts</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="dropdown-col">
              <div className="dropdown-col-title">Professional Sectors</div>
              <ul className="dropdown-link-list">
                <li>
                  <Link to="/industries/healthcare" className="dropdown-item-link">
                    <span className="dropdown-item-title">Healthcare & Clinics</span>
                    <span className="dropdown-item-desc">Doctor profiles & appointments</span>
                  </Link>
                </li>
                <li>
                  <Link to="/industries/professional-services" className="dropdown-item-link">
                    <span className="dropdown-item-title">Professional Services</span>
                    <span className="dropdown-item-desc">Consultants, CA & legal firms</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        ),
      },
      { label: 'Portfolio', href: '/work' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Insights', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
    []
  )

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-shell">
          {/* Brand Wordmark (No Logo Image) */}
          <Link to="/" className="brand-link" aria-label="Next Gen Crafter Technologies Home">
            <div className="brand-text-wrap">
              <span className="brand-title">Next Gen Crafter</span>
              <span className="brand-tagline">Technologies</span>
            </div>
          </Link>

          {/* Desktop Pill Navigation */}
          <PillNav items={navItems} activeHref={location.pathname} />

          {/* Action CTAs */}
          <div className="nav-actions">
            <a href={`tel:${siteConfig.contact.primaryPhoneRaw}`} className="header-phone-link" aria-label="Call Next Gen Crafter">
              <Phone size={14} aria-hidden="true" />
              <span>+91 88381 71655</span>
            </a>
            <Link to="/contact" className="btn btn-primary btn-sm nav-quote-btn">
              <span>Get a Quote</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'is-open' : ''}`}
        onClick={toggleMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Drawer Content */}
      <nav className={`mobile-drawer ${isMobileMenuOpen ? 'is-open' : ''}`} aria-label="Mobile Navigation">
        <div className="mobile-drawer-header">
          <div className="brand-text-wrap">
            <span className="brand-title">Next Gen Crafter</span>
            <span className="brand-tagline">Technologies</span>
          </div>
          <button type="button" className="mobile-drawer-close" onClick={toggleMobileMenu} aria-label="Close Menu">
            <X size={22} />
          </button>
        </div>

        <ul className="mobile-nav-list">
          <li>
            <NavLink to="/" className="mobile-nav-link" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="mobile-nav-link">
              About Us
            </NavLink>
          </li>

          {/* Services Mobile Accordion */}
          <li>
            <button
              type="button"
              className="mobile-accordion-toggle"
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            >
              <span>Services</span>
              <ChevronDown size={16} style={{ transform: mobileServicesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            {mobileServicesOpen && (
              <div className="mobile-accordion-content">
                <strong style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-primary)', letterSpacing: '0.05em' }}>Web Development</strong>
                <Link to="/services/web-development" className="mobile-sublink">Web Development Company</Link>
                <Link to="/services/business-website-development" className="mobile-sublink">Business Websites</Link>
                <Link to="/services/ecommerce-website-development" className="mobile-sublink">Ecommerce Stores</Link>
                <Link to="/services/custom-web-applications" className="mobile-sublink">Custom Web Apps</Link>
                <Link to="/services/website-redesign" className="mobile-sublink">Website Redesign</Link>
                <Link to="/services/website-maintenance" className="mobile-sublink">Website Maintenance</Link>

                <strong style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-primary)', letterSpacing: '0.05em', marginTop: '0.5rem' }}>Software Development</strong>
                <Link to="/services/software-development" className="mobile-sublink">Software Development</Link>
                <Link to="/services/custom-software-development" className="mobile-sublink">Custom Software</Link>
                <Link to="/services/crm-development" className="mobile-sublink">CRM Development</Link>
                <Link to="/services/business-automation" className="mobile-sublink">Business Automation</Link>
                <Link to="/services/api-integration" className="mobile-sublink">API Integration</Link>
                <Link to="/services/saas-application-development" className="mobile-sublink">SaaS Applications</Link>

                <strong style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-primary)', letterSpacing: '0.05em', marginTop: '0.5rem' }}>Digital Growth</strong>
                <Link to="/services/seo" className="mobile-sublink">Technical SEO</Link>
                <Link to="/services/local-seo" className="mobile-sublink">Local SEO Coimbatore</Link>
                <Link to="/services/digital-marketing" className="mobile-sublink">Digital Marketing</Link>
                <Link to="/services/google-business-profile" className="mobile-sublink">Google Business Profile</Link>
              </div>
            )}
          </li>

          {/* Industries Mobile Accordion */}
          <li>
            <button
              type="button"
              className="mobile-accordion-toggle"
              onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
            >
              <span>Industries</span>
              <ChevronDown size={16} style={{ transform: mobileIndustriesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            {mobileIndustriesOpen && (
              <div className="mobile-accordion-content">
                <Link to="/industries/construction-interior-design" className="mobile-sublink">Construction & Interiors</Link>
                <Link to="/industries/education-training" className="mobile-sublink">Education & Training</Link>
                <Link to="/industries/ecommerce-retail" className="mobile-sublink">Ecommerce & Retail</Link>
                <Link to="/industries/healthcare" className="mobile-sublink">Healthcare & Clinics</Link>
                <Link to="/industries/professional-services" className="mobile-sublink">Professional Services</Link>
              </div>
            )}
          </li>

          <li>
            <NavLink to="/work" className="mobile-nav-link">
              Portfolio
            </NavLink>
          </li>
          <li>
            <NavLink to="/pricing" className="mobile-nav-link">
              Pricing Plans
            </NavLink>
          </li>
          <li>
            <NavLink to="/blog" className="mobile-nav-link">
              Insights & Guides
            </NavLink>
          </li>
          <li>
            <NavLink to="/free-website-audit" className="mobile-nav-link" style={{ color: 'var(--color-accent)' }}>
              Free Website Audit
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="mobile-nav-link">
              Contact Us
            </NavLink>
          </li>
        </ul>

        <div className="mobile-drawer-footer">
          <div className="mobile-social-bar" aria-label="Social Links">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-chip whatsapp"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={16} />
              <span>WhatsApp</span>
            </a>
            <a
              href={siteConfig.socialProfiles.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-chip instagram"
              aria-label="Instagram"
            >
              <FaInstagram size={15} />
              <span>Instagram</span>
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mobile-social-chip mail"
              aria-label="Email"
            >
              <FaEnvelope size={14} />
              <span>Email</span>
            </a>
          </div>

          <a href={`tel:${siteConfig.contact.primaryPhoneRaw}`} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
            <Phone size={16} />
            <span>+91 88381 71655</span>
          </a>
          <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
            Start Your Project
          </Link>
        </div>
      </nav>
    </>
  )
}
