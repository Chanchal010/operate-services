import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import QuotationForm from '@/components/forms/QuotationForm';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Industrial Factory & Warehouse PSARA Security Guards — Rapid Deployment',
  description:
    'Deploy Police-verified PSARA industrial security guards across factories, warehouses, and IT parks in West Bengal and Pan-India within 24–48 hours.',
  alternates: { canonical: `${siteConfig.url}/lp/industrial-security` },
};

export default function IndustrialSecurityLandingPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Industrial Security', url: '/lp/industrial-security' },
      ]}
      badge="Rapid 24–48 Hour Guard Mobilization"
      title="PSARA-Licensed Industrial & Warehouse Security Guards"
      subtitle="Stop gate pilferage, weighbridge discrepancies, and EPF Section 7A risk. Deploy uniformed guards with Police PCC verification and sub-4-hour relief across West Bengal & Pan-India."
      ctaPrimary={{ label: 'Estimate Guard Cost Sheet', href: '/rate-card-calculator' }}
    >
      <div className="max-w-3xl mx-auto">
        <QuotationForm defaultService="PSARA Industrial Security Guards" />
      </div>
      <ComplianceTrustSection />
    </PageShell>
  );
}
