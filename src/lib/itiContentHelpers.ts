// ============================================================
// OperateServices — Deterministic SEO Meta & Localized FAQ Builders for ITI Routes
// Zero Generic Filler · Adheres to <=60 char Title & 145–155 char Meta Description
// ============================================================

import { ITI_TRADES, type ITITradeProfile } from '@/data/itiTrades';
import {
  ITI_CITY_HUBS,
  type ITICityHub,
  type ITIStateHub,
  type IndustrialZoneProfile,
} from '@/data/itiGeoDirectory';
import type { FaqItem } from './seo/itiSchemas';

export function buildITIMetaTitle(raw: string): string {
  if (raw.length <= 60) return raw;
  return raw.slice(0, 57).trimEnd() + '...';
}

export function buildITIMetaDescription(raw: string): string {
  if (raw.length <= 155) return raw;
  return raw.slice(0, 152).trimEnd() + '...';
}

export function buildLocalizedITIFaqs(params: {
  trade: ITITradeProfile;
  city?: ITICityHub;
  state?: ITIStateHub;
  zone?: IndustrialZoneProfile;
  variant: 'enterprise' | 'direct-hire' | 'job';
}): FaqItem[] {
  const { trade, city, state, zone, variant } = params;
  const locName = zone?.name || city?.name || state?.name || 'India';
  const primaryITI =
    zone?.nearbyITIs[0]?.name ||
    city?.nearbyITIs[0]?.name ||
    state?.itiBoardName ||
    'NCVT/SCVT Government & Private ITIs';
  const statutoryRule =
    city?.statutoryBody ||
    state?.labourDepartment ||
    'State & Central CLRA Form-VI Labour Commissionerate';
  const estList = city?.estates.slice(0, 3).join(', ') || zone?.dominantSectors.join(', ') || 'major MIDC, KIADB & WBIDC estates';

  if (variant === 'job') {
    return [
      {
        question: `Do ITI candidates pay any registration or consultancy fee for ${trade.name} jobs in ${locName}?`,
        answer: `No. OperateServices maintains a strict ₹0 consultancy fee policy for ${trade.name} candidates across ${locName}. Direct job placements and verified employer interviews never charge brokerage or salary deductions.`,
      },
      {
        question: `What salary range is offered for verified ${trade.name} roles in ${locName}?`,
        answer: `Verified ${trade.name} placements around ${estList} pay between ₹${trade.monthlyWageRange[0].toLocaleString('en-IN')} and ₹${trade.monthlyWageRange[1].toLocaleString('en-IN')} per month based on NCVT/SCVT experience, overtime shifts, and statutory EPF/ESIC benefits.`,
      },
      {
        question: `Which documents are needed during screening near ${primaryITI}?`,
        answer: `Bring your original NCVT/SCVT trade certificate (or PM-SETU credential), Aadhaar card for instant eKYC, active bank passbook for NEFT payroll, and experience letters for HT/boiler/machining tests.`,
      },
      {
        question: `Are ESIC medical coverage and EPF UAN active from Day 1?`,
        answer: `Yes. Contract and full-time factory deployments processed through OperateServices in ${locName} carry Day-1 ESIC registration, monthly UAN EPF ECR credits, and Form 35 safety fitness clearance.`,
      },
      {
        question: `Which industrial areas around ${locName} hire ${trade.name} staff urgently?`,
        answer: `Hiring velocity is highest across ${estList}. Shift rotations support 8-hour three-shift manufacturing and 24x7 critical facility teams.`,
      },
    ];
  }

  return [
    {
      question: `How fast can OperateServices mobilize verified ${trade.name} crews in ${locName}?`,
      answer: `Pre-screened ${trade.name} talent sourced from ${primaryITI} and local bench clusters typically mobilizes within ${city?.mobilizationHours || 24}–72 hours across ${estList}, with immediate shift reliever coverage.`,
    },
    {
      question: `What is the difference between B2B CLRA contracting and ₹0 Brokerage Direct Hiring for ${trade.name}?`,
      answer: `Under B2B CLRA Contracting (Track A), OperateServices runs full third-party payroll, CLRA Form-VI, EPF (13%), ESIC (3.25%), and Principal Employer indemnity. Under Direct Hiring (Track B), SMEs and workshops connect directly with vetted ${trade.name} technicians at ₹0 brokerage.`,
    },
    {
      question: `How are ${trade.name} candidates tested before site deployment in ${locName}?`,
      answer: `Every tradesman clears trade-specific practical verification—${trade.capabilityMatrix[0]?.equipmentAndSkills || 'equipment & safety checks'}—plus NCVT/SCVT credential audit, Aadhaar eKYC, and Factories Act Form 35 medical clearance.`,
    },
    {
      question: `Are minimum wages and state statutory filings audited under ${statutoryRule}?`,
      answer: `Yes. Monthly GST tax invoices include UAN-mapped EPF ECR receipts, ESIC challans, applicable state LWF remittances, and NEFT bank salary UTR logs matching ${statutoryRule} schedules.`,
    },
    {
      question: `Can PM-SETU and NCVT freshers be onboarded for EV, PLC, or Data Center projects in ${locName}?`,
      answer: `Yes. OperateServices partners with modernized ITI and Tata Technologies/PM-SETU trade cohorts alongside veteran senior leads so plants scale compliant teams without wage inflation or skill gaps.`,
    },
  ];
}

export function getRelatedTrades(trade: ITITradeProfile): ITITradeProfile[] {
  const list = trade.relatedTradeSlugs
    .map((slug) => ITI_TRADES.find((t) => t.slug === slug))
    .filter((t): t is ITITradeProfile => Boolean(t));
  if (list.length >= 4) return list;
  const fallback = ITI_TRADES.filter((t) => t.slug !== trade.slug && !list.some((x) => x.slug === t.slug));
  return [...list, ...fallback].slice(0, 6);
}

export function getNearbyCityHubs(city: ITICityHub): ITICityHub[] {
  const matched = city.nearbyHubSlugs
    .map((slug) => ITI_CITY_HUBS.find((c) => c.slug === slug))
    .filter((c): c is ITICityHub => Boolean(c));
  if (matched.length >= 3) return matched;
  const sameState = ITI_CITY_HUBS.filter(
    (c) => c.slug !== city.slug && c.stateSlug === city.stateSlug && !matched.some((m) => m.slug === c.slug)
  );
  return [...matched, ...sameState].slice(0, 6);
}
