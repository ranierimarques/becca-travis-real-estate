export type LeadAttribution = {
  landing_page?: string
  referrer?: string
  first_source?: string
  lead_id?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
  utm_term?: string
  gclid?: string
  fbclid?: string
  msclkid?: string
}

export function getLeadAttribution(): LeadAttribution {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const tag = (key: string) => {
    const value = params.get(key)
    return value && /^[a-z0-9_.~-]{1,160}$/i.test(value) ? value : undefined
  }
  let first: string | null = null
  try {
    first = sessionStorage.getItem('btFirstSource')
  } catch { /* Storage is optional. */ }
  const referringHost = document.referrer ? new URL(document.referrer).hostname : undefined
  return {
    lead_id: window.crypto?.randomUUID?.(),
    first_source: first && /^[a-z0-9_.-]{1,253}$/i.test(first) ? first : tag('utm_source') || referringHost || 'direct',
    landing_page: window.location.pathname,
    referrer: referringHost,
    utm_source: tag('utm_source'),
    utm_medium: tag('utm_medium'),
    utm_campaign: tag('utm_campaign'),
    utm_content: tag('utm_content'),
    utm_term: tag('utm_term'),
    gclid: tag('gclid'),
    fbclid: tag('fbclid'),
    msclkid: tag('msclkid'),
  }
}
