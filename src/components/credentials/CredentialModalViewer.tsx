'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, X, CheckCircle2 } from 'lucide-react';

const CREDENTIALS = [
  {
    id: 'clra-factories',
    title: 'CLRA Form-VI License, BOCW & Form 35 Compliance',
    code: 'Contract Labour (R&A) Act 1970 & Factories Act 1948',
    summary: 'Authorized Central and State Contract Labour compliance covering skilled fabrication trades, plant shutdowns, and factory helper deployments with Form 35 medicals and Police KYC.',
    highlights: [
      'Digital Gate-Pass Audit Binder per industrial plant (Aadhaar + Police + Form 35)',
      'ASME Sec IX / IBR 3G/4G/6G coupon pass records & SWL rigger certificates',
      'Compliance across West Bengal, Odisha, Jharkhand, Gujarat, MH & TN corridors',
    ],
  },
  {
    id: 'ohs-ptw-sop',
    title: 'Factories Act PTW, LOTO & Welding QA/QC SOPs',
    code: 'Occupational Health, Safety & Quality Governance',
    summary: 'Documented plant operating frameworks governing hot-work welding permits, confined-space LOTO isolation, crane rigging SWL checks, and cleanroom IFM sanitation.',
    highlights: [
      'Pre-deployment safety inductions & daily Toolbox Talks (TBT)',
      'DISH-compliant Safety Supervisor audits & Form 35 medical clearance',
      'Mechanized IFM chemical dosing & preventive MEP maintenance logs',
    ],
  },
  {
    id: 'clra-epf',
    title: 'EPF Section 7A, ESIC 3.25% & CLRA Form V Shield',
    code: 'Principal Employer Statutory Protection',
    summary: 'Full pass-through statutory compliance eliminating co-employment litigation and audit penalties for manufacturing, 3PL, and PSU clients.',
    highlights: [
      'Monthly UAN EPF Electronic Challan-cum-Return (ECR) proof with GST invoice',
      'ESIC Pehchan medical coverage active from Day 1 of site attendance',
      'CLRA Form V, Form XIII Register & direct bank NEFT UTR wage verification',
    ],
  },
  {
    id: 'gem-psu',
    title: 'GeM, MSME & Institutional Tender Readiness',
    code: 'Government e-Marketplace SAC 998525 Compliant',
    summary: 'Structured financial & statutory compliance packs built to meet GFR, PSU, and university manpower tender eligibility norms.',
    highlights: [
      'Zero minimum-wage undercutting with transparent WB Zone A/B breakdowns',
      'Audited service charge disclosures meeting GeM floor norms',
      'Valid GST, PAN, PF, ESIC, and Professional Tax registrations',
    ],
  },
];

export default function CredentialModalViewer() {
  const [selected, setSelected] = useState<(typeof CREDENTIALS)[number] | null>(null);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CREDENTIALS.map((cred) => (
          <div
            key={cred.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C]">
                  <ShieldCheck className="w-4 h-4 text-[#F09200]" />
                  Verified Governance
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Audit Ready
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#001C36]">{cred.title}</h3>
              <p className="text-xs font-semibold text-slate-500 mt-1">{cred.code}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{cred.summary}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelected(cred)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00558C] hover:text-[#F09200] cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Inspect Verification Checklist</span>
              </button>
              <Link href="/request-audit" className="text-xs font-bold text-[#001C36] hover:underline">
                Request Copy →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F09200]">
              {selected.code}
            </span>
            <h3 className="text-2xl font-extrabold text-[#001C36] mt-1">{selected.title}</h3>
            <p className="text-sm text-slate-600 mt-3">{selected.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {selected.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[#081C31]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/request-audit"
                className="px-5 py-2 rounded-xl bg-[#001C36] text-white text-xs font-bold"
              >
                Request Official Dossier
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
