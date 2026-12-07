'use client';

import Link from 'next/link';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { OperateServicesLogo } from './OperateServicesLogo';
import { TrackedPhoneLink, TrackedEmailLink } from './common/TrackedLinks';
import { siteConfig } from '@/lib/config';
import { ACS_CITIES, ACS_STATES } from '@/lib/cities';
import { ACS_SERVICES, ACS_SERVICE_CATEGORIES } from '@/lib/services';
import { getAllCorridors } from '@/lib/corridors';

export interface FooterProps {
  onOpenLocations?: () => void;
  onOpenAbout?: () => void;
  onOpenPolicy?: (title: string) => void;
  onNavigateSection?: (sectionId: string) => void;
}

const ENTERPRISE_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Onboard & Join Trade Groups', href: '/onboard' },
  { label: 'ITI & PM-SETU Technical Manpower', href: '/iti-technical-manpower' },
  { label: '₹0 Brokerage Direct ITI Hire', href: '/hire/iti-electrician' },
  { label: 'West Bengal ITI Manpower', href: '/locations/west-bengal/iti-manpower' },
  { label: 'Karnataka ITI Manpower', href: '/locations/karnataka/iti-manpower' },
  { label: 'Maharashtra ITI Manpower', href: '/locations/maharashtra/iti-manpower' },
  { label: 'Hire Bulk Workers', href: '/hire-workers' },
  { label: 'For Companies (B2B)', href: '/for-companies' },
  { label: 'For EPC Contractors', href: '/for-contractors' },
  { label: 'Post Bulk Requirement', href: '/post-job' },
  { label: 'Govt & PSU Procurement', href: '/procurement' },
  { label: 'Agency Comparison Matrix', href: '/procurement/agency-comparison' },
  { label: 'Statutory Rate Card Calculator', href: '/rate-card-calculator' },
  { label: 'Compliance & PE Indemnity', href: '/compliance' },
  { label: 'Statutory Credentials Vault', href: '/credentials' },
  { label: 'GeM & PSU Tender Readiness', href: '/tenders' },
  { label: 'Book Site Compliance Audit', href: '/request-audit' },
  { label: 'Enterprise Case Studies', href: '/case-studies' },
  { label: 'Regulatory Insights & Reports', href: '/insights' },
  { label: '18 Industry Sectors', href: '/sectors' },
  { label: 'Client Roster', href: '/clients' },
  { label: 'HTML Sitemap Directory', href: '/sitemap' },
  { label: 'Contact Barrackpore HQ', href: '/contact' },
];

