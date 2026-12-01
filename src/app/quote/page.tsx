import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import QuotationForm from '@/components/forms/QuotationForm';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Request Custom B2B Manpower, industrial manpower & IFM Quote',
  description:
    'Get a transparent, itemized statutory rate sheet and SLA deployment plan for Certified MIG/TIG Welders & Fitters, IFM housekeeping, or bulk warehouse crew within 4 hours.',
  alternates: { canonical: `${siteConfig.url}/quote` },
};

export default function QuotePage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Get B2B Quote', url: '/quote' },
      ]}
      badge="4-Hour Commercial Proposal SLA"
      title="Request Customized Industrial Manpower, IFM or Manpower Quote"
      subtitle="Receive a state-specific statutory cost sheet (WB Zone A/B, MH, KA, or Central Sphere) complete with EPF 13%, ESIC 3.25%, reliever matrix, and service fee breakdown."
    >
      <div className="max-w-3xl mx-auto">
        <QuotationForm />
      </div>
    </PageShell>
  );
}
