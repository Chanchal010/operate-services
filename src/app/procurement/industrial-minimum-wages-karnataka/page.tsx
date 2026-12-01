import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { KA_CURRENT_PERIOD, computeKAEmployerCost } from '@/lib/ka-wages';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `Karnataka Industrial Minimum Wages (${KA_CURRENT_PERIOD}) — Zone 1, 2 & 3 CTC`,
  description:
    'Karnataka Labour Department Zone 1/2/3 minimum wages and employer statutory CTC breakdown for Bengaluru Peenya, Whitefield, Hoskote, Ballari & Mysuru facilities.',
  alternates: { canonical: `${siteConfig.url}/procurement/industrial-minimum-wages-karnataka` },
};

const SKILLS = ['unskilled', 'semiSkilled', 'skilled', 'highlySkilled'] as const;

export default function KAMinimumWagesPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'Karnataka Minimum Wages', url: '/procurement/industrial-minimum-wages-karnataka' },
      ]}
      badge={`Govt. of Karnataka Labour Dept · Effective ${KA_CURRENT_PERIOD}`}
      title="Karnataka Industrial Minimum Wages & Employer Statutory CTC Breakdown"
      subtitle="Consolidated Zone 1 (Bengaluru BBMP/Peenya/Whitefield) and Zone 2 municipal schedules including EPF 13%, ESIC/WC, Bonus, Gratuity & Karnataka LWF."
      ctaPrimary={{ label: 'Calculate Karnataka Quote', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {([1, 2] as const).map((zone) => (
          <div key={zone} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-[#001C36] text-white p-5">
              <h2 className="text-lg font-extrabold">
                Zone {zone} — {zone === 1 ? 'Greater Bengaluru (Peenya, Whitefield, Bommasandra)' : 'Mysuru, Ballari, Mangaluru & Hubballi Corporations'}
              </h2>
            </div>
            <div className="p-5 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2">Skill</th>
                    <th className="py-2">Basic + VDA</th>
                    <th className="py-2">EPF + WC/ESIC + Bonus</th>
                    <th className="py-2">Employer CTC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SKILLS.map((sk) => {
                    const res = computeKAEmployerCost(zone, sk);
                    return (
                      <tr key={sk}>
                        <td className="py-3 font-bold capitalize text-[#001C36]">{sk}</td>
                        <td className="py-3 font-mono">₹{res.basicWage.toLocaleString('en-IN')}</td>
                        <td className="py-3 font-mono text-slate-600">
                          ₹{(res.epf + res.esicOrWc + res.bonus + res.gratuity + res.lwfPerMonth).toLocaleString('en-IN')}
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
        ))}
      </div>
    </PageShell>
  );
}
