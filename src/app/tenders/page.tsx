import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import GemTenderChecklistInteractive from '@/components/procurement/GemTenderChecklistInteractive';
import MonthlyComplianceDossierViewer from '@/components/procurement/MonthlyComplianceDossierViewer';
import QuotationForm from '@/components/forms/QuotationForm';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'GeM, PSU & Institutional Manpower Tender Readiness',
  description:
    'Technical & statutory bid readiness for GeM (SAC 998525), central PSUs, state hospitals, and industrial park security/manpower tenders across India.',
  alternates: { canonical: `${siteConfig.url}/tenders` },
};

export default function TendersPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'GeM & PSU Tenders', url: '/tenders' },
      ]}
      badge="Public Sector & Enterprise RFP Desk"
      title="GeM, PSU & Institutional Manpower Tender Readiness"
      subtitle="Zero-default technical qualification packs built around Central CLC & WB Zone A/B minimum wages, mandatory EPF/ESIC compliance, and PSARA jurisdiction rules."
      ctaPrimary={{ label: 'Estimate Tender CTC', href: '/rate-card-calculator' }}
    >
      <GemTenderChecklistInteractive />
      <MonthlyComplianceDossierViewer />
      <QuotationForm defaultService="PSARA Industrial Security Guards" />
    </PageShell>
  );
}
