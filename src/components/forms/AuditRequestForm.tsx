'use client';

import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { submitSheetLead } from '@/lib/leadCapture';

export default function AuditRequestForm({
  presetMode = 'compliance-audit',
}: {
  presetMode?: 'compliance-audit' | 'bulk-company' | 'contractor';
}) {
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Kolkata / Dankuni, West Bengal');
  const [headcount, setHeadcount] = useState('25–100 Personnel');
  const [scope, setScope] = useState(
    presetMode === 'contractor'
      ? 'Masons, Electricians, Fitters & Site Helpers'
      : presetMode === 'bulk-company'
        ? 'Welders, MW Fitters, Khalasis, Loaders & IFM Crews'
        : 'EPF / ESIC / CLRA Form V & CLRA Form-VI Gate Audit'
  );
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !phone.trim() || !email.trim()) return;
    trackEvent('audit_request_submitted', { mode: presetMode, city, headcount });
    const res = await submitSheetLead({
      sheetTab: 'Compliance_Audits',
      userType: presetMode === 'contractor' ? 'EPC_Contractor' : 'B2B_Enterprise',
      workCategory: scope,
      payload: {
        mode: presetMode,
        company: company.trim(),
        contactName: contactName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city,
        headcount,
        scope,
        notes: notes.trim(),
      },
    });
    setRefId(res.referenceId);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <h3 className="text-2xl font-extrabold text-[#001C36]">
          Request Logged — Operations Desk Notified
        </h3>
        <p className="mt-2 text-sm text-slate-700 max-w-lg mx-auto">
          Reference ID <span className="font-mono font-bold">{refId || 'OS-LOGGED'}</span>. Our West Bengal &amp; Pan-India Compliance Lead will contact <span className="font-bold">{contactName || company}</span> at <span className="font-bold">{phone}</span> within 4 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 px-5 py-2.5 rounded-xl bg-[#001C36] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          Submit Another Requirement
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-5">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00558C]">
        <ShieldCheck className="w-4 h-4 text-[#F09200]" />
        <span>24-Hour Enterprise Response SLA</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
            Company / Establishment Name *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Bengal Logistics Pvt Ltd"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
            Contact Person &amp; Designation *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Plant HR / Admin Head"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
            Direct Mobile / Phone *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98300 00000"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
            Corporate Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.in"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
            Site Location / Corridor
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
            Required Headcount Volume
          </label>
          <select
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:border-[#00558C] focus:outline-none"
          >
            <option>10–25 Personnel</option>
            <option>25–100 Personnel</option>
            <option>100–300+ Personnel</option>
            <option>Multi-Site Enterprise SLA</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
          Scope &amp; Statutory Focus
        </label>
        <input
          type="text"
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-1.5">
          Shift Timings, Trade Work Stations or Audit Details
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Specify shift count (e.g., 3x8hr continuous), zone (WB Zone A/B), or start timeline..."
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#00558C] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#001C36] hover:bg-[#00558C] text-white font-bold text-sm uppercase tracking-wider transition-colors cursor-pointer"
      >
        <span>Submit B2B Requirement &amp; Schedule Call</span>
        <ArrowRight className="w-4 h-4 text-[#F09200]" />
      </button>
    </form>
  );
}
