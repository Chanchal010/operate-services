import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JobsPortalView } from '@/components/career/JobsPortalView';
import { BreadcrumbBar } from '@/components/seo/BreadcrumbBar';
import { buildBreadcrumbSchema, buildFaqSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'Search Industrial & Skilled Trades Jobs',
  description:
    'Search open jobs across aviation, CNC machining, welding, electrical, maintenance, warehousing, and logistics with OperateServices. Apply today.',
  alternates: {
    canonical: 'https://operateservices.com/jobs',
  },
  openGraph: {
    title: 'Search Industrial & Skilled Trades Jobs | OperateServices',
    description:
      'Search open jobs across aviation, CNC machining, welding, electrical, maintenance, warehousing, and logistics with OperateServices. Apply today.',
    url: 'https://operateservices.com/jobs',
    siteName: 'OperateServices',
    type: 'website',
  },
};

const JOBS_FAQS = [
  {
    question: 'How do I apply for skilled trades or manufacturing jobs at OperateServices?',
    answer:
      'Use the keyword and location filters on the OperateServices job board to select a role and submit your application directly to a local branch recruiter within two minutes.',
  },
  {
    question: 'Are benefits and weekly pay included on contract-to-hire positions?',
    answer:
      'Yes. All active W-2 contractors receive weekly direct deposit, overtime pay at 1.5x where eligible, and optional health, dental, vision, and 401(k) coverage.',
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
