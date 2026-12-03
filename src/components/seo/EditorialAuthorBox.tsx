import Link from 'next/link';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export interface EditorialReviewer {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  initials: string;
  updatedAt?: string;
}

export const DEFAULT_EDITORIAL_REVIEWERS: Record<string, EditorialReviewer> = {
  careers: {
    name: 'Subhajit Chatterjee',
    role: 'Director — Industrial Turnaround & Mechanical Engineering',
    credentials: 'Chartered Mechanical Engineer (B.Tech Mech) · 16+ Years in Steel, Power & Fabrication Deployments',
    bio: 'Leads OperateServices trade testing protocols (6G IBR welding, Millwright alignment, SWL rigging) and industrial manpower mobilization across West Bengal and Pan-India corridors.',
    initials: 'SC',
    updatedAt: 'November 2026',
  },
  safety: {
    name: 'Anirban Mukherjee',
    role: 'Principal Head — HSE Safety & CLRA Statutory Payroll',
    credentials: 'Industrial Safety Engineer (NEBOSH IGC / DISH Certified) & CLRA Labour Law Advisor',
    bio: 'Audits Factories Act OH&S & PTW Permit-to-Work (PTW), LOTO interlocks, Factories Act Form 35 medicals, and zero-default EPF Section 7A / ESIC compliance across industrial corridors.',
    initials: 'AM',
    updatedAt: 'November 2026',
  },
  executive: {
    name: 'Priya Nair',
    role: 'VP — Integrated Facility Management & Bulk Logistics Staffing',
    credentials: '15+ Years in Grade-A Corporate IFM, Cleanrooms, MHE/Hamali & Pan-India Workforce SLAs',
    bio: 'Guides enterprise facility consolidation, shift muster fill rate scorecards, and 3PL warehousing/plant deployment programs across India.',
    initials: 'PN',
    updatedAt: 'November 2026',
  },
};

export function EditorialAuthorBox({
  reviewer = DEFAULT_EDITORIAL_REVIEWERS.careers,
}: {
  reviewer?: EditorialReviewer;
}) {
  return (
    <aside
      aria-label="Editorial Review and Author Attribution"
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs mt-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-5">
        <div
          className="w-14 h-14 rounded-full bg-[#001C36] text-white font-display font-bold text-xl flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          {reviewer.initials}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00558C]">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Reviewed &amp; Verified By
            </span>
            {reviewer.updatedAt && (
              <span className="text-slate-400 font-medium normal-case">
                · Updated {reviewer.updatedAt}
              </span>
            )}
          </div>
          <h3 className="font-display font-bold text-lg text-[#081C31] mt-1">
            {reviewer.name} — <span className="text-[#00558C] font-semibold">{reviewer.role}</span>
          </h3>
          <p className="text-xs font-semibold text-slate-600 mt-1 inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#F09200]" aria-hidden="true" />
            <span>{reviewer.credentials}</span>
          </p>
          <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{reviewer.bio}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link href="/about-us#leadership" className="text-[#00558C] hover:underline inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Meet Our Editorial &amp; Operations Leadership
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
