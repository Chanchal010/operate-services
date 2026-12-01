import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JobsPortalView } from '@/components/career/JobsPortalView';
import { BreadcrumbBar } from '@/components/seo/BreadcrumbBar';
import { buildBreadcrumbSchema, buildFaqSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'CLRA Form-VI Industrial Manpower, IFM & Warehouse Workforce Roles',
  description:
    'Search active deployments for CLRA Form-VI workmen, loader gangs, ITI HT/LT electricians, HVAC techs, and IFM supervisors across Kolkata, Dankuni, Haldia, Pune & Bengaluru.',
  alternates: {
    canonical: 'https://operateservices.com/jobs',
  },
  openGraph: {
    title: 'CLRA Form-VI Industrial Manpower, IFM & Warehouse Workforce Roles | OperateServices',
    description:
      'Search active deployments for CLRA Form-VI workmen, loader gangs, ITI HT/LT electricians, HVAC techs, and IFM supervisors across Kolkata, Dankuni, Haldia, Pune & Bengaluru.',
    url: 'https://operateservices.com/jobs',
    siteName: 'OperateServices',
    type: 'website',
  },
};

const JOBS_FAQS = [
  {
    question: 'How do I join a deployed workforce roster at OperateServices?',
    answer:
      'Filter open deployments by trade and city (Kolkata, Dankuni, Uluberia, Haldia, Durgapur, Pune, or Bengaluru) and submit your Aadhaar/skill profile in two minutes.',
  },
  {
    question: 'Are statutory WB/State Minimum Wages, EPF and ESIC included?',
    answer:
      'Yes. All deployed associates receive statutory minimum wages via direct bank NEFT before the 7th, plus Day-1 EPF (13%) and ESIC (3.25%) medical protection.',
  },
];

export default function JobsPage() {
  const canonicalUrl = `${SITE_URL}/jobs`;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: '/' },
          { name: 'Search Jobs', url: '/jobs' },
        ],
        canonicalUrl
      ),
      buildFaqSchema(JOBS_FAQS),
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
          { name: 'Search Jobs', url: '/jobs' },
        ]}
      />
      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[500px] flex items-center justify-center bg-[#F8FAFC]">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#00558C]" />
            </div>
          }
        >
          <JobsPortalView />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