export function Footer({}: FooterProps) {
  const topCities = ACS_CITIES.filter((c) => c.tier <= 2).slice(0, 40);
  const corridors = getAllCorridors();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#001C36] text-white pt-20 pb-14" role="contentinfo">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <Link href="/" aria-label="OperateServices Home">
                <OperateServicesLogo variant="light" size="lg" />
              </Link>
              <p className="mt-5 text-sm text-slate-300 leading-relaxed max-w-md">
                OperateServices is India&apos;s enterprise B2B <strong className="text-white font-semibold">Industrial &amp; Fabrication Manpower</strong>,{' '}
                <strong className="text-white font-semibold">Integrated Facility Management (IFM)</strong>, and{' '}
                <strong className="text-white font-semibold">Bulk CLRA Workforce</strong> partner — prioritizing West Bengal (Kolkata, Dankuni, Uluberia, Haldia, Durgapur) and {ACS_CITIES.length}+ cities Pan-India.
              </p>

              <div className="mt-5 space-y-2.5 text-sm text-slate-300">
                <TrackedPhoneLink
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                  triggerSource="footer_phone"
                  className="flex items-center gap-2 hover:text-[#F09200] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F09200] shrink-0" />
                  <span>{siteConfig.phone} (24x7 Operations Desk)</span>
                </TrackedPhoneLink>
                <TrackedEmailLink
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-[#F09200] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F09200] shrink-0" />
                  <span>{siteConfig.email}</span>
                </TrackedEmailLink>
                <div className="flex items-start gap-2 text-xs text-slate-400">
                  <MapPin className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
                  <span>
                    {siteConfig.address.streetAddress}, {siteConfig.address.addressLocality},{' '}
                    {siteConfig.address.addressRegion} — {siteConfig.address.postalCode}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                <span className="px-2.5 py-1 rounded text-[11px] font-bold bg-white/10 text-[#F09200] border border-white/15">
                  CLRA Form-VI Licensed
                </span>
                <span className="px-2.5 py-1 rounded text-[11px] font-bold bg-white/10 text-sky-300 border border-white/15">
                  NCVT · SCVT · PM-SETU
                </span>
                <span className="px-2.5 py-1 rounded text-[11px] font-bold bg-white/10 text-emerald-300 border border-white/15">
                  CLRA · EPF · ESIC Ready
                </span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-3 text-sm font-semibold text-slate-200 hover:text-[#F09200] transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-white text-[#001C36] flex items-center justify-center shadow-md">
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Back to top</span>
              </button>
            </div>
          </div>

          {/* Core Services Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F09200] mb-4 pb-2 border-b border-white/10">
              B2B Services &amp; Trades
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-300">
              {ACS_SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="hover:text-[#F09200] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-[#F09200]">›</span>
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              {ACS_SERVICES.filter((s) =>
                [
                  'mig-tig-arc-welder-supply',
                  'millwright-fitter-fabricator-supply',
                  'khalasi-rigger-crew-supply',
                  'plant-shutdown-turnaround-manpower',
                  'integrated-facility-management',
                  'loading-unloading-labour',
                  'warehouse-manpower-supply',
                  'industrial-factory-workers',
                  'industrial-electrician-contractors',
                  'hvac-ac-maintenance-staffing',
                ].includes(s.slug)
              ).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-500">›</span>
                    <span>{s.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Enterprise & Compliance Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F09200] mb-4 pb-2 border-b border-white/10">
              Enterprise &amp; Statutory Hub
            </h3>
            <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
              {ENTERPRISE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#F09200] transition-colors inline-flex items-center gap-1.5">
                    <span className="text-[#F09200]">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities & States Hub Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F09200] mb-4 pb-2 border-b border-white/10">
              India Hubs ({ACS_CITIES.length}+)
            </h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {ACS_STATES.slice(0, 8).map((state) => {
                const stateSlug =
                  ACS_CITIES.find((c) => c.state === state)?.stateSlug ??
                  state.toLowerCase().replace(/\s+/g, '-');
                return (
                  <Link
                    key={state}
                    href={`/location/state/${stateSlug}`}
                    className="text-[11px] bg-white/10 hover:bg-[#F09200] hover:text-[#001C36] text-slate-200 px-2 py-1 rounded transition-colors font-medium"
                  >
                    {state}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {topCities.slice(0, 20).map((city, idx) => (
                <Link
                  key={city.slug}
                  href={`/location/${city.slug}`}
                  className="text-[11px] text-slate-400 hover:text-white transition-colors"
                >
                  {city.name}
                  {idx < 19 ? ' ·' : ''}
                </Link>
              ))}
            </div>
            <Link
              href="/location"
              className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-[#F09200] hover:underline"
            >
              Browse All {ACS_CITIES.length}+ Cities →
            </Link>
          </div>
        </div>

        {/* West Bengal & Pan-India Corridors Crawl Hub */}
        <div className="py-8 border-b border-white/10">
          <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F09200] mb-3.5">
            Priority Industrial Corridors &amp; Logistics Belts
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300">
            {corridors.map((c) => (
              <Link
                key={c.slug}
                href={`/corridors/${c.slug}`}
                className="hover:text-[#F09200] hover:underline underline-offset-4 transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Popular Enterprise Keyword Links */}
        <div className="py-6 border-b border-white/10 flex flex-wrap gap-2 text-xs">
          {[
            { label: 'MIG/TIG Welders Durgapur', href: '/services/mig-tig-arc-welder-supply/durgapur' },
            { label: 'Khalasi & Riggers Haldia', href: '/services/khalasi-rigger-crew-supply/haldia' },
            { label: 'MW Fitters & Fabricators Kolkata', href: '/services/millwright-fitter-fabricator-supply/kolkata' },
            { label: 'Warehouse Loading Uluberia', href: '/services/loading-unloading-labour/uluberia' },
            { label: 'Hire Warehouse Loaders', href: '/hire-workers/loading-unloading' },
            { label: 'Hire Factory Helpers', href: '/hire-workers/general-helper' },
            { label: 'GeM Manpower Guides', href: '/procurement' },
            { label: 'WB Zone A/B Wage Calculator', href: '/rate-card-calculator' },
            { label: 'Privacy Policy', href: '/privacy-policy' },
            { label: 'Terms of Service', href: '/terms-of-service' },
          ].map((tag) => (
            <Link
              key={tag.href}
              href={tag.href}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-[#F09200]/20 text-slate-300 hover:text-[#F09200] border border-white/10 transition-colors"
            >
              {tag.label}
            </Link>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <p>© {new Date().getFullYear()} OperateServices Industrial Workforce &amp; Manpower Supply. All rights reserved.</p>
          <p>CLRA Act 1970 (Form-VI) · Factories Act 1948 · EPF Section 7A · ESIC Compliant Employer</p>
        </div>
      </div>
    </footer>
  );
}
