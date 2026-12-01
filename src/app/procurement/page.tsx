import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import GemTenderChecklistInteractive from '@/components/procurement/GemTenderChecklistInteractive';
import MonthlyComplianceDossierViewer from '@/components/procurement/MonthlyComplianceDossierViewer';
import { siteConfig } from '@/lib/config';
import { ArrowRight, Calculator, FileCheck2, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Govt, PSU & Enterprise B2B Procurement Hub',
  description:
    'Audit-verified B2B procurement center for industrial fabrication manpower, Integrated Facility Management (IFM), and bulk contract staffing. Includes WB/MH/KA/Pan-India wage schedules, GeM checklist, and vendor evaluation matrix.',
  alternates: { canonical: `${siteConfig.url}/procurement` },
};

const PROCUREMENT_GUIDES = [
  {
    href: '/procurement/agency-comparison',
    title: 'Agency Comparison Matrix',
    desc: 'Side-by-side audit rubric contrasting compliant B2B vendors against unorganized contractors on EPF 7A, CLRA Form-VI, and SLA fill rates.',
  },
  {
    href: '/procurement/gem-manpower-tender-checklist',
    title: 'GeM Industrial & Facility Manpower Tender Checklist',
    desc: 'SAC 998519 / 998525 statutory evaluation checklist covering 3.85% service charge floor, minimum wages, and EMD/PBG norms.',
  },
  {
    href: '/procurement/how-to-read-a-manpower-cost-sheet',
    title: 'How to Read a Manpower Cost Sheet',
    desc: 'Spot illegal undercutting, missing 1/6th weekly relievers, and omitted ESIC/Bonus provisions in contractor quotes.',
  },
  {
    href: '/procurement/monthly-compliance-pack-template',
    title: 'Monthly Compliance Pack Template',
    desc: 'Mandatory 6-document audit binder (EPF TRRN, ESIC Challan, NEFT UTR, CLRA Register) attached to every billing cycle.',
  },
  {
    href: '/procurement/clra-license-verification-checklist',
    title: 'CLRA Form-VI License Verification Checklist',
    desc: 'Step-by-step State & Central Labour Commissioner verification checks before awarding plant manpower contracts.',
  },
  {
    href: '/procurement/industrial-minimum-wages-west-bengal',
    title: 'West Bengal Minimum Wages Guide (Zone A & B)',
    desc: 'Official WB Labour Commissioner Basic + VDA circulars, EPF 13%, ESIC 3.25%, Bonus & WB LWF breakdowns.',
  },
  {
    href: '/procurement/industrial-minimum-wages-maharashtra',
    title: 'Maharashtra Minimum Wages (Shops & Engineering)',
    desc: 'Zone I/II/III minimum wage schedules for Pune Chakan, Mumbai Bhiwandi, Thane & Nagpur industrial belts.',
  },
  {
    href: '/procurement/industrial-minimum-wages-karnataka',
    title: 'Karnataka Minimum Wages & KLWF Schedule',
    desc: 'Zone 1/2/3 gazetted rates for Bengaluru Peenya, Whitefield, Hoskote, Ballari & Mysuru establishments.',
  },
  {
    href: '/procurement/workforce-capacity-and-payroll-model',
    title: 'Workforce Capacity & 60-Day Float Model',
    desc: 'Interactive station-to-headcount sizing engine accounting for 1/6th statutory relievers and working capital.',
  },
];

export default function ProcurementPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement Hub', url: '/procurement' },
      ]}
      badge="Enterprise & PSU Vendor Due Diligence"
      title="Enterprise, PSU & GeM Procurement Governance Hub"
      subtitle="Tools, Gazette wage tables, compliance packs, and tender checklists engineered for plant heads, CHROs, and procurement directors."
      ctaPrimary={{ label: 'Launch Statutory CTC Calculator', href: '/rate-card-calculator' }}
      ctaSecondary={{ label: 'Book Zero-Cost Compliance Audit', href: '/request-audit' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <Calculator className="w-7 h-7 text-[#F09200] mb-3" />
          <h2 className="text-lg font-bold text-[#001C36]">Exact Statutory CTC Engine</h2>
          <p className="text-sm text-slate-600 mt-2">
            Verify per-welder, per-fitter, and per-helper monthly billing across West Bengal Zone A/B, Maharashtra, Karnataka &amp; Pan-India with CSV exports.
          </p>
          <Link href="/rate-card-calculator" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00558C] hover:underline">
            Open Calculator <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <ShieldCheck className="w-7 h-7 text-[#00558C] mb-3" />
          <h2 className="text-lg font-bold text-[#001C36]">CLRA &amp; EPF Sec 7A Shield</h2>
          <p className="text-sm text-slate-600 mt-2">
            Eliminate Principal Employer vicarious liability with 100% digital TRRN, ESIC Challan &amp; Form 35 medical verification.
          </p>
          <Link href="/compliance" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00558C] hover:underline">
            Inspect Indemnity Model <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <FileCheck2 className="w-7 h-7 text-emerald-600 mb-3" />
          <h2 className="text-lg font-bold text-[#001C36]">GeM SAC 998525 Readiness</h2>
          <p className="text-sm text-slate-600 mt-2">
            Structured financial &amp; technical tender packs ready for Central PSU, state board, and industrial RFP scrutiny.
          </p>
          <Link href="/tenders" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00558C] hover:underline">
            View GeM Readiness <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <section>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001C36] mb-6">
          9 Statutory Procurement Playbooks &amp; State Wage Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCUREMENT_GUIDES.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-md p-6 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-[#001C36] group-hover:text-[#00558C]">
                  {g.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{g.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#F09200]">
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <GemTenderChecklistInteractive />
      <MonthlyComplianceDossierViewer />
    </PageShell>
  );
}
