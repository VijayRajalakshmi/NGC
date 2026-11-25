import { useRef, useState } from 'react'
import { LoaderCircle, Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import siteConfig from '../../config/siteConfig.js'
import { trackEvent } from '../../utils/analytics.js'
import { getLeadAttribution } from '../../utils/leadAttribution.js'
import './DigitalAuditForm.css'

const initialValues = { name: '', businessName: '', phone: '', email: '', website: '', industry: '', location: '', requirement: '', message: '', consent: false }
const helpOptions = ['Website Development', 'SEO', 'Local SEO / Google Maps', 'Lead Generation', 'Automation', 'Not Sure']

function DigitalAuditForm({ context = 'digital-audit' }) {
  const navigate = useNavigate()
  const formRef = useRef(null)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const hasTrackedStart = useRef(false)
  const hasSubmitted = useRef(false)
  const source = context === 'contact-page' ? 'contact-page' : context === 'gym-landing-page' ? 'gym-page' : 'digital-audit'
  const [attribution] = useState(() => getLeadAttribution())

  const updateValue = (event) => {
    const { name, value, type, checked } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    if (status !== 'idle') setStatus('idle')
  }

  const validate = () => {
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!values.businessName.trim()) nextErrors.businessName = 'Please enter your business name.'
    if (!values.phone.trim()) nextErrors.phone = 'Please enter a phone or WhatsApp number.'
    if (!values.industry) nextErrors.industry = 'Please select your industry.'
    if (!values.location.trim()) nextErrors.location = 'Please enter your location.'
    if (!values.requirement) nextErrors.requirement = 'Please choose what you need help with.'
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = 'Please enter a valid email address.'
    if (values.website && !/^https?:\/\//i.test(values.website)) nextErrors.website = 'Use a full URL beginning with http:// or https://.'
    if (!values.consent) nextErrors.consent = 'Please agree to be contacted about your enquiry.'
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (hasSubmitted.current) return
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      trackEvent('audit_form_failed', { code: 'validation_failed', source })
      return
    }

    if (!siteConfig.leadFormEndpoint) {
      setStatus('not-configured')
      trackEvent('audit_form_failed', { code: 'missing_configuration', source })
      return
    }

    hasSubmitted.current = true
    setStatus('loading')
    trackEvent('audit_form_submitted', { source })
    window.setTimeout(() => formRef.current?.submit(), 0)
    window.setTimeout(() => navigate('/contact-success'), 1500)
  }

  const handleFormFocus = () => {
    if (hasTrackedStart.current) return
    hasTrackedStart.current = true
    trackEvent('audit_form_started', { context })
  }

  return <>
    <form ref={formRef} className="audit-form" method="POST" action={siteConfig.leadFormEndpoint} target="leadSubmissionFrame" encType="application/x-www-form-urlencoded" onSubmit={handleSubmit} noValidate onFocus={handleFormFocus}>
    <div className="form-grid">
      <Field label="Name" name="name" value={values.name} onChange={updateValue} error={errors.name} required />
      <Field label="Business Name" name="businessName" value={values.businessName} onChange={updateValue} error={errors.businessName} required />
      <Field label="Phone / WhatsApp" name="phone" value={values.phone} onChange={updateValue} error={errors.phone} required type="tel" />
      <Field label="Email" name="email" value={values.email} onChange={updateValue} error={errors.email} type="email" />
      <Field label="Website URL" name="website" value={values.website} onChange={updateValue} error={errors.website} type="url" placeholder="https://" />
      <Field label="Business Industry" name="industry" value={values.industry} onChange={updateValue} error={errors.industry} required as="select"><option value="">Select an industry</option><option>Website Development</option><option>Web Development</option><option>Gyms & Fitness</option><option>Construction</option><option>Real Estate</option><option>Home Services</option><option>Professional Services</option><option>Local Business</option><option>Other</option></Field>
      <Field label="Location" name="location" value={values.location} onChange={updateValue} error={errors.location} required placeholder="City or area" />
      <Field label="What do you need help with?" name="requirement" value={values.requirement} onChange={updateValue} error={errors.requirement} required as="select"><option value="">Select a focus area</option>{helpOptions.map((option) => <option key={option}>{option}</option>)}</Field>
    </div>
    <Field label="Additional Message" name="message" value={values.message} onChange={updateValue} as="textarea" rows="4" placeholder="Tell us a little about what you want to improve." />
    <label className={`consent-field ${errors.consent ? 'has-error' : ''}`}><input type="checkbox" name="consent" checked={values.consent} onChange={updateValue} /><span>I agree to be contacted regarding my enquiry.</span></label>
    {errors.consent && <p className="field-error" role="alert">{errors.consent}</p>}
    <input type="hidden" name="source" value={source} />
    <input type="hidden" name="landingPage" value={attribution.landingPage || window.location.pathname} />
    <input type="hidden" name="utmSource" value={attribution.utmSource || ''} />
    <input type="hidden" name="utmMedium" value={attribution.utmMedium || ''} />
    <input type="hidden" name="utmCampaign" value={attribution.utmCampaign || ''} />
    <input type="hidden" name="utmContent" value={attribution.utmContent || ''} />
    <input type="hidden" name="utmTerm" value={attribution.utmTerm || ''} />
    {status === 'not-configured' && <p className="form-status form-status-warning" role="alert">Online submission is not configured yet. Please try again after the webhook is connected.</p>}
    <button className="button form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? <><LoaderCircle className="spin" size={17} aria-hidden="true" /> Sending request</> : <><Send size={17} aria-hidden="true" /> Request My Free Digital Audit</>}</button>
    </form>
    <iframe className="lead-submission-frame" name="leadSubmissionFrame" title="Lead submission" />
  </>
}

function Field({ label, name, value, onChange, error, required, as = 'input', children, ...props }) {
  const Input = as
  return <div className="form-field"><label htmlFor={name}>{label}{required && <span aria-hidden="true"> *</span>}</label><Input id={name} name={name} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} required={required} {...props}>{children}</Input>{error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}</div>
}

export default DigitalAuditForm
