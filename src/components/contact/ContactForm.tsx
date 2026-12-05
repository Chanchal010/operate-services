'use client';

import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { submitSheetLead } from '@/lib/leadCapture';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [refId, setRefId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Enterprise Industrial Manpower / Shutdown / IFM Proposal');
  const [message, setMessage] = useState('');

  if (sent) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <h3 className="text-xl font-extrabold text-[#001C36]">
          Message Logged by Barrackpore Command Desk {refId ? `(#${refId})` : ''}
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Thank you, <span className="font-bold">{name}</span>. A regional operations coordinator will respond shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !phone.trim() || submitting) return;
        setSubmitting(true);
        const res = await submitSheetLead({
          sheetTab: 'Contact_Inquiries',
          userType: 'B2B_Enterprise',
          workCategory: subject,
          payload: { name: name.trim(), email: email.trim(), phone: phone.trim(), subject, message: message.trim() },
        });
        setRefId(res.referenceId);
        setSubmitting(false);
        setSent(true);
      }}
      className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Phone Number *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 70444 19449"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Work Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contact@company.in"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">Message &amp; Site Requirements</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your plant, warehouse, or campus headcount and compliance goals..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#001C36] hover:bg-[#00558C] text-white font-bold text-sm cursor-pointer transition-colors"
      >
        <span>Send Inquiry to Operations Desk</span>
        <ArrowRight className="w-4 h-4 text-[#F09200]" />
      </button>
    </form>
  );
}
