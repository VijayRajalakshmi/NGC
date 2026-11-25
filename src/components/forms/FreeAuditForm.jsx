import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, LoaderCircle, MessageCircle } from 'lucide-react'
import siteConfig from '../../config/siteConfig.js'
import { trackEvent, trackWhatsAppClick } from '../../utils/analytics.js'
import { getLeadAttribution } from '../../utils/leadAttribution.js'
import './FormStyles.css'

const objectiveOptions = [
  'Improve Website Speed & Core Web Vitals',
  'Fix Mobile Responsiveness & Drop-offs',
  'Improve Google Search & Local Rankings',
  'Increase Lead & Form Conversion Rates',
  'Complete Website Modernization & Redesign',
  'General Technical Health Check',
]

export default function FreeAuditForm({ darkMode = false }) {
  const [formData, setFormData] = useState({
    websiteUrl: '',
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    objective: '',
    consent: true,
  })

  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const errs = {}
    if (!formData.websiteUrl.trim()) {
      errs.websiteUrl = 'Please provide your current website URL.'
    } else if (!/^https?:\/\//i.test(formData.websiteUrl) && !formData.websiteUrl.includes('.')) {
      errs.websiteUrl = 'Please enter a valid website domain or URL.'
    }
    if (!formData.businessName.trim()) errs.businessName = 'Please enter your business or company name.'
    if (!formData.contactName.trim()) errs.contactName = 'Please enter your name.'
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide a valid WhatsApp or phone number.'
    }
    if (!formData.objective) errs.objective = 'Please select your primary objective.'
    if (!formData.consent) errs.consent = 'Please confirm consent.'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')

    try {
      const attribution = getLeadAttribution()
      const payload = new URLSearchParams()
      payload.append('source', 'Free Website Audit Request')
      payload.append('timestamp', new Date().toISOString())
      payload.append('websiteUrl', formData.websiteUrl)
      payload.append('businessName', formData.businessName)
      payload.append('name', formData.contactName)
      payload.append('phone', formData.phone)
      payload.append('email', formData.email)
      payload.append('service', `Free Audit: ${formData.objective}`)
      payload.append('description', `Requested website audit for ${formData.websiteUrl} with primary objective: ${formData.objective}`)
      payload.append('landingPage', attribution.landingPage || window.location.pathname)
      payload.append('referrer', attribution.referrer || 'direct')
      payload.append('utmSource', attribution.utmSource || '')
      payload.append('utmMedium', attribution.utmMedium || '')
      payload.append('utmCampaign', attribution.utmCampaign || '')
      payload.append('utmContent', attribution.utmContent || '')
      payload.append('utmTerm', attribution.utmTerm || '')

      trackEvent('free_audit_submitted', {
        objective: formData.objective,
        websiteUrl: formData.websiteUrl,
      })

      await fetch(siteConfig.leadFormEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload.toString(),
      })

      setStatus('success')
    } catch (err) {
      console.warn('Audit request error', err)
      trackEvent('free_audit_failed', { error: err?.message })
      setStatus('error')
    }
  }

  const handleWhatsAppInstant = () => {
    trackWhatsAppClick('free_audit_whatsapp_instant', {
      websiteUrl: formData.websiteUrl,
      objective: formData.objective,
    })
    const text = `Hi Next Gen Crafter team, I would like to request a manual technical website audit for my site: ${formData.websiteUrl || '[Website URL]'} (Company: ${formData.businessName || '[Business]'}).`
    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`enquiry-form-card ${darkMode ? 'dark-mode' : ''}`}>
      {status === 'success' ? (
        <div className="form-status-alert form-status-success" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
          <CheckCircle2 size={48} color="#10B981" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', color: '#065F46' }}>Audit Request Queued!</h3>
          <p style={{ color: '#047857', maxWidth: '480px', margin: '0 auto 1.5rem' }}>
            Our senior developers are manually reviewing {formData.websiteUrl}. We will compile your technical performance, mobile UX, and SEO report and contact you via WhatsApp / email within 24–48 hours.
          </p>
          <button type="button" onClick={handleWhatsAppInstant} className="btn btn-primary" style={{ backgroundColor: '#25D366' }}>
            <MessageCircle size={18} />
            <span>Fast-Track Review on WhatsApp</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {status === 'error' && (
            <div className="form-status-alert form-status-error">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <AlertCircle size={18} />
                <strong>Submission encountered an issue.</strong>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem' }}>
                Please connect with us directly on WhatsApp at +91 88381 71655.
              </p>
            </div>
          )}

          <div className="form-grid">
            {/* Website URL */}
            <div className="form-group col-full">
              <label className="form-label" htmlFor="audit-url">Current Website URL *</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="audit-url"
                  type="text"
                  name="websiteUrl"
                  className="form-input"
                  placeholder="e.g. https://yourbusiness.com"
                  value={formData.websiteUrl}
                  onChange={handleChange}
                  required
                />
              </div>
              {errors.websiteUrl && <span className="form-error">{errors.websiteUrl}</span>}
            </div>

            {/* Business Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="audit-business">Business Name *</label>
              <input
                id="audit-business"
                type="text"
                name="businessName"
                className="form-input"
                placeholder="e.g. Southern Logistics"
                value={formData.businessName}
                onChange={handleChange}
                required
              />
              {errors.businessName && <span className="form-error">{errors.businessName}</span>}
            </div>

            {/* Contact Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="audit-name">Contact Person *</label>
              <input
                id="audit-name"
                type="text"
                name="contactName"
                className="form-input"
                placeholder="e.g. Priya Sharma"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
              {errors.contactName && <span className="form-error">{errors.contactName}</span>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label" htmlFor="audit-phone">Phone / WhatsApp Number *</label>
              <input
                id="audit-phone"
                type="tel"
                name="phone"
                className="form-input"
                placeholder="e.g. +91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="audit-email">Email (Where to send audit PDF)</label>
              <input
                id="audit-email"
                type="email"
                name="email"
                className="form-input"
                placeholder="e.g. priya@business.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Objective */}
            <div className="form-group col-full">
              <label className="form-label" htmlFor="audit-objective">Main Business Objective *</label>
              <select
                id="audit-objective"
                name="objective"
                className="form-select"
                value={formData.objective}
                onChange={handleChange}
                required
              >
                <option value="">Select Priority Focus...</option>
                {objectiveOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {errors.objective && <span className="form-error">{errors.objective}</span>}
            </div>

            {/* Privacy Consent */}
            <div className="form-group col-full">
              <label className="form-consent-wrap">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                />
                <span className="form-consent-text">
                  I consent to Next Gen Crafter conducting a manual technical evaluation of this URL and sharing the findings via WhatsApp or email.
                </span>
              </label>
              {errors.consent && <span className="form-error">{errors.consent}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === 'submitting'}
              style={{ minWidth: '220px' }}
            >
              {status === 'submitting' ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  <span>Submitting Request...</span>
                </>
              ) : (
                <>
                  <span>Request Free Audit Report</span>
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppInstant}
              className="btn btn-outline-dark"
            >
              <MessageCircle size={16} color="#25D366" />
              <span>Request via WhatsApp</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
