import type { Metadata } from 'next';
import { HomePortalView } from '@/components/HomePortalView';
import { buildFaqSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

const HOME_FAQS = [
  {
    question: 'What industries does OperateServices staff and support?',
    answer:
      'OperateServices specializes in manufacturing, skilled trades, warehousing and distribution logistics, commercial construction, aviation MRO, and facility maintenance staffing across North America.',
  },
  {
    question: 'Do OperateServices contractors receive weekly pay and benefits?',
    answer:
      'Yes. W-2 contractors deployed through OperateServices receive weekly direct-deposit paychecks with overtime eligibility, along with medical, dental, vision, and 401(k) benefit options.',
  },
  {
    question: 'How quickly can OperateServices mobilize skilled tradespeople for a facility?',
    answer:
      'Local recruiting hubs mobilize pre-vetted, OSHA-compliant tradespeople and production teams within 24 to 72 hours depending on specialization, credential testing, and shift headcount.',
  },
];

export default function HomePage() {
  const faqSchema = buildFaqSchema(HOME_FAQS);

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              '@context': 'https://schema.org',
              ...faqSchema,
            }),
          }}
        />
      )}
      <HomePortalView />
    </>
  );
}
