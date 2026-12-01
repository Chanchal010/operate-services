import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Book Zero-Cost Site industrial manpower & CLRA Compliance Audit',
  description:
    'Schedule an on-site vulnerability survey, Plant Gate & Turnaround Coordination audit, or existing manpower vendor EPF/ESIC compliance inspection across West Bengal and Pan-India.',
  alternates: { canonical: `${siteConfig.url}/request-audit` },
};

export default function RequestAuditPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Request Site Audit', url: '/request-audit' },
      ]}
      badge="Principal Employer Protection"
      title="Book a Free Factory, Warehouse or Campus Compliance Audit"
      subtitle="Our senior operations and labour law compliance officers review your current gate SOPs, EPF/ESIC challan reconciliations, and shift staffing efficiency within 24 hours."
    >
      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="compliance-audit" />
      </div>
    </PageShell>
  );
}
