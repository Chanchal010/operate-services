import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LocationsView } from '@/components/career/LocationsView';
import { BreadcrumbBar } from '@/components/seo/BreadcrumbBar';
import { buildBreadcrumbSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'Office Locations',
  description:
    'Find an OperateServices staffing and recruiting office near you across the United States. Over 200 local branches ready to assist your workforce.',
  alternates: {
    canonical: 'https://operateservices.com/locations',
  },
  openGraph: {
    title: 'Office Locations | OperateServices',
    description:
      'Find an OperateServices staffing and recruiting office near you across the United States. Over 200 local branches ready to assist your workforce.',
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
