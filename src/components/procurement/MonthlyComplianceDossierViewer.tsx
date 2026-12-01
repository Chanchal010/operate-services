'use client';

import React, { useState } from 'react';
import { FileCheck2, Download, CheckCircle2 } from 'lucide-react';

const DOSSIER_DOCS = [
  { id: 'ecr', code: 'EPF ECR + TRRN', name: 'Employee-wise UAN EPF Electronic Challan & Bank Payment Receipt', frequency: 'Monthly (By 15th)' },
  { id: 'esic', code: 'ESIC Form-5 / Challan', name: 'IP-wise ESIC 3.25% + 0.75% Remittance & Active Pehchan Verification', frequency: 'Monthly (By 15th)' },
  { id: 'neft', code: 'NEFT Bank UTR', name: 'Signed Wage Register (Form XVII) + Bank Transfer UTR Proof', frequency: 'Monthly (By 7th)' },
  { id: 'clra', code: 'CLRA Form V / XIII', name: 'Contract Labour License Register & Half-Yearly Return Proof', frequency: 'Bi-Annual' },
  { id: 'clra-form-vi', code: 'CLRA Form-VI + Form 35', name: 'CLRA Form-VI License, Form 35 Medicals & Police PCC Dossiers', frequency: 'Pre-Deployment' },
  { id: 'gst', code: 'GSTR-1 Tax Invoice', name: 'SAC 998525 Compliant GST Invoice Matching Approved Biometric Muster', frequency: 'Monthly' },
];

export default function MonthlyComplianceDossierViewer() {
  const [activeDoc, setActiveDoc] = useState(DOSSIER_DOCS[0]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      <div className="bg-[#001C36] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#F09200]">
            Monthly Statutory Audit Pack
          </p>
          <h3 className="text-xl font-extrabold mt-1">
            6 Mandatory Compliance Attachments Delivered With Every Invoice
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shrink-0">
          <CheckCircle2 className="w-4 h-4" /> Section 7A Safe
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-2">
          {DOSSIER_DOCS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setActiveDoc(doc)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                activeDoc.id === doc.id
                  ? 'bg-[#001C36] text-white border-[#001C36]'
                  : 'bg-[#F8FAFC] text-[#081C31] border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div>
                <div className="text-xs font-bold text-[#F09200]">{doc.code}</div>
                <div className="text-sm font-semibold mt-0.5 line-clamp-1">{doc.name}</div>
              </div>
              <FileCheck2 className="w-4 h-4 shrink-0 opacity-75" />
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00558C]">
              Cadence: {activeDoc.frequency}
            </span>
            <h4 className="text-2xl font-extrabold text-[#001C36] mt-2">{activeDoc.code}</h4>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed">{activeDoc.name}</p>
            <div className="mt-5 p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="font-bold text-[#001C36]">Principal Employer Protection Check:</p>
              <p>✓ Reconciled employee-by-employee against site biometric muster roll</p>
              <p>✓ Zero discrepancy between gross salary billed and statutory remittance deposited</p>
              <p>✓ Audit-verified PDF stored in client compliance vault for labour inspections</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 text-xs font-bold text-[#00558C]">
            <Download className="w-4 h-4 text-[#F09200]" />
            <span>Sample pack available upon booking a free Vendor Compliance Audit</span>
          </div>
        </div>
      </div>
    </div>
  );
}
