import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import SitemapDirectoryClient from './SitemapDirectoryClient';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'HTML Sitemap Directory — OperateServices Complete Architecture',
  description:
    'Browse all 26+ B2B services, 13 bulk workforce trades, 15 industry sectors, 20 industrial corridors, and 852+ Indian deployment cities.',
  alternates: { canonical: `${siteConfig.url}/sitemap` },
};

export default function SitemapPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'HTML Sitemap', url: '/sitemap' },
      ]}
      badge="Complete Indexable Directory"
      title="OperateServices Complete Platform Directory"
      subtitle="Zero-orphan navigation mesh connecting all CLRA Form-VI industrial manpower services, IFM trades, procurement guides, bulk hiring routes, and Indian deployment corridors."
    >
      <SitemapDirectoryClient />
    </PageShell>
  );
}
