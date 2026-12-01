import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import MonthlyComplianceDossierViewer from '@/components/procurement/MonthlyComplianceDossierViewer';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Monthly Statutory Compliance Pack Template — EPF, ESIC & Bank NEFT',
  description:
    'Standard monthly Principal Employer audit dossier template combining EPF TRRN ECR receipts, ESIC Challans, CLRA Form XVII registers, and NEFT UTRs.',
  alternates: { canonical: `${siteConfig.url}/procurement/monthly-compliance-pack-template` },
};

export default function MonthlyCompliancePackPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'Monthly Compliance Pack', url: '/procurement/monthly-compliance-pack-template' },
      ]}
      badge="Principal Employer Audit Governance"
      title="Monthly Statutory Compliance Pack Template"
      subtitle="Every OperateServices invoice attaches six verifiable statutory proof documents prior to accounts payable release."
      ctaPrimary={{ label: 'Request Sample Dossier', href: '/request-audit' }}
    >
      <MonthlyComplianceDossierViewer />
    </PageShell>
  );
}
