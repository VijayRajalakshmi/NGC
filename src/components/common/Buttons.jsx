import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import siteConfig from '../../config/siteConfig.js'

export function PrimaryCTA({ to = '/contact', children = 'Start Your Project', className = '', ...props }) {
  return (
    <Link to={to} className={`btn btn-primary ${className}`.trim()} {...props}>
      <span>{children}</span>
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  )
}

export function SecondaryCTA({ to = '/work', children = 'Explore Our Work', className = '', ...props }) {
  return (
    <Link to={to} className={`btn btn-secondary ${className}`.trim()} {...props}>
      <span>{children}</span>
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  )
}

export function WhatsAppCTA({ message = 'Hello Next Gen Crafter team, I would like to enquire about your services.', children = 'Chat on WhatsApp', className = '', ...props }) {
  const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-primary ${className}`.trim()}
      style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}
      {...props}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

export function CallCTA({ children = 'Call +91 88381 71655', className = '', ...props }) {
  return (
    <a href={`tel:${siteConfig.contact.primaryPhoneRaw}`} className={`btn btn-outline-dark ${className}`.trim()} {...props}>
      <Phone size={16} aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}
