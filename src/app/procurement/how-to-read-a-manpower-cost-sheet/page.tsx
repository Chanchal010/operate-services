import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import RateCardCalculator from '@/components/calculator/RateCardCalculator';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'How to Read a Manpower Cost Sheet & Spot Statutory Undercutting',
  description:
    'Line-by-line guide for procurement teams auditing welder, fitter & Khalasi, IFM, and warehouse manpower vendor quotes in India.',
  alternates: { canonical: `${siteConfig.url}/procurement/how-to-read-a-manpower-cost-sheet` },
};

export default function CostSheetGuidePage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'Reading a Cost Sheet', url: '/procurement/how-to-read-a-manpower-cost-sheet' },
      ]}
      badge="Cost Audit Methodology"
      title="How to Read a Manpower & industrial manpower Cost Sheet"
      subtitle="Identify hidden traps in artificially cheap B2B proposals before issuing a PO: omitted 1/6th relievers, suppressed ESIC caps, and unbudgeted Bonus reserves."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36]">1. Verify Basic + VDA Base</h2>
          <p className="text-sm text-slate-600 mt-2">
            Confirm the quoted Basic+VDA matches the active Zone A/B (WB), Zone I (MH), or Zone 1 (KA) Gazette circular. Any quote below Gazette floor is illegal under the Minimum Wages Act.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36]">2. Check EPF (13%) &amp; ESIC (3.25%)</h2>
          <p className="text-sm text-slate-600 mt-2">
            Employer EPF adds 13.00% (up to ₹15,000 wage ceiling = ₹1,950 max) and Employer ESIC adds 3.25% on gross wages up to ₹21,000. Both must appear explicitly.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36]">3. Audit the 1/6th Weekly Reliever</h2>
          <p className="text-sm text-slate-600 mt-2">
            A post running 30/31 days per month requires 4 weekly-off reliever days per worker (16.67%). Vendors omitting relievers force double-shift fatigue or bill surprise overtime later.
          </p>
        </div>
      </div>

      <RateCardCalculator />
    </PageShell>
  );
}
