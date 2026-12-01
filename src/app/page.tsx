import type { Metadata } from 'next';
import { HomePortalView } from '@/components/HomePortalView';
import { buildFaqSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'OperateServices | PSARA Security, IFM & Bulk B2B Workforce (West Bengal & Pan-India)',
  description:
    'Enterprise PSARA industrial security guards, Integrated Facility Management (IFM), and CLRA-compliant bulk warehouse/factory staffing across West Bengal (Kolkata, Dankuni, Haldia, Durgapur) and 852+ Indian cities.',
  alternates: {
    canonical: SITE_URL,
  },
};

const HOME_FAQS = [
  {
    question: 'Which sectors and states does OperateServices serve?',
    answer:
      'OperateServices deploys PSARA-licensed security guards, mechanized IFM housekeeping, HT/LT electricians, and bulk warehouse Hamali gangs across 147+ West Bengal hubs (Kolkata, Dankuni, Uluberia, Haldia, Durgapur, Siliguri) and 852+ Indian industrial cities.',
  },
  {
    question: 'Does OperateServices provide full EPF, ESIC, CLRA & WB Minimum Wage compliance?',
    answer:
      'Yes. Every deployed associate is covered by statutory WB Zone A/B, Maharashtra, or Karnataka minimum wages, Day-1 EPF (13%) & ESIC (3.25%), CLRA Form V/XIII registers, and direct NEFT salary disbursal before the 7th.',
  },
  {
    question: 'How fast can OperateServices mobilize guards or 50+ warehouse workers?',
    answer:
      'Standard site mobilization completes within 24 to 72 hours across West Bengal and key national freight corridors, supported by biometric attendance and sub-4-hour guard reliever guarantees.',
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
