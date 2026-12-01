import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CareerOpportunitiesView } from '@/components/career/CareerOpportunitiesView';
import { BreadcrumbBar } from '@/components/seo/BreadcrumbBar';
import { EditorialAuthorBox, DEFAULT_EDITORIAL_REVIEWERS } from '@/components/seo/EditorialAuthorBox';
import { FAQS_DATA } from '@/data/careerPortalData';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPersonAuthorSchema,
  serializeJsonLd,
  SITE_URL,
} from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'Workforce Careers & Statutory Benefits',
  description:
    'Explore Certified MIG/TIG Welders & Fitters, mechanized IFM housekeeping, warehouse Hamali loader, and ITI technician deployments across West Bengal & Pan-India with EPF & ESIC.',
  alternates: {
    canonical: 'https://operateservices.com/careers',
  },
  openGraph: {
    title: 'Workforce Careers & Statutory Benefits | OperateServices',
    description:
      'Explore Certified MIG/TIG Welders & Fitters, mechanized IFM housekeeping, warehouse Hamali loader, and ITI technician deployments across West Bengal & Pan-India with EPF & ESIC.',
    url: 'https://operateservices.com/careers',
    siteName: 'OperateServices',
    type: 'website',
  },
};

export default function CareersPage() {
  const canonicalUrl = `${SITE_URL}/careers`;
  const reviewer = DEFAULT_EDITORIAL_REVIEWERS.careers;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: '/' },
          { name: 'Career Opportunities', url: '/careers' },
        ],
        canonicalUrl
      ),
      buildFaqSchema(
        FAQS_DATA.map((f) => ({
          question: f.question,
          answer: f.answer,
        }))
      ),
      buildPersonAuthorSchema({
        name: reviewer.name,
        jobTitle: reviewer.role,
        description: reviewer.bio,
      }),
    ].filter(Boolean),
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
          { name: 'Career Opportunities', url: '/careers' },
        ]}
      />
      <main id="main-content" className="flex-1">
        <CareerOpportunitiesView />
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 pb-16">
          <EditorialAuthorBox reviewer={reviewer} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
