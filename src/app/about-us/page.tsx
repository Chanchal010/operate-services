import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AboutUsView } from '@/components/career/AboutUsView';
import { BreadcrumbBar } from '@/components/seo/BreadcrumbBar';
import { EditorialAuthorBox, DEFAULT_EDITORIAL_REVIEWERS } from '@/components/seo/EditorialAuthorBox';
import { buildBreadcrumbSchema, buildPersonAuthorSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about OperateServices leadership, company history, culture, diversity initiatives, corporate responsibility, and military veteran programs.',
  alternates: {
    canonical: 'https://operateservices.com/about-us',
  },
  openGraph: {
    title: 'About Us | OperateServices',
    description:
      'Learn about OperateServices leadership, company history, culture, diversity initiatives, corporate responsibility, and military veteran programs.',
    url: 'https://operateservices.com/about-us',
    siteName: 'OperateServices',
    type: 'website',
  },
};

export default function AboutUsPage() {
  const canonicalUrl = `${SITE_URL}/about-us`;
  const reviewer = DEFAULT_EDITORIAL_REVIEWERS.executive;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about-us' },
        ],
        canonicalUrl
      ),
      buildPersonAuthorSchema({
        name: reviewer.name,
        jobTitle: reviewer.role,
        description: reviewer.bio,
      }),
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
          { name: 'About Us', url: '/about-us' },
        ]}
      />
      <main id="main-content" className="flex-1">
        <AboutUsView />
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 pb-16">
          <EditorialAuthorBox reviewer={reviewer} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
