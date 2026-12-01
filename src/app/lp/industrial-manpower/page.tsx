import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import QuotationForm from '@/components/forms/QuotationForm';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Industrial Welders, Millwright Fitters & Factory Manpower — Rapid Deployment',
  description:
    'Deploy coupon-tested MIG/TIG/6G welders, Millwright fitters, fabricators, SWL riggers, Khalasi crews & factory helpers across West Bengal and Pan-India within 48 hours.',
  alternates: { canonical: `${siteConfig.url}/lp/industrial-manpower` },
};

export default function IndustrialManpowerLandingPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Industrial Manpower', url: '/lp/industrial-manpower' },
      ]}
      badge="Rapid 48-Hour Shutdown & Plant Crew Mobilization"
      title="Certified Industrial Welders, Fitters, Riggers & Factory Manpower"
      subtitle="Eliminate turnaround bottlenecks, NDT rework, and EPF Section 7A liability. Deploy 226+ workmen strength across Welders, MW Fitters, Fabricators, Khalasis, Helpers & Safety Supervisors."
      ctaPrimary={{ label: 'Estimate Statutory Rate Card', href: '/rate-card-calculator' }}
    >
      <div className="max-w-3xl mx-auto">
        <QuotationForm defaultService="Certified MIG/TIG/6G Welders" />
      </div>
      <ComplianceTrustSection />
    </PageShell>
  );
}
