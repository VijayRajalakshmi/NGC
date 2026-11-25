import { useState } from 'react'
import { MessageCircle, X, Phone } from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaEnvelope } from 'react-icons/fa'
import siteConfig from '../../config/siteConfig.js'
import './FloatingWhatsApp.css'

const prefilledOptions = [
  { label: 'Web Development Project', msg: 'Hi Next Gen Crafter team, I would like to discuss building a website for my business.' },
  { label: 'Custom Software / CRM', msg: 'Hi Next Gen Crafter team, I need custom software / CRM development for our business operations.' },
  { label: 'Ecommerce Online Store', msg: 'Hi Next Gen Crafter team, I want to build an ecommerce website with payment gateway and delivery.' },
  { label: 'SEO & Google Maps Growth', msg: 'Hi Next Gen Crafter team, I would like to improve our Google search and local rankings in Coimbatore.' },
  { label: 'Free Website Audit', msg: 'Hi Next Gen Crafter team, I would like to request a free website audit for our existing site.' },
]

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpenWhatsApp = (text) => {
    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setIsOpen(false)
  }

  return (
    <aside className="floating-social-dock" aria-label="Quick Connect & Social Channels">
      {/* Floating Vertical Social Stack on Right Side */}
      <div className="floating-social-stack" aria-label="Social Channels">
        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-social-action whatsapp"
          aria-label="Direct WhatsApp Chat"
        >
          <FaWhatsapp size={20} />
          <span className="floating-action-tooltip">WhatsApp</span>
        </a>

        <a
          href={siteConfig.socialProfiles.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-social-action instagram"
          aria-label="Follow on Instagram"
        >
          <FaInstagram size={18} />
          <span className="floating-action-tooltip">Instagram</span>
        </a>

        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="floating-social-action mail"
          aria-label="Send Email"
        >
          <FaEnvelope size={16} />
          <span className="floating-action-tooltip">Email Us</span>
        </a>

        <a
          href={`tel:${siteConfig.contact.primaryPhoneRaw}`}
          className="floating-social-action phone"
          aria-label="Call +91 88381 71655"
        >
          <Phone size={16} />
          <span className="floating-action-tooltip">+91 88381 71655</span>
        </a>
      </div>

      {/* WhatsApp Options Modal Popup */}
      {isOpen && (
        <div className="whatsapp-popup" role="dialog" aria-modal="true" aria-labelledby="wa-modal-title">
          <div className="whatsapp-popup-header">
            <div>
              <h4 id="wa-modal-title">Next Gen Crafter</h4>
              <p>Direct WhatsApp Engineering Support</p>
            </div>
            <button
              type="button"
              className="whatsapp-popup-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp options"
            >
              <X size={18} />
            </button>
          </div>
          <div className="whatsapp-popup-body">
            <p className="whatsapp-popup-prompt">Select what you would like to discuss:</p>
            <div className="whatsapp-service-options">
              {prefilledOptions.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className="whatsapp-service-link"
                  onClick={() => handleOpenWhatsApp(opt.msg)}
                >
                  {opt.label} →
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Chat Button */}
      <button
        type="button"
        className="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Contact us on WhatsApp at +91 88381 71655"
      >
        <span className="whatsapp-ripple-ring" aria-hidden="true" />
        <span className="whatsapp-ripple-ring" aria-hidden="true" />
        <span className="whatsapp-icon-pulse">
          <MessageCircle size={22} aria-hidden="true" />
        </span>
        <span>Chat with Us</span>
      </button>
    </aside>
  )
}
