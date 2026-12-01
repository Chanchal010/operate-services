import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LocationsView } from '@/components/career/LocationsView';
import { BreadcrumbBar } from '@/components/seo/BreadcrumbBar';
import { buildBreadcrumbSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'West Bengal & Pan-India Hubs',
  description:
    'Find OperateServices B2B deployment hubs across West Bengal (Kolkata Sector V, Dankuni, Uluberia, Haldia, Durgapur, Siliguri) and 852+ Indian cities.',
  alternates: {
    canonical: 'https://operateservices.com/locations',
  },
  openGraph: {
    title: 'West Bengal & Pan-India Hubs | OperateServices',
    description:
      'Find OperateServices B2B deployment hubs across West Bengal (Kolkata Sector V, Dankuni, Uluberia, Haldia, Durgapur, Siliguri) and 852+ Indian cities.',
    url: 'https://operateservices.com/locations',
    siteName: 'OperateServices',
    type: 'website',
  },
};

export default function LocationsPage() {
  const canonicalUrl = `${SITE_URL}/locations`;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
        ],
        canonicalUrl
      ),
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C31]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaGraph) }}
      />
      <Header />
      <BreadcrumbBar
        crumbs={[
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
        ]}
      />
      <main id="main-content" className="flex-1">
        <LocationsView />
      </main>
      <Footer />
    </div>
  );
}
