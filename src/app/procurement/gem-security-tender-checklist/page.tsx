import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import GemTenderChecklistInteractive from '@/components/procurement/GemTenderChecklistInteractive';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'GeM Security & Manpower Tender Checklist (SAC 998525)',
  description:
    'Step-by-step Government e-Marketplace (GeM) tender compliance checklist covering minimum wages, EPF 13%, ESIC 3.25%, and minimum service charge thresholds.',
  alternates: { canonical: `${siteConfig.url}/procurement/gem-security-tender-checklist` },
};

export default function GemChecklistPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'GeM Tender Checklist', url: '/procurement/gem-security-tender-checklist' },
      ]}
      badge="Government e-Marketplace (GeM) SLA Playbook"
      title="GeM Security & Manpower Tender Evaluation Checklist"
      subtitle="Ensure bidder qualification without below-floor disqualification or post-award SLA deductions across Central PSU, hospital, and university tenders."
      ctaPrimary={{ label: 'Run Rate Card Calculator', href: '/rate-card-calculator' }}
    >
      <GemTenderChecklistInteractive />
    </PageShell>
  );
}
