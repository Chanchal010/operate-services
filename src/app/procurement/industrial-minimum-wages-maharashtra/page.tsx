import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { MH_CURRENT_PERIOD, computeMHEmployerCost } from '@/lib/mh-wages';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `Maharashtra Industrial Minimum Wages (${MH_CURRENT_PERIOD}) — Shops & Engineering Schedules`,
  description:
    'Maharashtra Labour Commissionerate Zone I–III minimum wage rates for MIG/TIG Welders, Millwright Fitters, IFM staff, and Chakan/Bhiwandi factory & warehouse workers.',
  alternates: { canonical: `${siteConfig.url}/procurement/industrial-minimum-wages-maharashtra` },
};

const SKILLS = ['unskilled', 'semiSkilled', 'skilled', 'highlySkilled'] as const;

export default function MHMinimumWagesPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'Maharashtra Minimum Wages', url: '/procurement/industrial-minimum-wages-maharashtra' },
      ]}
      badge={`Maharashtra Labour Commissionerate · Effective ${MH_CURRENT_PERIOD}`}
      title="Maharashtra Industrial Minimum Wages (Shops vs Engineering Schedules)"
      subtitle="Statutory monthly Basic + VDA and full Employer CTC across Mumbai MMR, Bhiwandi, Thane, Pune Chakan MIDC, and Nashik/Nagpur."
      ctaPrimary={{ label: 'Open Interactive Cost Sheet', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {(['shopsAndCommercial', 'engineering'] as const).map((schedule) => (
          <div key={schedule} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-[#001C36] text-white p-5">
              <h2 className="text-lg font-extrabold">
                Zone I — {schedule === 'shopsAndCommercial' ? 'Shops & Commercial (IFM / 3PL Logistics / Office)' : 'Engineering Industry (MIDC Factory, Welding & MEP)'}
              </h2>
            </div>
            <div className="p-5 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2">Skill</th>
                    <th className="py-2">Basic + VDA</th>
                    <th className="py-2">EPF + ESIC + Gratuity</th>
                    <th className="py-2">Employer CTC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SKILLS.map((sk) => {
                    const res = computeMHEmployerCost('I', sk, schedule);
                    return (
                      <tr key={sk}>
                        <td className="py-3 font-bold capitalize text-[#001C36]">{sk}</td>
                        <td className="py-3 font-mono">₹{res.basicWage.toLocaleString('en-IN')}</td>
                        <td className="py-3 font-mono text-slate-600">
                          ₹{(res.epf + res.esic + res.bonus + res.gratuity + res.lwfPerMonth).toLocaleString('en-IN')}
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
