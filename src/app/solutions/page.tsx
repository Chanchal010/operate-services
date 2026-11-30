import { SolutionsPortalView } from '@/components/solutions/SolutionsPortalView';
import { buildBreadcrumbSchema, buildFaqSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

const SOLUTIONS_FAQS = [
  {
    question: 'How does OperateServices On-Premise workforce management work?',
    answer:
      'An embedded OperateServices program manager oversees daily shift check-ins, safety compliance walks, attendance KPIs, and rapid backfill recruiting directly inside your manufacturing or distribution facility.',
  },
  {
    question: 'What staffing models are available for enterprise industrial clients?',
    answer:
      'OperateServices delivers contract staffing, contract-to-hire evaluation pipelines, direct placement executive search, and statement-of-work project teams across North America.',
  },
];

export default function SolutionsPage() {
  const canonicalUrl = `${SITE_URL}/solutions`;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: '/' },
          { name: 'Solutions', url: '/solutions' },
        ],
        canonicalUrl
      ),
      buildFaqSchema(SOLUTIONS_FAQS),
    ].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaGraph) }}
      />
      <SolutionsPortalView />
    </>
  );
}
