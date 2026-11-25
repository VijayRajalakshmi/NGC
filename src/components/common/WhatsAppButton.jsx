import { MessageCircle } from 'lucide-react'
import siteConfig from '../../config/siteConfig.js'
import { trackEvent } from '../../utils/analytics.js'

function WhatsAppButton({ className = 'button', children = 'Talk on WhatsApp', message = '' }) {
  const url = message
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
    : siteConfig.contact?.whatsappUrl || `https://wa.me/${siteConfig.contact?.whatsappNumber || '918838171655'}`

  return (
    <a
      className={className}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent('whatsapp_clicked', {
          source: 'whatsapp_button',
          label: typeof children === 'string' ? children : 'Talk on WhatsApp',
        })
      }
      aria-label="Contact Next Gen Crafter on WhatsApp"
    >
      <MessageCircle size={17} aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

export default WhatsAppButton
