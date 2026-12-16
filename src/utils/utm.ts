export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
  referrer?: string;
}

const UTM_STORAGE_KEY = 'aruvixa_utm_params';
const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};

  const searchParams = new URLSearchParams(window.location.search);
  const captured: UtmParams = {};
  let hasNewUtm = false;

  for (const key of UTM_KEYS) {
    const value = searchParams.get(key);
    if (value) {
      captured[key] = value;
      hasNewUtm = true;
    }
  }

  const existing = getStoredUtmParams();
  if (hasNewUtm || !existing.landing_page) {
    const merged: UtmParams = {
      ...existing,
      ...captured,
      landing_page: existing.landing_page ?? window.location.pathname,
      referrer: existing.referrer ?? (document.referrer || 'direct'),
    };
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage restrictions
    }
    return merged;
  }

  return existing;
}

export function getStoredUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as UtmParams;
    }
  } catch {
    // Ignore storage restrictions
  }
  return {
    landing_page: window.location.pathname,
    referrer: document.referrer || 'direct',
  };
}
