'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  ArrowRight,
  Building2,
  HardHat,
  Users,
  Calculator,
  FileCheck2,
} from 'lucide-react';
import { getAllCorridors } from '@/lib/corridors';

const SHIELD_PILLARS = [
  {
    code: 'CLRA Sec 21(4) + EPF 7A',
    title: '100% Principal Employer Audit Shield',
    detail:
      'Line-item UAN ECR receipts, ESIC 3.25% medical cover, and NEFT salary UTR proofs submitted monthly across welders, MW fitters, Khalasis, factory operators & Hamali gangs.',
    href: '/compliance',
  },
  {
    code: 'WB Zone A & B Parity',
    title: 'Statutory Wage Parity Across Trades',
    detail:
      'Transparent West Bengal Zone A/B, Odisha, Jharkhand, Gujarat, MH & Karnataka pass-through billing eliminating illegal undercutting and plant shutdown delays.',
    href: '/rate-card-calculator',
  },
  {
    code: 'GeM & PSU Procurement Ready',
    title: 'Audit-Verified Public & Industrial Scale',
    detail:
      'Structured around GeM SAC 998519/998525, Factories Act OH&S & PTW, Standardized QA/QC, and valid CLRA Form-VI licenses with full MSME/Udyam tender documentation.',
    href: '/tenders',
  },
  {
    code: 'B2B Bulk Worker Mobilization',
    title: 'Rapid 48–72h Crew Mobilization',
    detail:
      'Onboard 15 to 250+ trade-tested welders, riggers, Khalasis, loaders, helpers & cleanroom operators directly through our enterprise desk with a 1/6th reliever pool.',
    href: '/for-companies',
  },
] as const;

export function ComplianceShieldAndCorridors() {
  const corridors = getAllCorridors().slice(0, 6);

  return (
    <section className="py-16 sm:py-24 bg-white" aria-labelledby="compliance-corridors-heading">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
        {/* Enterprise Audit Shield Grid */}
        <div>
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
              Statutory Governance &amp; Risk Elimination
            </p>
            <h2
              id="compliance-corridors-heading"
              className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#001C36] tracking-tight"
            >
              Built to Shield Principal Employers From Section 7A &amp; CLRA Liability
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHIELD_PILLARS.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="group p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#00558C] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#001C36] text-[#F09200]">
                    {item.code}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#001C36] group-hover:text-[#00558C] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C] group-hover:text-[#F09200]">
                  Open Framework <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Dual B2B Bulk Hiring Entry Strip (MetroMitra B2B Integration) */}
        <div className="rounded-3xl bg-[#001C36] text-white p-8 sm:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F09200]">
              Direct B2B Workforce &amp; Contractor Hiring Engine
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Need 10 to 250+ Verified Welders, Fitters, Khalasis or Plant Helpers?
            </h3>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Submit your shift count, city zone (West Bengal Zone A/B, Maharashtra, Karnataka, or Pan-India), and trade requirements directly to our B2B operations desk.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/for-companies"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] text-sm font-bold transition-colors"
            >
              <Building2 className="w-4 h-4" />
              <span>For Companies (Bulk SLAs)</span>
            </Link>
            <Link
              href="/for-contractors"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition-colors"
            >
              <HardHat className="w-4 h-4 text-[#F09200]" />
              <span>For Site Contractors</span>
            </Link>
            <Link
              href="/rate-card-calculator"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00558C] hover:bg-[#004470] text-white text-sm font-bold transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>Calculate Statutory CTC</span>
            </Link>
          </div>
        </div>

        {/* Priority West Bengal & Pan-India Corridors */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
                Priority Industrial Belts &amp; Hubs
              </p>
              <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#001C36]">
                Active West Bengal &amp; National Mobilization Corridors
              </h3>
            </div>
            <Link
              href="/location/state/west-bengal"
              className="text-sm font-bold text-[#00558C] hover:text-[#F09200] inline-flex items-center gap-1.5"
            >
              View All 147+ WB Clusters <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {corridors.map((c) => (
              <Link
                key={c.slug}
                href={`/corridors/${c.slug}`}
                className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#00558C] hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#00558C] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#F09200]" />
                    {c.state}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active Hub
                  </span>
                </div>
                <h4 className="mt-3 text-lg font-bold text-[#001C36] group-hover:text-[#00558C]">
                  {c.name}
                </h4>
                <p className="mt-2 text-xs text-slate-600 line-clamp-2">{c.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
