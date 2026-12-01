import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import RateCardCalculator from '@/components/calculator/RateCardCalculator';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'For Companies (B2B) — Enterprise Bulk Workforce, SLAs & Payroll Compliance',
  description:
    'Turnkey corporate blue-collar hiring, warehouse loading gangs, CLRA Form-VI Plant Gate & Turnaround Coordination, and single-vendor IFM contracts for factories, 3PL docks, and IT parks across India.',
  alternates: { canonical: `${siteConfig.url}/for-companies` },
};

export default function ForCompaniesPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'For Companies (B2B)', url: '/for-companies' },
      ]}
      badge="Enterprise Corporate Staffing & SLAs"
      title="Bulk B2B Workforce Mobilization & Single-Vendor IFM for Companies"
      subtitle="Submit headcount, shift pattern, and location across West Bengal or Pan-India. OperateServices deploys Aadhaar-verified crews backed by 100% EPF, ESIC & CLRA Form V indemnity."
      ctaPrimary={{ label: 'View Rate Card Calculator', href: '/rate-card-calculator' }}
    >
      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="bulk-company" />
      </div>
      <RateCardCalculator />
      <ComplianceTrustSection />
    </PageShell>
  );
}
