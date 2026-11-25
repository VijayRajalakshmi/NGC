/**
 * Lightweight client-side analytics and event tracking helper.
 * Compatible with Google Analytics 4 (gtag.js), Google Tag Manager (dataLayer),
 * and custom DOM event listeners.
 */

export function trackEvent(name, parameters = {}) {
  if (typeof window === 'undefined') return

  const payload = {
    event: name,
    timestamp: new Date().toISOString(),
    path: window.location.pathname,
    ...parameters,
  }

  // 1. Google Analytics gtag()
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, parameters)
  }

  // 2. Google Tag Manager dataLayer
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)

  // 3. Custom DOM Event for client listeners
  try {
    document.dispatchEvent(
      new CustomEvent('ngc:analytics', {
        detail: { event: name, parameters },
      })
    )
  } catch {
    // Ignore in non-browser testing
  }

  // 4. Safe dev logging (no secrets or sensitive data)
  if (import.meta.env?.DEV) {
    console.debug(`[NGC Analytics] ${name}`, parameters)
  }
}

export function trackFormSubmission(formName, metadata = {}) {
  trackEvent('form_submission', {
    form: formName,
    ...metadata,
  })
}

export function trackWhatsAppClick(source = 'general', details = {}) {
  trackEvent('whatsapp_click', {
    source,
    ...details,
  })
}

export function trackCTAClick(ctaText, destination = '') {
  trackEvent('cta_click', {
    text: ctaText,
    destination,
  })
}
