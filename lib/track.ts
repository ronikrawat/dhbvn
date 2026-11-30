export type TrackEventName = '1912_call' | 'whatsapp_share' | 'alert_subscribe' | 'embed_copy';

export function trackEvent(event: TrackEventName, meta?: Record<string, string>) {
  if (typeof window === 'undefined') return;
  try {
    const payload = JSON.stringify({
      event,
      path: window.location.pathname,
      ts: Date.now(),
      ...meta,
    });
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon('/api/track', new Blob([payload], { type: 'application/json' }));
    }
  } catch {
    // Non-blocking analytics
  }
}
