export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window !== 'undefined') {
    const win = window as unknown as {
      dataLayer?: Array<Record<string, unknown>>;
    };
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({ event: eventName, ...params });
    }
  }
}
