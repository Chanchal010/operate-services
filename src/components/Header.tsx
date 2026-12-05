'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, ChevronUp, Globe, Menu, X } from 'lucide-react';
import { OperateServicesLogo } from './OperateServicesLogo';
import { LOCALE_OPTIONS } from '@/data/solutionsData';

export interface HeaderProps {
  onNavigateSection?: (sectionId: string) => void;
  onOpenLocations?: () => void;
  onOpenAbout?: () => void;
  onOpenSearchJobs?: () => void;
  onOpenContact?: () => void;
  onSelectCategory?: (category: string) => void;
}

type MenuKey = 'b2b-services' | 'govt-psu' | 'bulk-hiring' | 'about';

interface NavColumn {
  heading?: string;
  items: {
    id: string;
    label: string;
    href: string;
    desc?: string;
  }[];
}

interface MenuDefinition {
  id: MenuKey;
  label: string;
  title: string;
  featuredLink?: { label: string; href: string };
  columns: NavColumn[];
}

const MENUS_CONFIG: MenuDefinition[] = [
  {
    id: 'b2b-services',
    label: 'B2B SERVICES',
    title: 'INDUSTRIAL TRADES, SHUTDOWN, IFM & MANPOWER',
    featuredLink: { label: 'View All 23+ Services →', href: '/services' },
    columns: [
      {
        heading: 'Fabrication, Shutdown & Rigging',
        items: [
          {
            id: 'welder-supply',
            label: 'Certified MIG, TIG & 6G Welders',
            href: '/services/mig-tig-arc-welder-supply',
            desc: 'Coupon-tested structural, pipe & IBR welders (<2% NDT rework)',
          },
          {
            id: 'fitter-fabricator',
            label: 'Millwright Fitters & Fabricators',
            href: '/services/millwright-fitter-fabricator-supply',
            desc: 'MW fitters, pipe fitters & blueprint structural fabricators',
          },
          {
            id: 'khalasi-rigger',
            label: 'Khalasi & SWL Rigger Crews',
            href: '/services/khalasi-rigger-crew-supply',
            desc: '50–100+ heavy lifting riggers, crane signalmen & erection gangs',
          },
          {
            id: 'shutdown-tar',
            label: 'Plant Shutdown & Turnaround Squads',
            href: '/services/plant-shutdown-turnaround-manpower',
            desc: '48h mobilization with Foremen, Engineer & Safety Supervisors',
          },
        ],
      },
      {
        heading: 'Blue-Collar, IFM & MEP Trades',
        items: [
          {
            id: 'loading-unloading',
            label: 'Warehouse Loading & Unloading (Hamali)',
            href: '/services/loading-unloading-labour',
            desc: 'Dedicated container gangs across NH-16 & NH-19',
          },
          {
            id: 'warehouse-supply',
            label: 'Warehouse Manpower & Reach Truck',
            href: '/services/warehouse-manpower-supply',
            desc: 'Forklift operators, pickers, packers & dock clerks',
          },
          {
            id: 'factory-workers',
            label: 'Industrial Factory & Karkhana Workers',
            href: '/services/industrial-factory-workers',
            desc: 'Shift production helpers, welders, fitters & loaders',
          },
          {
            id: 'ifm-mep',
            label: 'Integrated Facility (IFM) & MEP Techs',
            href: '/services/integrated-facility-management',
            desc: 'Mechanized housekeeping, HT/LT electricians, HVAC & chillers',
          },
        ],
      },
    ],
  },
  {
    id: 'govt-psu',
    label: 'GOVT & COMPLIANCE',
    title: 'PROCUREMENT, RATE CARDS & STATUTORY SHIELD',
    featuredLink: { label: 'Open Procurement Center →', href: '/procurement' },
    columns: [
      {
        heading: 'Procurement & Calculators',
        items: [
          {
            id: 'rate-calculator',
            label: 'Statutory Rate Card Calculator',
            href: '/rate-card-calculator',
            desc: 'WB Zone A/B, OR, JH, CG, GJ, MH & KA wages + EPF & ESIC',
          },
          {
            id: 'agency-comparison',
            label: 'Agency Comparison Matrix',
            href: '/procurement/agency-comparison',
            desc: 'CLRA Form-VI, EPF, ESIC & Factories Act OH&S governance comparison',
          },
          {
            id: 'tenders',
            label: 'GeM & PSU Tender Readiness',
            href: '/tenders',
            desc: 'Audit-verified SAC 998519/998525 & CLRA & GeM technical bids',
          },
          {
            id: 'request-audit',
            label: 'Book Site Compliance Audit',
            href: '/request-audit',
            desc: 'Principal Employer CLRA Form V & Section 7A review',
          },
        ],
      },
      {
        heading: 'Governance & Vault',
        items: [
          {
            id: 'compliance',
            label: 'CLRA, Factories Act, EPF & ESIC Shield',
            href: '/compliance',
            desc: '100% pass-through NEFT & downloadable TRRN proofs',
          },
          {
            id: 'credentials',
            label: 'Statutory Credentials Vault',
            href: '/credentials',
            desc: 'CLRA licenses, CLRA Form-VI & statutory compliance dossiers & CA turnover docs',
          },
          {
            id: 'wb-hubs',
            label: 'West Bengal 23-District Hubs',
            href: '/location/state/west-bengal',
            desc: '150+ active industrial clusters across WB Zone A & B',
          },
          {
            id: 'quote',
            label: 'Get Custom B2B Site Quote',
            href: '/quote',
            desc: 'Turnkey manpower & shutdown quote within 4 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'bulk-hiring',
    label: 'BULK WORKFORCE',
    title: 'B2B INDUSTRIAL & PLANT MOBILIZATION',
    featuredLink: { label: 'Hire Workers Hub →', href: '/hire-workers' },
    columns: [
      {
        heading: 'Enterprise Hiring Hubs',
        items: [
          {
            id: 'hire-workers',
            label: 'Hire Verified Industrial Trades',
            href: '/hire-workers',
            desc: 'Welders, MW fitters, Khalasis, loaders & helpers nationwide',
          },
          {
            id: 'for-companies',
            label: 'For Companies (SLAs & Payroll)',
            href: '/for-companies',
            desc: 'Submit plant turnaround, fabrication & IFM requirements',
          },
          {
            id: 'for-contractors',
            label: 'For EPC & Site Contractors',
            href: '/for-contractors',
            desc: 'Mobilize welders, fitters, riggers, Khalasis & helpers rapidly',
          },
          {
            id: 'post-job',
            label: 'Post Bulk Manpower Requirement',
            href: '/post-job',
            desc: 'Fast-track requirement dispatch across India',
          },
        ],
      },
      {
        heading: 'Directories & Roles',
        items: [
          {
            id: 'jobs-board',
            label: 'Open Trade & Plant Deployments',
            href: '/jobs',
            desc: 'Search active roles by trade, shift & WB/India corridor',
          },
          {
            id: 'directory',
            label: 'Service & Location Directory',
            href: '/directory',
            desc: 'Explore city localities & trade clusters',
          },
          {
            id: 'guides',
            label: 'Hiring & Compliance Guides',
            href: '/guides',
            desc: 'Statutory playbooks for plant & turnaround managers',
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'SECTORS & ABOUT',
    title: 'INDUSTRY VERTICALS, INSIGHTS & COMPANY',
    featuredLink: { label: 'Explore 18 Sectors →', href: '/sectors' },
    columns: [
      {
        heading: 'Sectors & Evidence',
        items: [
          { id: 'sectors', label: '18 Industry Verticals', href: '/sectors' },
          { id: 'case-studies', label: 'Enterprise Case Studies', href: '/case-studies' },
          { id: 'insights', label: 'Labour Law & IFM Insights', href: '/insights' },
          { id: 'clients', label: 'Client Roster & Sectors', href: '/clients' },
        ],
      },
      {
        heading: 'Company & Locations',
        items: [
          { id: 'about-us', label: 'About OperateServices India', href: '/about' },
          { id: 'pan-india-locations', label: 'Pan-India Hubs (852+ Cities)', href: '/location' },
          { id: 'careers', label: 'Workforce Careers & Benefits', href: '/careers' },
          { id: 'contact', label: 'Contact Kolkata HQ', href: '/contact' },
        ],
      },
    ],
  },
];

export function Header({
  onOpenSearchJobs,
}: HeaderProps) {
  const router = useRouter();
  const [openMenuId, setOpenMenuId] = useState<MenuKey | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [activeLocale, setActiveLocale] = useState('in-wb');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedRef = useRef<{ id: string | null; ts: number }>({ id: null, ts: 0 });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 180);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleNavTriggerClick = (menuId: MenuKey) => {
    setLangOpen(false);
    setOpenMenuId((prev) => {
      if (
        prev === menuId &&
        hoverOpenedRef.current.id === menuId &&
        Date.now() - hoverOpenedRef.current.ts < 500
      ) {
        return menuId;
      }
      return prev === menuId ? null : menuId;
    });
  };

  const activeMegaMenu = MENUS_CONFIG.find((m) => m.id === openMenuId) || null;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-xs"
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 bg-[#001C36] text-white px-3 py-1.5 rounded text-xs font-semibold"
      >
        Skip to Content
      </a>

      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between h-20 sm:h-22 lg:h-24">
          <Link
            href="/"
            onClick={() => {
              setOpenMenuId(null);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00558C] rounded-sm shrink-0"
            aria-label="OperateServices Home"
          >
            <OperateServicesLogo variant="dark" />
          </Link>

          <nav
            className="hidden lg:flex flex-col items-end justify-center gap-2.5"
            aria-label="Primary Navigation"
          >
            {/* Top Utility Row */}
            <div className="flex items-center gap-5">
              <Link
                href="/location/state/west-bengal"
                onClick={() => setOpenMenuId(null)}
                className="text-[11px] font-semibold tracking-wider uppercase text-[#00558C] hover:text-[#001C36] transition-colors whitespace-nowrap shrink-0"
              >
                WEST BENGAL HUBS
              </Link>
              <Link
                href="/location"
                onClick={() => setOpenMenuId(null)}
                className="text-[11px] font-semibold tracking-wider uppercase text-[#081C31] underline underline-offset-4 decoration-[#081C31]/60 hover:text-[#00558C] transition-colors whitespace-nowrap shrink-0"
              >
                852+ LOCATIONS
              </Link>
              <Link
                href="/rate-card-calculator"
                onClick={() => setOpenMenuId(null)}
                className="text-[11px] font-semibold tracking-wider uppercase text-[#081C31] underline underline-offset-4 decoration-[#081C31]/60 hover:text-[#00558C] transition-colors whitespace-nowrap shrink-0"
              >
                RATE CALCULATOR
              </Link>
              <Link
                href="/request-audit"
                onClick={() => setOpenMenuId(null)}
                className="text-[11px] font-semibold tracking-wider uppercase text-[#081C31] underline underline-offset-4 decoration-[#081C31]/60 hover:text-[#00558C] transition-colors whitespace-nowrap shrink-0"
              >
                REQUEST AUDIT
              </Link>
              <Link
                href="/for-companies"
                onClick={() => setOpenMenuId(null)}
                className="ml-1 px-4 py-1.5 rounded-full bg-[#F09200] hover:bg-[#d98300] text-[#001C36] text-[11px] font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0"
              >
                FOR COMPANIES (B2B)
              </Link>
            </div>

            {/* Bottom Main Navigation Row */}
            <div className="flex items-center gap-7">
              <Link
                href="/hire-workers"
                onClick={(e) => {
                  setOpenMenuId(null);
                  if (onOpenSearchJobs && window.location.pathname === '/jobs') {
                    e.preventDefault();
                    onOpenSearchJobs();
                  }
                }}
                className="py-1 text-[13.5px] font-bold tracking-wide uppercase text-[#081C31] hover:text-[#00558C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                HIRE STAFF
              </Link>

              {MENUS_CONFIG.map((menu) => {
                const isOpen = openMenuId === menu.id;
                return (
                  <button
                    key={menu.id}
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => {
                      cancelClose();
                      setLangOpen(false);
                      hoverOpenedRef.current = { id: menu.id, ts: Date.now() };
                      setOpenMenuId(menu.id);
                    }}
                    onClick={() => handleNavTriggerClick(menu.id)}
                    className={`inline-flex items-center gap-1.5 py-1 text-[13.5px] font-bold tracking-wide uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isOpen ? 'text-[#00558C]' : 'text-[#081C31] hover:text-[#00558C]'
                    }`}
                  >
                    <span>{menu.label}</span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}

              <Link
                href="/quote"
                onClick={() => setOpenMenuId(null)}
                className="py-1 text-[13.5px] font-bold tracking-wide uppercase text-[#00558C] hover:text-[#001C36] transition-colors whitespace-nowrap shrink-0"
              >
                GET QUOTE
              </Link>

              <Link
                href="/onboard"
                onClick={() => setOpenMenuId(null)}
                className="px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-[12px] font-extrabold tracking-wide uppercase transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                ONBOARD / JOIN
              </Link>

              {/* State / Region Globe Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  aria-label="Regional market selection"
                  aria-expanded={langOpen}
                  onClick={() => {
                    setOpenMenuId(null);
                    setLangOpen((prev) => !prev);
                  }}
                  className="p-1.5 text-[#081C31] hover:text-[#00558C] transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-[#00558C] cursor-pointer"
                >
                  <Globe className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                </button>

                {langOpen && (
                  <div
                    role="menu"
                    aria-label="Regional state hubs"
                    className="absolute right-0 mt-3 w-72 bg-white rounded-md shadow-[0_14px_40px_rgba(2,26,50,0.16)] border border-slate-100 py-5 px-6 z-50"
                  >
                    <ul className="divide-y divide-slate-200">
                      {LOCALE_OPTIONS.map((loc) => {
                        const isSelected = activeLocale === loc.code;
                        return (
                          <li key={loc.code} className="py-3 first:pt-1 last:pb-1">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveLocale(loc.code);
                                setLangOpen(false);
                                router.push(loc.href);
                              }}
                              className="w-full flex items-center justify-between text-left group cursor-pointer"
                            >
                              <span className="text-[13px] font-medium text-[#334155] group-hover:text-[#00558C] transition-colors">
                                {loc.country}
                              </span>
                              <span
                                className={`text-[12px] font-bold tracking-wider px-3.5 py-1.5 rounded-sm transition-colors ${
                                  isSelected
                                    ? 'bg-[#001C36] text-white'
                                    : 'text-[#001C36] group-hover:bg-slate-100'
                                }`}
                              >
                                {loc.lang}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-[#001C36] hover:bg-slate-100"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu */}
      {activeMegaMenu && (
        <div
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          className="hidden lg:block fixed left-0 right-0 top-24 bg-white border-t border-slate-100 shadow-[0_20px_50px_rgba(2,26,50,0.12)] z-40"
        >
          <div className="max-w-[1300px] mx-auto px-12 py-10 flex items-start justify-between gap-10">
            <div className="max-w-xs">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#00558C]">
                {activeMegaMenu.title}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Audit-ready MIG/TIG/6G welders, Millwright fitters, Khalasi teams, ISO-aligned Integrated Facility Management &amp; bulk CLRA deployment across West Bengal and 857+ hubs.
              </p>
              {activeMegaMenu.featuredLink && (
                <Link
                  href={activeMegaMenu.featuredLink.href}
                  onClick={() => setOpenMenuId(null)}
                  className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold uppercase tracking-wider text-[#F09200] hover:underline"
                >
                  {activeMegaMenu.featuredLink.label}
                </Link>
              )}
            </div>

            <div className="flex items-start gap-12 flex-1">
              {activeMegaMenu.columns.map((col, idx) => (
                <div key={idx} className="flex-1">
                  {col.heading && (
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#001C36] pb-2 mb-3 border-b border-slate-200">
                      {col.heading}
                    </h3>
                  )}
                  <ul className="space-y-3">
                    {col.items.map((leaf) => (
                      <li key={leaf.id}>
                        <Link
                          href={leaf.href}
                          onClick={() => setOpenMenuId(null)}
                          className="group block text-left"
                        >
                          <div className="text-sm font-bold text-[#081C31] group-hover:text-[#00558C] transition-colors">
                            {leaf.label}
                          </div>
                          {leaf.desc && (
                            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                              {leaf.desc}
                            </p>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-5 shadow-lg max-h-[85vh] overflow-y-auto">
          <div className="flex flex-wrap gap-3 pb-4 border-b border-slate-200">
            <Link
              href="/location/state/west-bengal"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold uppercase tracking-wider text-[#00558C] underline underline-offset-4"
            >
              WEST BENGAL
            </Link>
            <Link
              href="/rate-card-calculator"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold uppercase tracking-wider text-[#081C31] underline underline-offset-4"
            >
              RATE CARD
            </Link>
            <Link
              href="/request-audit"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold uppercase tracking-wider text-[#081C31] underline underline-offset-4"
            >
              AUDIT
            </Link>
            <Link
              href="/for-companies"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-1.5 rounded-full bg-[#F09200] text-[#001C36] text-xs font-bold uppercase tracking-wider"
            >
              FOR COMPANIES (B2B)
            </Link>
          </div>

          <div className="space-y-2">
            <Link
              href="/hire-workers"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-left py-2.5 text-[15px] font-bold uppercase tracking-wide text-[#081C31] hover:text-[#00558C] border-b border-slate-100"
            >
              HIRE BULK WORKERS
            </Link>

            {MENUS_CONFIG.map((menu) => {
              const expanded = mobileExpanded === menu.id;
              return (
                <div key={menu.id} className="border-b border-slate-100 pb-2">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : menu.id)}
                    className="w-full flex items-center justify-between py-2.5 text-[15px] font-bold uppercase tracking-wide text-[#081C31]"
                  >
                    <span className={expanded ? 'text-[#00558C]' : ''}>{menu.label}</span>
                    {expanded ? (
                      <ChevronUp className="w-4 h-4 text-[#00558C]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </button>

                  {expanded && (
                    <div className="pl-3 pt-1 pb-3 space-y-4">
                      {menu.columns.map((col, cIdx) => (
                        <div key={cIdx} className="space-y-2">
                          {col.heading && (
                            <div className="text-[13px] font-bold uppercase tracking-wider text-[#00558C]">
                              {col.heading}
                            </div>
                          )}
                          <ul className="space-y-2 pl-2 border-l border-slate-200">
                            {col.items.map((leaf) => (
                              <li key={leaf.id}>
                                <Link
                                  href={leaf.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block text-left py-1 text-[13px] text-[#334155] hover:text-[#00558C]"
                                >
                                  {leaf.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-left py-2.5 text-[15px] font-bold uppercase tracking-wide text-[#00558C] border-b border-slate-100"
            >
              REQUEST B2B QUOTE
            </Link>

            <Link
              href="/onboard"
              onClick={() => setMobileOpen(false)}
              className="mt-3 block w-full text-center py-3 rounded-xl bg-emerald-700 text-white text-sm font-extrabold uppercase tracking-wide"
            >
              ONBOARD &amp; JOIN WHATSAPP GROUP
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
