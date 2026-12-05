'use client';

import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { submitSheetLead } from '@/lib/leadCapture';

export default function QuotationForm({ defaultService = 'CLRA Form-VI Industrial skilled fabrication & plant trades' }: { defaultService?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [service, setService] = useState(defaultService);
  const [city, setCity] = useState('Kolkata / Dankuni');
  const [headcount, setHeadcount] = useState('25 Welders, Fitters & Khalasis / 3 Shifts');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    trackEvent('quotation_requested', { service, city });
    const res = await submitSheetLead({
      sheetTab: 'Quote_Requests',
      userType: 'B2B_Enterprise',
      workCategory: service,
      payload: { service, city, headcount, name: name.trim(), phone: phone.trim(), email: email.trim() },
    });
    setRefId(res.referenceId);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <h3 className="text-xl font-extrabold text-[#001C36]">
          Custom Rate Card &amp; SLA Proposal Queued {refId ? `(#${refId})` : ''}
        </h3>
        <p className="mt-2 text-sm text-slate-700">
          Our pricing desk is preparing a statutory compliant quote for <span className="font-bold">{service}</span> in <span className="font-bold">{city}</span>. Expect a PDF cost sheet at <span className="font-bold">{email}</span> within 4 business hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xl space-y-4">
      <h3 className="text-xl font-extrabold text-[#001C36]">Request Commercial Rate Card &amp; SLA</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Primary Service Line</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
          >
            <option>CLRA Form-VI Industrial skilled fabrication & plant trades</option>
            <option>Integrated Facility Management (IFM)</option>
            <option>Warehouse Loading / Unloading (Hamali)</option>
            <option>Factory Production &amp; MEP Technicians</option>
            <option>CLRA Contract Payroll &amp; Compliance</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Site City / Industrial Belt</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Estimated Headcount &amp; Shifts</label>
        <input
          type="text"
          value={headcount}
          onChange={(e) => setHeadcount(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Your Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Phone *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Work Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.in"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] font-bold text-sm cursor-pointer transition-colors"
      >
        <span>Generate Custom Rate Sheet Proposal</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
