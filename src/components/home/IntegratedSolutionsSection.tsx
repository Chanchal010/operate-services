'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, Cog, Users, Leaf, ArrowRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  iconType: 'shield' | 'cog' | 'users' | 'leaf';
  ringColor: 'navy' | 'orange';
}

const SERVICES: ServiceItem[] = [
  {
    id: 'welding-fabrication',
    title: 'MIG/TIG Welders & Fitters',
    description:
      'Coupon-tested 3G/4G/6G IBR welders, Millwright Fitters, Structural Fabricators, SWL Riggers & Khalasi turnaround squads.',
    href: '/services/mig-tig-arc-welder-supply',
    image: '/images/welding_sparks_industrial_1794749052787.webp',
    iconType: 'shield',
    ringColor: 'navy',
  },
  {
    id: 'facility',
    title: 'Mechanized Housekeeping',
    description:
      'Soft Facility Management ROI using scrubber-drier fleets to protect IT parks, cleanrooms, and corporate towers.',
    href: '/services/housekeeping',
    image: '/images/industry_healthcare_lifesciences_1794754117210.webp',
    iconType: 'cog',
    ringColor: 'orange',
  },
  {
    id: 'manpower',
    title: 'Warehouse & Factory Manpower',
    description:
      'CLRA-compliant blue-collar trades: Hamali loading/unloading gangs, factory helpers, HT/LT electricians, plumbers & HVAC.',
    href: '/services/warehouse-manpower-supply',
    image: '/images/spec_logistics_warehouse_1794756223524.webp',
    iconType: 'users',
    ringColor: 'navy',
  },
  {
    id: 'ifm',
    title: 'Integrated Facility Management',
    description:
      'Single-vendor IFM consolidating Soft FM, MEP utilities, horticulture & 100% EPF/ESIC pass-through governance.',
    href: '/services/integrated-facility-management',
    image: '/images/about_team_collaboration_1794756224720.webp',
    iconType: 'leaf',
    ringColor: 'orange',
  },
];

function ServiceBadgeIcon({ type }: { type: ServiceItem['iconType'] }) {
  if (type === 'shield') return <Shield className="w-5 h-5 text-[#00558C]" strokeWidth={2.4} />;
  if (type === 'cog') return <Cog className="w-5 h-5 text-[#F09200]" strokeWidth={2.2} />;
  if (type === 'users') return <Users className="w-5 h-5 text-[#00558C]" strokeWidth={2.2} />;
  return <Leaf className="w-5 h-5 text-[#F09200]" strokeWidth={2.4} />;
}

export function IntegratedSolutionsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200" aria-labelledby="integrated-solutions-heading">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
              Core B2B Deployment Architecture
            </p>
            <h2
              id="integrated-solutions-heading"
              className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#001C36] tracking-tight"
            >
              Industrial Trades, IFM &amp; Bulk Workforce
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#00558C] hover:text-[#F09200] transition-colors whitespace-nowrap"
          >
            <span>Explore All 26+ Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {SERVICES.map((srv) => (
            <Link
              key={srv.id}
              href={srv.href}
              className="group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative h-48 w-full bg-[#001C36] overflow-hidden">
                <Image
                  src={srv.image}
                  alt={srv.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001C36]/75 via-transparent to-transparent" />
              </div>

              <div className="relative px-6 pt-8 pb-7 flex-1 flex flex-col justify-between">
                <div
                  className={`absolute -top-6 left-6 w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center border-2 ${
                    srv.ringColor === 'navy' ? 'border-[#00558C]' : 'border-[#F09200]'
                  }`}
                >
                  <ServiceBadgeIcon type={srv.iconType} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#001C36] group-hover:text-[#00558C] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#00558C] group-hover:text-[#F09200]">
                  <span>View SLA &amp; Scope</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
