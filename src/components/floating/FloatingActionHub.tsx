'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MessageSquare,
  Phone,
  Mail,
  X,
  Send,
  Copy,
  Check,
  ExternalLink,
  UserPlus,
} from 'lucide-react';
import {
  ONBOARDING_WORK_TYPES,
  buildPreDefinedEmailDraft,
  buildPreDefinedWhatsAppText,
  getWorkTypeById,
  type OnboardingWorkTypeId,
  type QuickContactIntent,
} from '@/data/onboardingWorkTypes';
import { siteConfig } from '@/lib/config';
import {
  buildPreFilledWhatsAppUrl,
  logCallClick,
  submitSheetLead,
} from '@/lib/leadCapture';

type ActiveModal = 'whatsapp' | 'email' | null;

export default function FloatingActionHub() {
  const pathname = usePathname();
  const [modal, setModal] = useState<ActiveModal>(null);
  const [intent, setIntent] = useState<QuickContactIntent>('B2B_Enterprise');
  const [workTypeId, setWorkTypeId] = useState<OnboardingWorkTypeId>('welding-fabrication');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Kolkata / Barrackpore / Dankuni');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [joinGroupOptIn, setJoinGroupOptIn] = useState(true);

  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ mode?: ActiveModal }>)?.detail;
      if (detail?.mode === 'email' || detail?.mode === 'whatsapp') {
        setSavedNotice(null);
        setCopiedEmail(false);
        setModal(detail.mode);
      }
    };
    window.addEventListener('os-open-floating-modal', handler);
    return () => window.removeEventListener('os-open-floating-modal', handler);
  }, []);

  const selectedWork = getWorkTypeById(workTypeId);

  const previewWhatsApp = buildPreDefinedWhatsAppText({
    intent,
    workTypeTitle: selectedWork.title,
    name: name || '[Your Name]',
    phone: phone || '[Your Phone]',
    city: city || 'West Bengal / Pan-India',
    requirementNote: note,
  });

  const previewEmail = buildPreDefinedEmailDraft({
    intent,
    workTypeTitle: selectedWork.title,
    name: name || '[Your Name]',
    email: email || '[Your Email]',
    phone: phone || '[Your Phone]',
    city: city || 'West Bengal / Pan-India',
    notes: note,
  });

  const openModal = (which: ActiveModal) => {
    setSavedNotice(null);
    setCopiedEmail(false);
    setModal(which);
  };

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;
    setSubmitting(true);

    const formattedMessage = buildPreDefinedWhatsAppText({
      intent,
      workTypeTitle: selectedWork.title,
      name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      requirementNote: note.trim(),
    });

    const { referenceId } = await submitSheetLead({
      sheetTab: 'WhatsApp_Leads',
      userType: intent,
      workCategory: selectedWork.title,
      payload: {
        name: name.trim(),
        phone: phone.trim(),
        city: city.trim(),
        workTypeId: selectedWork.id,
        workTypeTitle: selectedWork.title,
        requirementNote: note.trim(),
        formattedMessage,
      },
    });

    if (intent === 'ITI_Worker_Candidate' && joinGroupOptIn) {
      await submitSheetLead({
        sheetTab: 'WhatsApp_Group_Joins',
        userType: intent,
        workCategory: selectedWork.title,
        payload: {
          onboardingRefId: referenceId,
          fullName: name.trim(),
          phone: phone.trim(),
          city: city.trim(),
          workTypeId: selectedWork.id,
          workTypeTitle: selectedWork.title,
          groupUrl: selectedWork.whatsappGroupUrl || 'floating-modal-dispatch-request',
        },
      });
    }

    setSubmitting(false);
    setSavedNotice(`Saved (${referenceId}) — opening WhatsApp...`);

    const waUrl = buildPreFilledWhatsAppUrl({
      customText: `${formattedMessage}\nRef: #${referenceId}`,
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || submitting) return;
    setSubmitting(true);

    const draft = buildPreDefinedEmailDraft({
      intent,
      workTypeTitle: selectedWork.title,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      notes: note.trim(),
    });

    const { referenceId } = await submitSheetLead({
      sheetTab: 'Email_Leads',
      userType: intent,
      workCategory: selectedWork.title,
      payload: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        workTypeId: selectedWork.id,
        workTypeTitle: selectedWork.title,
        subject: draft.subject,
        emailBody: draft.body,
      },
    });

    setSubmitting(false);
    setSavedNotice(`Saved (${referenceId}) to Email Leads Sheet — opening email composer...`);

    const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `${draft.subject} [${referenceId}]`
    )}&body=${encodeURIComponent(draft.body)}`;
    window.location.href = mailtoHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${previewEmail.subject}\n\n${previewEmail.body}`);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      {/* 3 Bottom-Right Floating Action Buttons */}
      <div
        className="fixed bottom-5 right-5 z-[950] flex flex-col items-end gap-2.5"
        aria-label="Quick Contact & Lead Channels"
      >
        {/* 1. Email Button */}
        <button
          type="button"
          onClick={() => openModal('email')}
          aria-label="Open Pre-Formatted Email Inquiry Modal"
          className="group inline-flex items-center gap-2 rounded-full bg-[#00558C] hover:bg-[#003f69] text-white px-4 py-2.5 shadow-xl border border-white/20 transition-all cursor-pointer"
        >
          <Mail className="w-4 h-4 text-[#F09200] shrink-0" />
          <span className="text-xs font-extrabold tracking-wide uppercase">Email</span>
        </button>

        {/* 2. Call Button */}
        <a
          href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
          onClick={() => logCallClick('floating_right_call_button')}
          aria-label={`Call OperateServices Desk at ${siteConfig.phone}`}
          className="group inline-flex items-center gap-2 rounded-full bg-[#F09200] hover:bg-[#d98200] text-[#001C36] px-4 py-2.5 shadow-xl border border-amber-300 transition-all"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span className="text-xs font-extrabold tracking-wide uppercase">Call Now</span>
        </a>

        {/* 3. WhatsApp Button (Opens Pre-Defined Structure Modal -> Saves to Sheet -> Redirects) */}
        <button
          type="button"
          onClick={() => openModal('whatsapp')}
          aria-label="Open Pre-Formatted WhatsApp Lead Modal"
          className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#001C36] px-4 py-3 shadow-2xl border border-emerald-300 transition-all cursor-pointer"
        >
          <MessageSquare className="w-5 h-5 shrink-0" />
          <span className="text-xs font-extrabold tracking-wide uppercase">WhatsApp</span>
        </button>
      </div>

      {/* Interactive Pre-Defined WhatsApp / Email Modal */}
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modal === 'whatsapp' ? 'WhatsApp Lead Dispatch' : 'Structured Email Composer'}
          className="fixed inset-0 z-[1000] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#001C36] text-white flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#F09200]">
                  {modal === 'whatsapp'
                    ? 'Pre-Defined WhatsApp Dispatch · Saved to Lead Sheet'
                    : 'Pre-Defined Email Composer · Saved to Lead Sheet'}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold mt-0.5">
                  {modal === 'whatsapp'
                    ? 'Connect on WhatsApp by Work Category'
                    : 'Send Structured Requirement Email'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={modal === 'whatsapp' ? handleWhatsAppSubmit : handleEmailSubmit}
              className="p-6 overflow-y-auto space-y-4 text-left"
            >
              {/* Intent Selector */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#00558C] mb-1.5">
                  Select Purpose
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'B2B_Enterprise' as const, label: 'B2B CLRA Staffing' },
                    { id: 'SME_Direct_Hire' as const, label: 'Direct Hire (₹0 Fee)' },
                    { id: 'ITI_Worker_Candidate' as const, label: 'Worker / Job Join' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIntent(item.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                        intent === item.id
                          ? 'bg-[#001C36] border-[#001C36] text-white'
                          : 'bg-[#F8FAFC] border-slate-200 text-[#001C36] hover:border-[#00558C]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Work Category Select */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#00558C] mb-1">
                  Work Category
                </label>
                <select
                  value={workTypeId}
                  onChange={(e) => setWorkTypeId(e.target.value as OnboardingWorkTypeId)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white font-semibold text-[#001C36]"
                >
                  {ONBOARDING_WORK_TYPES.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#001C36] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#001C36] mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {modal === 'email' && (
                  <div>
                    <label className="block text-xs font-bold text-[#001C36] mb-1">Work / Personal Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.in"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                )}
                <div className={modal === 'whatsapp' ? 'sm:col-span-2' : ''}>
                  <label className="block text-xs font-bold text-[#001C36] mb-1">City / Plant Location</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#001C36] mb-1">
                  Headcount / Shifts / Experience (Optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Need 15 MIG Welders in Dankuni OR NCVT Electrician 3 yrs exp"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              {modal === 'whatsapp' && intent === 'ITI_Worker_Candidate' && (
                <label className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={joinGroupOptIn}
                    onChange={(e) => setJoinGroupOptIn(e.target.checked)}
                    className="rounded border-emerald-400"
                  />
                  <span>Also add me to the {selectedWork.shortLabel} WhatsApp Dispatch Group log</span>
                </label>
              )}

              {/* Pre-Defined Auto-Formatted Preview */}
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase text-slate-500">
                  <span>Auto-Formatted Message Preview</span>
                  {modal === 'email' && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-[#00558C] hover:underline cursor-pointer"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedEmail ? 'Copied!' : 'Copy Email Text'}
                    </button>
                  )}
                </div>
                <pre className="whitespace-pre-wrap text-xs text-slate-700 font-mono leading-relaxed max-h-36 overflow-y-auto">
                  {modal === 'whatsapp'
                    ? previewWhatsApp
                    : `Subject: ${previewEmail.subject}\n\n${previewEmail.body}`}
                </pre>
              </div>

              {savedNotice && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 space-y-2">
                  <div>{savedNotice}</div>
                  {modal === 'whatsapp' &&
                    intent === 'ITI_Worker_Candidate' &&
                    selectedWork.whatsappGroupUrl && (
                      <a
                        href={selectedWork.whatsappGroupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-[#001C36] font-extrabold transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Join {selectedWork.shortLabel} WhatsApp Group →</span>
                      </a>
                    )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  href="/onboard"
                  onClick={() => setModal(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00558C] hover:underline"
                >
                  <UserPlus className="w-3.5 h-3.5 text-[#F09200]" />
                  <span>Full Trade Onboarding Portal →</span>
                </Link>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-xs sm:text-sm cursor-pointer shadow-md transition-colors ${
                    modal === 'whatsapp'
                      ? 'bg-[#25D366] hover:bg-[#1ebe5d] text-[#001C36]'
                      : 'bg-[#001C36] hover:bg-[#00558C] text-white'
                  }`}
                >
                  {modal === 'whatsapp' ? <ExternalLink className="w-4 h-4" /> : <Send className="w-4 h-4 text-[#F09200]" />}
                  <span>
                    {submitting
                      ? 'Saving Lead...'
                      : modal === 'whatsapp'
                        ? 'Save Lead & Open WhatsApp'
                        : 'Save Lead & Open Email'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
