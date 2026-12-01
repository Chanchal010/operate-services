import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import WorkforceCapacityCalculator from '@/components/calculator/WorkforceCapacityCalculator';
import { ACS_CITIES } from '@/lib/cities';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Integrated Facility Management (IFM) — Single-Vendor industrial manpower, Soft FM & MEP',
  description:
    'Consolidate CLRA Form-VI industrial manpower, mechanized housekeeping, HT/LT electrical engineering, HVAC chillers, STP/WTP upkeep, and horticulture under one audit-ready SLA across West Bengal & India.',
  alternates: { canonical: `${siteConfig.url}/services/integrated-facility-management` },
};

const IFM_PILLARS = [
  {
    title: 'Soft FM & Mechanized Floor Care',
    items: ['Ride-on scrubber-dryers & HEPA carpet vacuuming', 'Washroom sanitation & hospital cleanroom protocols', 'Facade cleaning, waste segregation & pest coordination'],
  },
  {
    title: 'Hard Engineering & MEP Utilities',
    items: ['11kV/33kV HT/LT licensed wiremen & DG sync', 'Water-cooled chiller & AHU preventive maintenance', 'STP/WTP water quality testing & fire-pump readiness'],
  },
  {
    title: 'CLRA Form-VI Perimeter industrial manpower & VMS',
    items: ['24x7 unarmed/armed gate & weighbridge controls', 'GPS Supervisory Audits wands & night QRT mobile officers', 'Police PCC & Aadhaar KYC dossiers on gate file'],
  },
];

export default function IntegratedFacilityManagementPage() {
  const topCities = ACS_CITIES.filter((c) => c.state === 'West Bengal' || c.tier === 1).slice(0, 12);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Integrated Facility Management (IFM)', url: '/services/integrated-facility-management' },
      ]}
      badge="Single-Vendor Hard + Soft + industrial manpower Consolidation"
      title="Integrated Facility Management (IFM) for Factories, Tech Parks & Campuses"
      subtitle="Eliminate fragmented vendor friction and save 18–22% in administrative overhead by combining CLRA Form-VI Plant Gate & Turnaround Coordination, ISO-aligned mechanized housekeeping, HT/LT MEP utilities, and CLRA payroll into one compliant contract."
      ctaPrimary={{ label: 'Calculate IFM Rate Card', href: '/rate-card-calculator' }}
      ctaSecondary={{ label: 'Request IFM Site Survey', href: '/request-audit' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {IFM_PILLARS.map((p) => (
          <div key={p.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-[#001C36] mb-4">{p.title}</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {p.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <WorkforceCapacityCalculator />
      <ComplianceTrustSection />

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          IFM City Deployment Hubs Across West Bengal &amp; Metros
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {topCities.map((c) => (
            <Link
              key={c.slug}
              href={`/services/integrated-facility-management/${c.slug}`}
              className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] text-[#001C36] hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span>IFM in {c.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
