import type { Metadata } from 'next';
import { HomePortalView } from '@/components/HomePortalView';
import { buildFaqSchema, serializeJsonLd, SITE_URL } from '@/lib/seo/schemaGraph';

export const metadata: Metadata = {
  title: 'OperateServices | Certified Industrial & Manufacturing Manpower Supply (West Bengal & Pan-India)',
  description:
    'Deploy coupon-tested MIG/TIG/6G Welders, Millwright & Pipe Fitters, Fabricators, Riggers, Khalasi Crews, Safety Supervisors, Soft IFM & CLRA-compliant factory/warehouse manpower across West Bengal and 857+ Indian hubs.',
  alternates: {
    canonical: SITE_URL,
  },
};

const HOME_FAQS = [
  {
    question: 'Which industrial trades, shutdown crews, and sectors does OperateServices supply?',
    answer:
      'OperateServices deploys coupon-tested 3G/4G/6G MIG, TIG & ARC Welders, Millwright Fitters, Mechanical & Pipe Fitters, Structural Fabricators, SWL Riggers, Khalasi Gangs, Shift Foremen, NEBOSH/DISH Safety Supervisors, Engineer/Diploma Supervisors, HT/LT Electricians, Factory Helpers, Soft IFM, and 3PL Warehouse Hamali crews across 150+ West Bengal hubs and 857+ Pan-India cities.',
  },
  {
    question: 'Can OperateServices mobilize full 200+ workmen turnaround or plant shutdown rosters rapidly?',
    answer:
      'Yes. We mobilize integrated turnaround squads at full site scale — such as 226 Workmen + 6 Core Staff (combining 30 Welders, 4 MW Fitters, 15 Fitters, 3 Fabricators, 25 Riggers, 75 Khalasis, 50 Helpers, 2 Electricians, 5 Foremen, and 11 Engineer/Diploma/Safety Supervisors) within 48 to 72 hours across Steel, Power, Refinery, and Heavy EPC sites.',
  },
  {
    question: 'Does OperateServices handle complete EPF, ESIC, CLRA Form-VI, Form 35 Medicals & Minimum Wages?',
    answer:
      'Yes. Every deployed tradesman and factory worker is covered by statutory WB Zone A/B or State/Central CLC minimum wages, Day-1 EPF (13.00%) & ESIC (3.25% or Workmen Compensation), Form 35 medical clearances, 2x Factories Act OT, and monthly UAN ECR / TRRN challans delivered before invoice payment.',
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
