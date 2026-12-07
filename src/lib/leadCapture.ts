// ============================================================
// OperateServices — Unified Lead Capture & Google Sheets + MongoDB Pipeline
// Routes every form, onboarding flow, group join, WhatsApp/Email modal & Call click through /api/leads
// ============================================================

import { siteConfig } from './config';
import { trackEvent } from './analytics';

export type SheetTabName =
  | 'Quote_Requests'
  | 'Contact_Inquiries'
  | 'Compliance_Audits'
  | 'ITI_Trade_Leads'
  | 'Worker_Onboarding'
  | 'Job_Applications'
  | 'WhatsApp_Leads'
  | 'WhatsApp_Group_Joins'
  | 'Email_Leads'
  | 'Call_Clicks';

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

export interface SheetLeadSubmission {
  sheetTab: SheetTabName;
  userType: 'B2B_Enterprise' | 'SME_Direct_Hire' | 'ITI_Worker_Candidate' | 'EPC_Contractor' | 'General';
  workCategory?: string;
  payload: Record<string, string | number | boolean | undefined>;
  sourcePath?: string;
}

export function buildPreFilledWhatsAppUrl(params: {
  tradeName?: string;
  cityName?: string;
  mode?: LeadTrackMode;
  customText?: string;
}): string {
  const digits = (siteConfig.social.whatsapp || siteConfig.phone).replace(/[^\d]/g, '');
  const e164 = digits.startsWith('91') ? digits : `91${digits}`;

  if (params.customText) {
    return `https://wa.me/${e164}?text=${encodeURIComponent(params.customText)}`;
  }

  const locationText = params.cityName ? ` in ${params.cityName}` : ' (Pan-India)';
  const trade = params.tradeName || 'Industrial Manpower';
  const msg =
    params.mode === 'iti-worker-apply'
      ? `Hi OperateServices, I am an ITI-certified ${trade} applying for direct no-consultancy jobs${locationText}.`
      : params.mode === 'direct-hire-zero-brokerage'
        ? `Hi OperateServices, looking for ₹0 brokerage direct hire of ${trade}${locationText}.`
        : `Hi OperateServices, requesting CLRA compliant ${trade} manpower rate card & deployment SLA${locationText}.`;

  return `https://wa.me/${e164}?text=${encodeURIComponent(msg)}`;
}

export async function submitSheetLead(entry: SheetLeadSubmission): Promise<{
  ok: boolean;
  referenceId: string;
  savedToDb?: boolean;
  forwarded?: boolean;
}> {
  const referenceId = `OS-${Math.floor(100000 + Math.random() * 899999)}`;
  const sourcePath =
    entry.sourcePath || (typeof window !== 'undefined' ? window.location.pathname : '/');

  trackEvent('sheet_lead_submitted', {
    sheetTab: entry.sheetTab,
    userType: entry.userType,
    workCategory: entry.workCategory || 'general',
  });

  if (typeof window !== 'undefined') {
    try {
      const existing = JSON.parse(window.localStorage.getItem('os_pending_leads') || '[]');
      existing.push({ ...entry, referenceId, sourcePath, clientTs: new Date().toISOString() });
      window.localStorage.setItem('os_pending_leads', JSON.stringify(existing.slice(-30)));
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        referenceId,
        sheetTab: entry.sheetTab,
        userType: entry.userType,
        workCategory: entry.workCategory || 'General',
        sourcePath,
        payload: entry.payload,
      }),
    });
    const json = await res.json().catch(() => ({}));
    return {
      ok: res.ok,
      referenceId: json.referenceId || referenceId,
      savedToDb: Boolean(json.savedToDb),
      forwarded: Boolean(json.forwarded),
    };
  } catch {
    return { ok: false, referenceId };
  }
}

export function dispatchOpenContactModal(mode: 'whatsapp' | 'email') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('os-open-floating-modal', { detail: { mode } }));
}

export function logCallClick(sourceLabel: string) {
  if (typeof window === 'undefined') return;
  const body = JSON.stringify({
    referenceId: `CALL-${Math.floor(100000 + Math.random() * 899999)}`,
    sheetTab: 'Call_Clicks' as SheetTabName,
    userType: 'General',
    workCategory: 'Direct_Phone_Call',
    sourcePath: window.location.pathname,
    payload: {
      phoneCalled: siteConfig.phone,
      triggerSource: sourceLabel,
    },
  });

  if (navigator.sendBeacon) {
    const blob = new Blob([body], { type: 'application/json' });
    navigator.sendBeacon('/api/leads', blob);
  } else {
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body,
    }).catch(() => {});
  }
}

export async function submitLeadEvent(payload: LeadCapturePayload): Promise<{ queued: boolean; timestamp: string }> {
  const timestamp = new Date().toISOString();
  const sheetTab: SheetTabName =
    payload.mode === 'whatsapp-click'
      ? 'WhatsApp_Leads'
      : payload.mode === 'iti-worker-apply'
        ? 'Worker_Onboarding'
        : 'ITI_Trade_Leads';

  const userType =
    payload.mode === 'iti-worker-apply'
      ? 'ITI_Worker_Candidate'
      : payload.mode === 'direct-hire-zero-brokerage'
        ? 'SME_Direct_Hire'
        : 'B2B_Enterprise';

  await submitSheetLead({
    sheetTab,
    userType,
    workCategory: payload.tradeName,
    sourcePath: payload.sourcePath,
    payload: {
      mode: payload.mode,
      tradeSlug: payload.tradeSlug,
      cityName: payload.cityName || '',
      zoneOrLocality: payload.zoneOrLocality || '',
      phone: payload.phone,
      headcountOrExperience: payload.headcountOrExperience || '',
      companyOrCandidateName: payload.companyOrCandidateName || '',
    },
  });

  return { queued: true, timestamp };
}
