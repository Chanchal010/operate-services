import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { siteConfig } from '@/lib/config';
import { LEADERSHIP_DATA } from '@/data/careerPortalData';

export const metadata: Metadata = {
  title: 'About OperateServices — B2B Industrial Manpower, IFM & Workforce Governance',
  description:
    'Learn how OperateServices delivers CLRA Form-VI & Factories Act compliant industrial manpower, SLA-driven Integrated Facility Management, and statutory CLRA contract manpower across West Bengal & 852+ Indian cities.',
  alternates: { canonical: `${siteConfig.url}/about` },
};

export default function AboutPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'About OperateServices', url: '/about' },
      ]}
      badge="West Bengal Roots · Pan-India Scale"
      title="About OperateServices Enterprise Workforce & industrial manpower"
      subtitle="Operating from 357, Mohan Pur, Barrackpore across 147+ West Bengal hubs and 852+ Indian cities with 100% statutory compliance in CLRA Form-VI & Factories Act compliant, IFM housekeeping, and bulk industrial manpower."
      ctaPrimary={{ label: 'View Credentials Vault', href: '/credentials' }}
      ctaSecondary={{ label: 'Explore Services', href: '/services' }}
    >
      <section id="mission" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
          <h2 className="text-2xl font-extrabold text-[#001C36]">Our Operational Mission</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Eliminate Principal Employer labour risk while delivering reliable 3-shift attendance across industrial plants, 3PL docks, hospitals, and corporate IT towers. Every deployed associate is paid statutory wages directly via bank NEFT and covered under EPF &amp; ESIC from day one.
          </p>
        </div>
        <div id="vision" className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
          <h2 className="text-2xl font-extrabold text-[#001C36]">Single-Vendor Consolidation</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Instead of juggling unorganized industrial staffing contractors, casual labour contractors, and separate cleaning vendors, plant directors rely on OperateServices as a unified, audit-proof governance partner.
          </p>
        </div>
      </section>

      <section id="team">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001C36] mb-6">
          Operations &amp; Compliance Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP_DATA.map((leader) => (
            <div key={leader.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#001C36] text-[#F09200] font-bold flex items-center justify-center text-lg mb-4">
                {leader.initials}
              </div>
              <h3 className="text-lg font-bold text-[#001C36]">{leader.name}</h3>
              <p className="text-xs font-bold text-[#00558C] mt-1">{leader.role}</p>
              <p className="text-xs text-slate-500 mt-1">{leader.tenure}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{leader.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <ComplianceTrustSection />

      <div className="text-center">
        <Link
          href="/contact"
          className="inline-flex items-center px-6 py-3.5 rounded-xl bg-[#001C36] hover:bg-[#00558C] text-white font-bold text-sm"
        >
          Schedule an Executive Briefing
        </Link>
      </div>
    </PageShell>
  );
}
