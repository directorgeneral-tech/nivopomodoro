import posthog from 'posthog-js';

const POSTHOG_KEY = 'phc_t79xLM8FqkX4x4uc3ipfyoWwMdzH4d2mmfHQpg2n2Soe';
const POSTHOG_HOST = 'https://us.i.posthog.com';
const DEVICE_ID_KEY = 'nivopomodoro_device_id';
const INTERNAL_FLAG_KEY = 'nivopomodoro_internal';

let initialized = false;
let isInternalDevice = false;

function checkInternalDevice(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const param = params.get('interno');
    if (param === '1') {
      window.localStorage.setItem(INTERNAL_FLAG_KEY, 'true');
      params.delete('interno');
      const cleanSearch = params.toString();
      const nextUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
      return true;
    }
    if (param === '0') {
      window.localStorage.removeItem(INTERNAL_FLAG_KEY);
      params.delete('interno');
      const cleanSearch = params.toString();
      const nextUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
      return false;
    }
    return window.localStorage.getItem(INTERNAL_FLAG_KEY) === 'true';
  } catch {
    return false;
  }
}

function getOrCreateDeviceId(): string {
  try {
    const existing = window.localStorage.getItem(DEVICE_ID_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `nivo_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(DEVICE_ID_KEY, generated);
    return generated;
  } catch {
    return 'anonymous';
  }
}

export function isRunningAsPwa(): boolean {
  if (typeof window === 'undefined') return false;
  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)').matches;
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return Boolean(standaloneMedia || iosStandalone);
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  try {
    isInternalDevice = checkInternalDevice();
    if (isInternalDevice) {
      initialized = true;
      return;
    }

    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      persistence: 'localStorage',
      autocapture: false,
      capture_pageview: true,
      person_profiles: 'identified_only',
    });

    const deviceId = getOrCreateDeviceId();
    if (deviceId !== 'anonymous') {
      posthog.register({ device_id: deviceId });
    }

    initialized = true;

    trackEvent('app_opened', {
      is_pwa: isRunningAsPwa(),
    });

    window.addEventListener('appinstalled', () => {
      trackEvent('pwa_installed');
    });
  } catch {
    // Analytics must never break offline or ad-blocked usage
  }
}

export function trackEvent(
  eventName: string,
  properties?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined' || isInternalDevice) return;
  try {
    posthog.capture(eventName, properties);
  } catch {
    // Ignore analytics errors
  }
}
