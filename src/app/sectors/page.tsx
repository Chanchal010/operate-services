import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { ACS_INDUSTRIES } from '@/lib/industries';
import { siteConfig } from '@/lib/config';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '15 Specialized Industry Verticals Served — Industrial Manpower, IFM & Bulk Manpower',
  description:
    'Vertical-specific CLRA Form-VI industrial manpower, ISO-aligned facility management, and compliant CLRA contract manpower across factories, 3PL parks, ports, hospitals, IT SEZs, and PSU infrastructure.',
  alternates: { canonical: `${siteConfig.url}/sectors` },
};

export default function SectorsIndexPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Industry Sectors', url: '/sectors' },
      ]}
      badge="Cross-Industry B2B Specialization"
      title="15 Specialized Sectors We crew, Maintain & Staff"
      subtitle="Every sector carries unique compliance risks — from chemical Hazchem dykes and BCAS cargo zones to cleanroom HEPA standards and 24x7 automated e-commerce hubs."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACS_INDUSTRIES.map((ind) => (
          <Link
            key={ind.slug}
            href={`/sectors/${ind.slug}`}
            className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-lg p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="text-2xl mb-3" aria-hidden="true">{ind.icon}</div>
              <h2 className="text-xl font-extrabold text-[#001C36] group-hover:text-[#00558C]">
                {ind.name}
              </h2>
              <p className="text-xs font-semibold text-[#F09200] mt-1">{ind.tagline}</p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{ind.description}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C] group-hover:text-[#F09200]">
              Explore Sector Playbook <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
