'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUp } from 'lucide-react';
import { OperateServicesLogo } from './OperateServicesLogo';
import { INDUSTRIAL_CORRIDORS } from '@/data/industrialCorridors';

export interface FooterProps {
  onOpenLocations?: () => void;
  onOpenAbout?: () => void;
  onOpenPolicy?: (title: string) => void;
  onNavigateSection?: (sectionId: string) => void;
}

export function Footer({
  onOpenLocations,
  onOpenAbout,
  onOpenPolicy,
  onNavigateSection,
}: FooterProps) {
  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLocationsClick = () => {
    if (onOpenLocations) {
      onOpenLocations();
    } else {
      router.push('/locations');
    }
  };

  const handleAboutClick = () => {
    if (onOpenAbout) {
      onOpenAbout();
    } else {
      router.push('/about-us');
    }
  };

  const handleNewsClick = () => {
    if (onNavigateSection) {
      onNavigateSection('insights');
    } else {
      router.push('/about-us#news');
    }
  };

  const handleContractorResourcesClick = () => {
    if (onOpenPolicy) {
      onOpenPolicy('Contractor Resources');
    } else {
      router.push('/careers#contractors');
    }
  };

  const handlePolicyClick = (policyTitle: string) => {
    if (onOpenPolicy) {
      onOpenPolicy(policyTitle);
    } else {
      router.push('/about-us');
    }
  };

  return (
    <footer className="relative bg-[#001C36] text-white pt-24 pb-16 lg:pt-32 lg:pb-20">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          <div className="md:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                aria-label="OperateServices Home"
              >
                <OperateServicesLogo variant="light" size="lg" />
              </a>
              <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-sm">
                Our People Are Everything. Connecting specialized talent with leading industrial, manufacturing, logistics, and engineering employers across North America.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-3 text-sm font-semibold text-slate-200 hover:text-[#F09200] transition-colors cursor-pointer"
              >
                <span className="w-10 h-10 rounded-full bg-white text-[#001C36] flex items-center justify-center shadow-md">
                  <ArrowUp className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Back to top</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold tracking-[0.16em] uppercase text-[#F09200]">
              Company
            </h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-slate-200">
              <li>
                <Link
                  href="/careers"
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  Career Opportunities
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs"
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  Search Open Jobs
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  Workforce Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/locations"
                  onClick={(e) => {
                    if (onOpenLocations) {
                      e.preventDefault();
                      handleLocationsClick();
                    }
                  }}
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  Locations
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us#news"
                  onClick={(e) => {
                    if (onNavigateSection) {
                      e.preventDefault();
                      handleNewsClick();
                    }
                  }}
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link
                  href="/careers#contractors"
                  onClick={(e) => {
                    if (onOpenPolicy) {
                      e.preventDefault();
                      handleContractorResourcesClick();
                    }
                  }}
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  Contractor Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  onClick={(e) => {
                    if (onOpenAbout) {
                      e.preventDefault();
                      handleAboutClick();
                    }
                  }}
                  className="hover:text-white hover:underline underline-offset-4 text-left"
                >
                  About OperateServices
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold tracking-[0.16em] uppercase text-[#F09200]">
              Website
            </h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Labor Condition Applications (LCA)')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  LCA
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Code of Conduct')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  Code Of Conduct
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Terms & Conditions')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Privacy Notices')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  Privacy Notices
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold tracking-[0.16em] uppercase text-[#F09200]">
              Compliance
            </h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('CA Notice At Collection')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  CA Notice At Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Cookie Notice')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  Cookie Notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Mandatory Notices')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  Mandatory Notices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePolicyClick('Accessibility Commitment')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  Accessibility
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Regional Industrial Corridors Crawl Hub (Zero-Orphan Internal Mesh) */}
        <div className="py-10 border-b border-white/10">
          <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F09200] mb-4">
            Regional Industrial Corridors &amp; Staffing Hubs
          </h3>
          <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-slate-300">
            {INDUSTRIAL_CORRIDORS.map((corridor) => (
              <Link
                key={corridor.slug}
                href={`/corridors/${corridor.slug}`}
                className="hover:text-white hover:underline underline-offset-4 transition-colors"
              >
                {corridor.name} ({corridor.stateCode})
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-300">
          <p>© 2026 OperateServices, Inc. All rights reserved.</p>
          <p>Equal Opportunity Employer · Minority / Female / Disability / Veteran</p>
        </div>
      </div>
    </footer>
  );
}
