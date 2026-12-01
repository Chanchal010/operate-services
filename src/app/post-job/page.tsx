import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Post Bulk Manpower Requirement — OperateServices B2B Dispatch Desk',
  description:
    'Post bulk hiring requirements for Certified MIG/TIG Welders & Fitters, warehouse loaders, factory workers, IFM cleaners, and MEP technicians across West Bengal & Pan-India.',
  alternates: { canonical: `${siteConfig.url}/post-job` },
};

export default function PostJobPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Post Bulk Requirement', url: '/post-job' },
      ]}
      badge="Enterprise & Contractor Dispatch"
      title="Post Your Bulk Manpower or industrial manpower Requirement"
      subtitle="Provide facility city, required worker count, and shift schedule to receive verified candidate profiles and a statutory rate card within 4 business hours."
    >
      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="bulk-company" />
      </div>
    </PageShell>
  );
}
