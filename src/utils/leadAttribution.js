/**
 * Lead Attribution & Campaign Tracking Utility
 * Extracts and stores UTM parameters, initial landing page, and referrer
 * in sessionStorage for inclusion in form submissions.
 */

const UTM_KEYS = [
  ['utm_source', 'utmSource'],
  ['utm_medium', 'utmMedium'],
  ['utm_campaign', 'utmCampaign'],
  ['utm_content', 'utmContent'],
  ['utm_term', 'utmTerm'],
]

const LANDING_PAGE_KEY = 'ngc_landing_page'
const REFERRER_KEY = 'ngc_initial_referrer'

export function getLeadAttribution() {
  if (typeof window === 'undefined') return {}

  try {
    const params = new URLSearchParams(window.location.search)
    const attribution = Object.fromEntries(
      UTM_KEYS.map(([queryKey, payloadKey]) => [payloadKey, params.get(queryKey) || ''])
    )

    // Preserve first touched landing page
    let landingPage = window.sessionStorage.getItem(LANDING_PAGE_KEY)
    if (!landingPage) {
      landingPage = window.location.pathname
      window.sessionStorage.setItem(LANDING_PAGE_KEY, landingPage)
    }

    // Preserve initial external referrer
    let initialReferrer = window.sessionStorage.getItem(REFERRER_KEY)
    if (!initialReferrer && document.referrer) {
      initialReferrer = document.referrer
      window.sessionStorage.setItem(REFERRER_KEY, initialReferrer)
    }

    return {
      ...attribution,
      landingPage: landingPage || window.location.pathname,
      referrer: initialReferrer || document.referrer || 'direct',
      currentUrl: window.location.href,
    }
  } catch {
    return {
      landingPage: window.location.pathname,
      referrer: 'direct',
    }
  }
}
