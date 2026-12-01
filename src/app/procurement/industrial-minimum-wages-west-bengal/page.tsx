import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import {
  WB_CURRENT_PERIOD,
  WB_WAGES_ZONE_A,
  WB_WAGES_ZONE_B,
  computeWBEmployerCost,
} from '@/lib/wb-wages';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `West Bengal Industrial Minimum Wages (${WB_CURRENT_PERIOD}) — Zone A & Zone B CTC`,
  description:
    'Gazette-aligned West Bengal Minimum Wages schedule for MIG/TIG Welders, Millwright Fitters, Khalasis, IFM housekeeping, and factory/warehouse workers across Zone A and Zone B.',
  alternates: { canonical: `${siteConfig.url}/procurement/industrial-minimum-wages-west-bengal` },
};

const SKILLS = ['unskilled', 'semiSkilled', 'skilled', 'highlySkilled'] as const;

export default function WBMinimumWagesPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'West Bengal Minimum Wages', url: '/procurement/industrial-minimum-wages-west-bengal' },
      ]}
      badge={`West Bengal Labour Commissioner · Effective ${WB_CURRENT_PERIOD}`}
      title="West Bengal Industrial Minimum Wages (Zone A vs Zone B) & Employer CTC"
      subtitle="Mandatory floor wages plus Employer EPF (13%), ESIC (3.25%), Statutory Bonus (8.33%), and WB Labour Welfare Fund for Kolkata, Dankuni, Haldia, Durgapur, Uluberia & Siliguri."
      ctaPrimary={{ label: 'Simulate Custom Headcount', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-[#001C36] text-white p-5">
            <h2 className="text-lg font-extrabold">WB Zone A — Municipal &amp; WBIDC Parks</h2>
            <p className="text-xs text-slate-300 mt-1">
              Kolkata, Howrah, Bidhannagar (Sector V), New Town, Durgapur, Asansol, Siliguri, Haldia
            </p>
          </div>
          <div className="p-5 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2">Skill Class</th>
                  <th className="py-2">Monthly Basic+VDA</th>
                  <th className="py-2">EPF+ESIC+Bonus</th>
                  <th className="py-2">Total Employer CTC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SKILLS.map((sk) => {
                  const res = computeWBEmployerCost('A', sk);
                  const w = WB_WAGES_ZONE_A[sk];
                  return (
                    <tr key={sk}>
                      <td className="py-3 font-bold capitalize text-[#001C36]">{sk}</td>
                      <td className="py-3 font-mono">₹{w.monthly.toLocaleString('en-IN')}</td>
                      <td className="py-3 font-mono text-slate-600">
                        ₹{(res.epf + res.esic + res.bonus + res.lwfPerMonth).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 font-mono font-bold text-[#00558C]">
                        ₹{res.totalCTC.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-[#00558C] text-white p-5">
            <h2 className="text-lg font-extrabold">WB Zone B — Non-Municipal Blocks</h2>
            <p className="text-xs text-slate-200 mt-1">
              Rural Gram Panchayat areas, outlying agri-logistics hubs &amp; district greenfield sites
            </p>
          </div>
          <div className="p-5 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2">Skill Class</th>
                  <th className="py-2">Monthly Basic+VDA</th>
                  <th className="py-2">EPF+ESIC+Bonus</th>
                  <th className="py-2">Total Employer CTC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SKILLS.map((sk) => {
                  const res = computeWBEmployerCost('B', sk);
                  const w = WB_WAGES_ZONE_B[sk];
                  return (
                    <tr key={sk}>
                      <td className="py-3 font-bold capitalize text-[#001C36]">{sk}</td>
                      <td className="py-3 font-mono">₹{w.monthly.toLocaleString('en-IN')}</td>
                      <td className="py-3 font-mono text-slate-600">
                        ₹{(res.epf + res.esic + res.bonus + res.lwfPerMonth).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 font-mono font-bold text-[#00558C]">
                        ₹{res.totalCTC.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
