import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { ACS_SERVICES, ACS_SERVICE_CATEGORIES } from '@/lib/services';
import { siteConfig } from '@/lib/config';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All B2B Industrial Manpower, IFM & Industrial Manpower Services',
  description:
    'Complete B2B service catalog: CLRA Form-VI armed & unarmed welder, fitter & Khalasi, Integrated Facility Management (IFM), warehouse loading gangs, factory helpers, HT/LT electricians, and horticulture across India.',
  alternates: { canonical: `${siteConfig.url}/services` },
};

export default function ServicesIndexPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'B2B Services', url: '/services' },
      ]}
      badge="26+ Turnkey Enterprise Deployments"
      title="CLRA Form-VI Industrial Manpower, IFM & Blue-Collar Manpower Catalog"
      subtitle="Audit-ready deployment services structured around WB Zone A/B, Maharashtra & Karnataka minimum wages with 100% EPF, ESIC, and CLRA statutory pass-through."
      ctaPrimary={{ label: 'Calculate Cost Sheet', href: '/rate-card-calculator' }}
      ctaSecondary={{ label: 'Hire Bulk Workforce', href: '/hire-workers' }}
    >
      {ACS_SERVICE_CATEGORIES.map((cat) => {
        const servicesInCat = ACS_SERVICES.filter((s) => s.category === cat.slug);
        return (
          <section key={cat.slug} className="space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-extrabold text-[#001C36]">{cat.name}</h2>
              <p className="text-sm text-slate-600 mt-1">{cat.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {servicesInCat.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-md p-6 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F09200]">
                      {srv.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#001C36] group-hover:text-[#00558C]">
                      {srv.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3">
                      {srv.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C] group-hover:text-[#F09200]">
                    Explore SLAs &amp; Cities <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </PageShell>
  );
}
