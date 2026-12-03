// ============================================================
// OperateServices — Lead Capture & Pre-Filled Dispatch Helpers
// Phase 1: Instant UI feedback, GA4/analytics tracking & WhatsApp pre-fill
// Phase 2 Ready: Drop Google Apps Script / Sheet Webhook URL into NEXT_PUBLIC_LEAD_SHEET_WEBHOOK_URL
// ============================================================

import { siteConfig } from './config';
import { trackEvent } from './analytics';

export type LeadTrackMode =
  | 'enterprise-quote'
  | 'direct-hire-zero-brokerage'
  | 'iti-worker-apply'
  | 'vendor-empanelment'
  | 'whatsapp-click';

export interface LeadCapturePayload {
  mode: LeadTrackMode;
  tradeSlug: string;
  tradeName: string;
  citySlug?: string;
  cityName?: string;
  zoneOrLocality?: string;
  phone: string;
  headcountOrExperience?: string;
  companyOrCandidateName?: string;
  sourcePath?: string;
}

export function buildPreFilledWhatsAppUrl(params: {
  tradeName: string;
  cityName?: string;
  mode?: LeadTrackMode;
}): string {
  const digits = (siteConfig.social.whatsapp || siteConfig.phone).replace(/[^\d]/g, '');
  const e164 = digits.startsWith('91') ? digits : `91${digits}`;
  const locationText = params.cityName ? ` in ${params.cityName}` : ' (Pan-India)';
  const msg =
    params.mode === 'iti-worker-apply'
      ? `Hi OperateServices, I am an ITI-certified ${params.tradeName} applying for direct no-consultancy jobs${locationText}.`
      : params.mode === 'direct-hire-zero-brokerage'
        ? `Hi OperateServices, looking for ₹0 brokerage direct hire of ${params.tradeName}${locationText}.`
        : `Hi OperateServices, requesting CLRA compliant ${params.tradeName} manpower rate card & deployment SLA${locationText}.`;

  return `https://wa.me/${e164}?text=${encodeURIComponent(msg)}`;
}

export async function submitLeadEvent(payload: LeadCapturePayload): Promise<{ queued: boolean; timestamp: string }> {
  const timestamp = new Date().toISOString();
  trackEvent('iti_lead_captured', {
    mode: payload.mode,
    trade: payload.tradeSlug,
    city: payload.citySlug || 'pan-india',
  });

  // Persist local backup queue cleanly on client
  if (typeof window !== 'undefined') {
    try {
      const existing = JSON.parse(window.localStorage.getItem('os_pending_leads') || '[]');
      existing.push({ ...payload, timestamp });
      window.localStorage.setItem('os_pending_leads', JSON.stringify(existing.slice(-25)));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Phase 2 Sheet/DB Webhook hook (no-op until NEXT_PUBLIC_LEAD_SHEET_WEBHOOK_URL is configured)
  const webhookUrl = process.env.NEXT_PUBLIC_LEAD_SHEET_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, timestamp, brand: siteConfig.name }),
      });
    } catch {
      // Non-blocking fallback
    }
  }

  return { queued: true, timestamp };
}
