import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import LocationDirectoryClient from '@/components/location/LocationDirectoryClient';
import { ACS_CITIES } from '@/lib/cities';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `West Bengal (147 Hubs) & Pan-India (${ACS_CITIES.length}+ Cities) Deployment Directory`,
  description: `Browse ${ACS_CITIES.length}+ Indian cities and West Bengal district industrial belts where OperateServices deploys Certified MIG/TIG Welders & Fitters, IFM housekeeping, and statutory bulk manpower.`,
  alternates: { canonical: `${siteConfig.url}/location` },
};

export default function LocationDirectoryPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Pan-India Hubs', url: '/location' },
      ]}
      badge={`West Bengal Priority (147 Hubs) · Pan-India (${ACS_CITIES.length}+ Cities)`}
      title="OperateServices State & City Deployment Directory"
      subtitle="Search any municipal hub, industrial cluster, or logistics corridor across West Bengal, Maharashtra, Karnataka, Delhi NCR, and Pan-India."
      ctaPrimary={{ label: 'West Bengal 23-District Hub', href: '/location/state/west-bengal' }}
      ctaSecondary={{ label: 'Check Zone A/B Rate Card', href: '/rate-card-calculator' }}
    >
      <LocationDirectoryClient />
    </PageShell>
  );
}
