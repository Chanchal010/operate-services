import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import RateCardCalculator from '@/components/calculator/RateCardCalculator';
import WorkforceCapacityCalculator from '@/components/calculator/WorkforceCapacityCalculator';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Statutory Rate Card & Minimum Wage Calculator (WB Zone A/B, MH, KA)',
  description:
    'Interactive B2B manpower & CLRA Form-VI industrial manpower cost sheet estimator for West Bengal Zone A/B, Maharashtra Zone I, Karnataka, and Central Sphere GeM bids. Includes EPF 13%, ESIC 3.25%, Bonus & 1/6th relievers.',
  alternates: { canonical: `${siteConfig.url}/rate-card-calculator` },
};

export default function RateCardCalculatorPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement Hub', url: '/procurement' },
        { name: 'Rate Card Calculator', url: '/rate-card-calculator' },
      ]}
      badge="Live Gazetted Minimum Wage Engine"
      title="Statutory industrial manpower & Manpower Rate Card Calculator"
      subtitle="Verify legal minimum wage floors, Employer EPF (13%), ESIC (3.25%), Statutory Bonus (8.33%), LWF, and 1/6th weekly reliever reserves across West Bengal Zone A/B and key Indian industrial states."
    >
      <RateCardCalculator />
      <WorkforceCapacityCalculator />
    </PageShell>
  );
}
