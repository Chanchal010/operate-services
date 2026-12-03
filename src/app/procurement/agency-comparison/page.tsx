import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, XCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'industrial manpower & Manpower Agency Comparison Matrix — Enterprise Vendor Audit',
  description:
    'Side-by-side vendor evaluation scorecard comparing compliant B2B CLRA Form-VI & CLRA partners against unorganized brokers on EPF 7A, relievers, and wage compliance.',
  alternates: { canonical: `${siteConfig.url}/procurement/agency-comparison` },
};

const MATRIX_ROWS = [
  { metric: 'Valid State CLRA Form-VI & Factories Act compliant & Police PCC', os: '100% Gate-Site File + PCC Before Entry', broker: 'Often expired or subcontracted' },
  { metric: 'EPF 13% & ESIC 3.25% Remittance Proof', os: 'Monthly Employee-Wise UAN ECR & TRRN', broker: 'Bundled / delayed / absent' },
  { metric: 'Weekly-Off Reliever (1/6th Rule)', os: 'Built cleanly into 30/31-day roster', broker: 'Hidden overtime or unmanned gaps' },
  { metric: 'Direct Bank NEFT Wages (By 7th)', os: '100% Electronic UTR Traceability', broker: 'Cash disbursals with deduction disputes' },
  { metric: 'Night Surprise Checks & QRT Desk', os: 'GPS Supervisory Audits wands + 24x7 Field Officers', broker: 'Zero post-deployment night audits' },
  { metric: 'Principal Employer CLRA Sec 21(4) Risk', os: 'Zero Risk — Full Form V & XIII Compliance', broker: 'Direct PE prosecution exposure' },
];

export default function AgencyComparisonPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'Agency Comparison Matrix', url: '/procurement/agency-comparison' },
      ]}
      badge="Enterprise Vendor Due Diligence"
      title="CLRA Form-VI industrial manpower & Manpower Agency Comparison Matrix"
      subtitle="Evaluate shortlisted B2B welder, fitter & Khalasi, IFM, and bulk labour vendors using statutory and operational criteria."
      ctaPrimary={{ label: 'Calculate Fair CTC Floor', href: '/rate-card-calculator' }}
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#001C36] text-white text-xs uppercase tracking-wider">
              <th className="p-4 sm:p-5">Evaluation Criterion</th>
              <th className="p-4 sm:p-5 text-[#F09200]">OperateServices Governance Standard</th>
              <th className="p-4 sm:p-5 text-slate-300">Unorganized Local Broker / Low-Bid Vendor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {MATRIX_ROWS.map((row) => (
              <tr key={row.metric} className="hover:bg-slate-50">
                <td className="p-4 sm:p-5 font-bold text-[#001C36]">{row.metric}</td>
                <td className="p-4 sm:p-5 text-emerald-800 font-semibold">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    {row.os}
                  </span>
                </td>
                <td className="p-4 sm:p-5 text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    {row.broker}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
