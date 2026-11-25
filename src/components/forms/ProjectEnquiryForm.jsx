import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, LoaderCircle, MessageCircle } from 'lucide-react'
import siteConfig from '../../config/siteConfig.js'
import { trackEvent, trackWhatsAppClick } from '../../utils/analytics.js'
import { getLeadAttribution } from '../../utils/leadAttribution.js'
import './FormStyles.css'

const budgetOptions = [
  'Below ₹15,000',
  '₹15,000 – ₹30,000',
  '₹30,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
]

const serviceOptions = [
  'Web Development / Corporate Website',
  'Ecommerce Website Development',
  'Custom Software Development',
  'CRM Development & Lead Tracking',
  'Business Automation & Webhooks',
  'Website Redesign & Speed Optimization',
  'Technical SEO & Local Search',
  'Other Custom Tech Requirement',
]

const timelineOptions = [
  'Immediate (Within 2 weeks)',
  '1 – 2 Months',
  '3+ Months / Exploration',
]

export default function ProjectEnquiryForm({ darkMode = false, defaultService = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: defaultService || '',
    budget: '',
    timeline: '',
    description: '',
    consent: true,
  })

  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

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
    if (!formData.name.trim()) errs.name = 'Please provide your full name.'
    if (!formData.businessName.trim()) errs.businessName = 'Please enter your company / business name.'
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide a valid phone or WhatsApp number.'
    } else if (!/^[0-9+\s\-()]{8,18}$/.test(formData.phone)) {
      errs.phone = 'Please enter a valid contact phone number.'
    }
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.'
    }
    if (!formData.service) errs.service = 'Please select the required service.'
    if (!formData.budget) errs.budget = 'Please select your estimated budget tier.'
    if (!formData.consent) errs.consent = 'Please confirm consent to be contacted.'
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

      // POST to Google Apps Script Webhook
      const payload = new URLSearchParams()
      payload.append('source', 'Project Enquiry Form')
      payload.append('timestamp', new Date().toISOString())
      payload.append('name', formData.name)
      payload.append('businessName', formData.businessName)
      payload.append('email', formData.email)
      payload.append('phone', formData.phone)
      payload.append('service', formData.service)
      payload.append('budget', formData.budget)
      payload.append('timeline', formData.timeline)
      payload.append('description', formData.description)
      payload.append('landingPage', attribution.landingPage || window.location.pathname)
      payload.append('referrer', attribution.referrer || 'direct')
      payload.append('utmSource', attribution.utmSource || '')
      payload.append('utmMedium', attribution.utmMedium || '')
      payload.append('utmCampaign', attribution.utmCampaign || '')
      payload.append('utmContent', attribution.utmContent || '')
      payload.append('utmTerm', attribution.utmTerm || '')

      trackEvent('project_enquiry_submitted', {
        service: formData.service,
        budget: formData.budget,
        timeline: formData.timeline,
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
      console.warn('Form submission error, falling back to direct notification', err)
      trackEvent('project_enquiry_failed', { error: err?.message })
      setStatus('error')
    }
  }

  const directWhatsAppFallback = () => {
    trackWhatsAppClick('project_enquiry_fallback', {
      service: formData.service,
      budget: formData.budget,
    })
    const text = `Hi Next Gen Crafter team, my name is ${formData.name || 'there'} from ${formData.businessName || 'my company'}. I'm inquiring about ${formData.service || 'your development services'} with an estimated budget of ${formData.budget || 'open'}.`
    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`enquiry-form-card ${darkMode ? 'dark-mode' : ''}`}>
      {status === 'success' ? (
        <div className="form-status-alert form-status-success" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
          <CheckCircle2 size={48} color="#10B981" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', color: '#065F46' }}>Project Inquiry Received!</h3>
          <p style={{ color: '#047857', maxWidth: '480px', margin: '0 auto 1.5rem' }}>
            Thank you, {formData.name}. Our technical team has received your project parameters and will contact you at {formData.phone} within 24 business hours.
          </p>
          <button type="button" onClick={directWhatsAppFallback} className="btn btn-primary" style={{ backgroundColor: '#25D366' }}>
            <MessageCircle size={18} />
            <span>Chat Instantly on WhatsApp</span>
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
                Please connect with us directly via WhatsApp or phone at +91 88381 71655.
              </p>
            </div>
          )}

          <div className="form-grid">
            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="enquiry-name">Your Full Name *</label>
              <input
                id="enquiry-name"
                type="text"
                name="name"
                className="form-input"
                placeholder="e.g. Arun Kumar"
                value={formData.name}
                onChange={handleChange}
                required
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            {/* Business Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="enquiry-business">Company / Business Name *</label>
              <input
                id="enquiry-business"
                type="text"
                name="businessName"
                className="form-input"
                placeholder="e.g. Apex Engineering Solutions"
                value={formData.businessName}
                onChange={handleChange}
                required
              />
              {errors.businessName && <span className="form-error">{errors.businessName}</span>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label" htmlFor="enquiry-phone">Phone / WhatsApp Number *</label>
              <input
                id="enquiry-phone"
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
              <label className="form-label" htmlFor="enquiry-email">Official Email (Optional)</label>
              <input
                id="enquiry-email"
                type="email"
                name="email"
                className="form-input"
                placeholder="e.g. arun@apexsolutions.in"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            {/* Required Service */}
            <div className="form-group">
              <label className="form-label" htmlFor="enquiry-service">Service Required *</label>
              <select
                id="enquiry-service"
                name="service"
                className="form-select"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select Primary Service...</option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {errors.service && <span className="form-error">{errors.service}</span>}
            </div>

            {/* Estimated Budget */}
            <div className="form-group">
              <label className="form-label" htmlFor="enquiry-budget">Estimated Budget Tier *</label>
              <select
                id="enquiry-budget"
                name="budget"
                className="form-select"
                value={formData.budget}
                onChange={handleChange}
                required
              >
                <option value="">Select Project Budget...</option>
                {budgetOptions.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {errors.budget && <span className="form-error">{errors.budget}</span>}
            </div>

            {/* Timeline */}
            <div className="form-group col-full">
              <label className="form-label" htmlFor="enquiry-timeline">Expected Project Timeline</label>
              <select
                id="enquiry-timeline"
                name="timeline"
                className="form-select"
                value={formData.timeline}
                onChange={handleChange}
              >
                <option value="">Select Expected Timeline...</option>
                {timelineOptions.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Project Description */}
            <div className="form-group col-full">
              <label className="form-label" htmlFor="enquiry-desc">Project Overview & Objectives</label>
              <textarea
                id="enquiry-desc"
                name="description"
                className="form-textarea"
                placeholder="Describe your current business problem, required features, or reference websites..."
                value={formData.description}
                onChange={handleChange}
              />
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
                  I consent to Next Gen Crafter Technologies contacting me via phone, email, or WhatsApp regarding this enquiry. We respect your privacy and never spam.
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
              style={{ minWidth: '200px' }}
            >
              {status === 'submitting' ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Project Enquiry</span>
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={directWhatsAppFallback}
              className="btn btn-outline-dark"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
            >
              <MessageCircle size={16} color="#25D366" />
              <span>Or WhatsApp Us Directly</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
