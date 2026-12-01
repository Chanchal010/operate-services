import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms of Service — OperateServices B2B Agreements',
  description: 'B2B commercial terms governing service SLA estimates, rate card simulations, and statutory deployment contracts.',
  alternates: { canonical: `${siteConfig.url}/terms-of-service` },
};

export default function TermsPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Terms of Service', url: '/terms-of-service' },
      ]}
      badge="Enterprise Engagement Terms"
      title="Terms of Service & Commercial Governance"
      subtitle="Governing use of operateservices.com calculators, compliance guides, and B2B requirement portals."
    >
      <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed">
        <p>
          All wage figures calculated on OperateServices statutory rate card tools reflect Gazette-notified VDA circulars for educational and procurement benchmarking purposes. Final monthly commercial invoicing is governed strictly by executed Master Service Agreements (MSAs) incorporating active state Minimum Wages, EPF, ESIC, LWF, and applicable GST.
        </p>
        <p>
          OperateServices does not charge any fee to job seekers or security personnel for deployment. Unauthorized solicitation or collection of placement fees by any third party should be reported immediately to <a href={`mailto:${siteConfig.email}`} className="text-[#00558C] font-semibold">{siteConfig.email}</a>.
        </p>
      </div>
    </PageShell>
  );
}
