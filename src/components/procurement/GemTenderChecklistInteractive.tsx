'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const GEM_CHECKS = [
  'Minimum Wage Gazette Verification (Central Sphere / WB Zone A or B)',
  'Employer EPF @ 13.00% & ESIC @ 3.25% Mandatory Line Items Verified',
  'Bonus Provision (8.33%) & Weekly Reliever Allocation (1/6th Post)',
  'Valid State CLRA Form-VI compliant Coverage for Target Deployment District',
  'Non-Zero Service Charge Compliance (>= 3.85% GeM Norm / Practical SLA Margin)',
  'Past 12-Month Zero-Default UAN ECR & ESIC Remittance Undertakings',
  'Active ISO 9001:2015 / ISO 45001 Certificates & CA Audited Turnover',
];

export default function GemTenderChecklistInteractive() {
  const [checked, setChecked] = useState<number[]>([0, 1, 2]);

  const toggle = (idx: number) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-extrabold text-[#001C36]">
          Interactive GeM &amp; PSU Industrial Fabrication / Manpower Bid Checklist
        </h3>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#001C36] text-[#F09200]">
          {checked.length} / {GEM_CHECKS.length} Verified
        </span>
      </div>
      <div className="space-y-2.5">
        {GEM_CHECKS.map((item, idx) => {
          const isDone = checked.includes(idx);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggle(idx)}
              className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                isDone ? 'bg-emerald-50/70 border-emerald-200' : 'bg-[#F8FAFC] border-slate-200 hover:bg-slate-100'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <span className="text-sm font-medium text-[#081C31]">{item}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
