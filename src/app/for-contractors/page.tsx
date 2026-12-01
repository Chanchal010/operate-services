import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'For EPC, Infra & Site Contractors — Rapid Skilled Trades Mobilization',
  description:
    'Mobilize ITI electricians, MIG/TIG welders, plumbers, masons, scaffolders, and site helpers across EPC project sites with Day-1 ESIC & Workmen Compensation cover.',
  alternates: { canonical: `${siteConfig.url}/for-contractors` },
};

export default function ForContractorsPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'For Site Contractors', url: '/for-contractors' },
      ]}
      badge="EPC, Infra & Factory Sub-Contractor Support"
      title="Fast Trade Mobilization for EPC & Site Contractors"
      subtitle="Need 20 to 200+ vetted electricians, fitters, plumbers, scaffold helpers, or shifting gangs for an upcoming plant shutdown or warehouse build? Dispatch request directly to our local hub."
    >
      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="contractor" />
      </div>
      <ComplianceTrustSection />
    </PageShell>
  );
}
