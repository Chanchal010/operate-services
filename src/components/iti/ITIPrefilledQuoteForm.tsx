'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, FileCheck2, MessageSquare, Building2, UserCheck } from 'lucide-react';
import { buildPreFilledWhatsAppUrl, submitLeadEvent, type LeadTrackMode } from '@/lib/leadCapture';

interface ITIPrefilledQuoteFormProps {
  tradeSlug: string;
  tradeName: string;
  citySlug?: string;
  cityName?: string;
  zoneOrLocality?: string;
  defaultMode?: LeadTrackMode;
}

export default function ITIPrefilledQuoteForm({
  tradeSlug,
  tradeName,
  citySlug,
  cityName = 'West Bengal / Pan-India',
  zoneOrLocality,
  defaultMode = 'enterprise-quote',
}: ITIPrefilledQuoteFormProps) {
  const [mode, setMode] = useState<LeadTrackMode>(defaultMode);
  const [cityField, setCityField] = useState(zoneOrLocality ? `${zoneOrLocality}, ${cityName}` : cityName);
  const [headcountOrExp, setHeadcountOrExp] = useState(
    defaultMode === 'iti-worker-apply' ? 'NCVT Pass · 2+ Years Experience' : '15–50 Technicians · 3 Shifts'
  );
  const [phone, setPhone] = useState('');
  const [nameOrCompany, setNameOrCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = buildPreFilledWhatsAppUrl({
    tradeName,
    cityName,
    mode,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    await submitLeadEvent({
      mode,
      tradeSlug,
      tradeName,
      citySlug,
      cityName: cityField,
      zoneOrLocality,
      phone: phone.trim(),
      headcountOrExperience: headcountOrExp.trim(),
      companyOrCandidateName: nameOrCompany.trim(),
      sourcePath: typeof window !== 'undefined' ? window.location.pathname : '',
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border-2 border-emerald-500/40 p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-9 h-9 text-emerald-600 shrink-0" />
          <div>
            <h3 className="text-lg font-extrabold text-[#001C36]">
              {mode === 'iti-worker-apply'
                ? 'Zero-Fee ITI Profile Logged'
                : 'Rate Card & Compliance Dossier Unlocked'}
            </h3>
            <p className="text-xs text-slate-600">
              {tradeName} · {cityField} · Callback scheduled on {phone}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 space-y-2">
          <div className="font-bold text-[#001C36] uppercase tracking-wider">Instant Action Resources</div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/rate-card-calculator"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#001C36] text-white font-bold hover:bg-[#00558C]"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-[#F09200]" />
              Open Statutory CTC Sheet
            </Link>
            <Link
              href="/credentials"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-[#001C36] font-bold hover:border-[#00558C]"
            >
              View CLRA Form-VI Pack
            </Link>
            <Link
              href="/onboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-[#001C36] font-extrabold hover:bg-[#1ebe5d]"
            >
              Join Trade WhatsApp Group →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xl space-y-4 text-left">
      <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setMode('enterprise-quote')}
          className={`flex-1 min-w-[110px] text-[11px] font-bold py-2 px-2.5 rounded-lg transition-colors cursor-pointer ${
            mode === 'enterprise-quote'
              ? 'bg-[#001C36] text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001C36]'
          }`}
        >
          B2B CLRA Contract
        </button>
        <button
          type="button"
          onClick={() => setMode('direct-hire-zero-brokerage')}
          className={`flex-1 min-w-[110px] text-[11px] font-bold py-2 px-2.5 rounded-lg transition-colors cursor-pointer ${
            mode === 'direct-hire-zero-brokerage'
              ? 'bg-[#00558C] text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001C36]'
          }`}
        >
          ₹0 Brokerage Direct Hire
        </button>
        <button
          type="button"
          onClick={() => setMode('iti-worker-apply')}
          className={`flex-1 min-w-[110px] text-[11px] font-bold py-2 px-2.5 rounded-lg transition-colors cursor-pointer ${
            mode === 'iti-worker-apply'
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001C36]'
          }`}
        >
          ITI Job Apply
        </button>
      </div>

      <div>
        <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
          {mode === 'iti-worker-apply'
            ? 'Direct ITI Worker Enrollment (₹0 Fee)'
            : mode === 'direct-hire-zero-brokerage'
              ? 'Instant SME Direct Connect (₹0 Commission)'
              : 'Unlock City Wage Card & Vendor Dossier'}
        </div>
        <h3 className="text-base sm:text-lg font-extrabold text-[#001C36] mt-0.5">
          {tradeName} — {cityName}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Pre-Selected Location
            </label>
            <input
              type="text"
              value={cityField}
              onChange={(e) => setCityField(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-[#001C36] bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              {mode === 'iti-worker-apply' ? 'Trade Cert & Experience' : 'Headcount / Shifts'}
            </label>
            <input
              type="text"
              value={headcountOrExp}
              onChange={(e) => setHeadcountOrExp(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-[#001C36]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              {mode === 'iti-worker-apply' ? 'Your Name' : 'Plant / Company Name'}
            </label>
            <input
              type="text"
              placeholder={mode === 'iti-worker-apply' ? 'e.g. Rajesh Mondal' : 'e.g. ABC Precision Works'}
              value={nameOrCompany}
              onChange={(e) => setNameOrCompany(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-[#001C36]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Mobile / WhatsApp *
            </label>
            <input
              type="tel"
              required
              placeholder="+91 98XXX XXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-[#001C36]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
        >
          {mode === 'iti-worker-apply' ? (
            <>
              <UserCheck className="w-4 h-4" />
              <span>One-Tap Apply — ₹0 Consultancy Fee</span>
            </>
          ) : mode === 'direct-hire-zero-brokerage' ? (
            <>
              <Building2 className="w-4 h-4" />
              <span>View Verified Technician Contacts (₹0 Brokerage)</span>
            </>
          ) : (
            <>
              <span>Get Statutory Rate Card &amp; SLA</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            submitLeadEvent({
              mode: 'whatsapp-click',
              tradeSlug,
              tradeName,
              citySlug,
              cityName,
              phone: 'whatsapp-redirect',
            })
          }
          className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:underline"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Pre-Filled WhatsApp Dispatch
        </a>
        <Link href="/procurement" className="font-bold text-[#00558C] hover:underline">
          Vendor Empanelment Dossier →
        </Link>
      </div>
    </div>
  );
}
