'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, X, CheckCircle2 } from 'lucide-react';

const CREDENTIALS = [
  {
    id: 'psara',
    title: 'PSARA Statutory License & Guard Training Compliance',
    code: 'Private Security Agencies (Regulation) Act, 2005',
    summary: 'Authorized private security governance covering West Bengal and multi-state operational deployments with mandatory Police PCC & 160-hour guard curriculum.',
    highlights: [
      'Physical & QR-digital Gate Audit Folder per industrial plant',
      'Mandatory Police Character Certificate (PCC) verification before post induction',
      'Compliance under West Bengal Controlling Authority Home Department norms',
    ],
  },
  {
    id: 'iso-qms',
    title: 'ISO 9001:2015 & ISO 45001 Operational Systems',
    code: 'Quality Management & Occupational Health/Safety',
    summary: 'Audited operating frameworks governing shift handovers, guard patrolling verification, LOTO electrical permits, and cleanroom MSDS sanitation.',
    highlights: [
      'Quarterly internal SLA audits across client sites',
      'Documented emergency & fire-drill response checklists',
      'Mechanized IFM chemical dosing & equipment PPM logs',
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
