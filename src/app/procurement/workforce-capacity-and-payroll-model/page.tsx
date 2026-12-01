import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import WorkforceCapacityCalculator from '@/components/calculator/WorkforceCapacityCalculator';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Workforce Capacity, Reliever Rosters & 60-Day Payroll Float Model',
  description:
    'Interactive capacity sizing tool calculating exact shift headcount, statutory 1/6th relievers, supervisory span-of-control, and payroll working capital float.',
  alternates: { canonical: `${siteConfig.url}/procurement/workforce-capacity-and-payroll-model` },
};

export default function CapacityModelPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'Workforce Capacity Model', url: '/procurement/workforce-capacity-and-payroll-model' },
      ]}
      badge="Operations Research & Financial Liquidity"
      title="Enterprise Workforce Capacity, Reliever Roster & Payroll Float Model"
      subtitle="Verify whether a prospective B2B manpower agency holds adequate regional supervisory bandwidth and 60-day payroll liquidity before onboarding 50+ posts."
    >
      <WorkforceCapacityCalculator />
    </PageShell>
  );
}
