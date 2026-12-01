import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import GemTenderChecklistInteractive from '@/components/procurement/GemTenderChecklistInteractive';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'GeM 4.0 Manpower & Fabrication Tender Checklist (SAC 998519 / 998525)',
  description:
    'Step-by-step Government e-Marketplace (GeM) tender compliance checklist covering the 3.85% service charge floor, minimum wages, EPF 13%, ESIC 3.25%, and CLRA Form-VI norms.',
  alternates: { canonical: `${siteConfig.url}/procurement/gem-manpower-tender-checklist` },
};

export default function GemChecklistPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'GeM Tender Checklist', url: '/procurement/gem-manpower-tender-checklist' },
      ]}
      badge="Government e-Marketplace (GeM) SLA Playbook"
      title="GeM 4.0 Industrial & Facility Manpower Tender Evaluation Checklist"
      subtitle="Ensure bidder qualification without below-floor disqualification or post-award SLA deductions across Central PSU, power utility, railway, hospital, and factory tenders."
      ctaPrimary={{ label: 'Run Rate Card Calculator', href: '/rate-card-calculator' }}
    >
      <GemTenderChecklistInteractive />
    </PageShell>
  );
}
