import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import MonthlyComplianceDossierViewer from '@/components/procurement/MonthlyComplianceDossierViewer';
import { STATE_COMPLIANCE_DATA } from '@/lib/compliance';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Statutory Compliance, CLRA Licensing & Principal Employer Shield',
  description:
    'Complete EPF Section 7A, ESIC 3.25%, CLRA Form-VI/XIII, Factories Act 1948 & BOCW compliance framework across West Bengal, Odisha, Jharkhand, Gujarat, Maharashtra, Karnataka & Pan-India.',
  alternates: { canonical: `${siteConfig.url}/compliance` },
};

export default function CompliancePage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Compliance & PE Indemnity', url: '/compliance' },
      ]}
      badge="CLRA Section 21(4) & EPF 7A Protection"
      title="Statutory Compliance & Principal Employer Indemnity Framework"
      subtitle="Zero tolerance for wage undercutting or missing challans. Every OperateServices site operates with transparent monthly TRRN, ESIC, Bank UTR, Form 35 medical & Police PCC evidence."
      ctaPrimary={{ label: 'Inspect Credentials Vault', href: '/credentials' }}
      ctaSecondary={{ label: 'Calculate Zone A/B Wages', href: '/rate-card-calculator' }}
    >
      <ComplianceTrustSection />
      <MonthlyComplianceDossierViewer />

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h2 className="text-2xl font-extrabold text-[#001C36] mb-6">
          State-Wise CLRA, Factories Act &amp; Minimum Wage Jurisdiction Coverage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STATE_COMPLIANCE_DATA.map((st) => (
            <div key={st.state} className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-bold text-[#001C36]">{st.state}</h3>
                <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-[#001C36] text-[#F09200]">
                  CLRA {st.clraStatus}
                </span>
              </div>
              <p className="text-xs text-slate-600">{st.complianceNote}</p>
              <p className="text-xs font-semibold text-[#00558C] mt-2">
                Unskilled ₹{st.minWageUnskilled}/day · Skilled ₹{st.minWageSkilled}/day ({st.minWageEffectiveDate})
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
