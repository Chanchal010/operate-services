'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Award,
  Building2,
  Radio,
  CheckCircle2,
  Users,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { ACS_INDUSTRIES } from '@/lib/industries';
import { ENTERPRISE_CLIENT_SECTORS } from '@/lib/clients';
import { siteConfig } from '@/lib/config';
import { TrackedPhoneLink } from '@/components/common/TrackedLinks';

const WHY_CHOOSE = [
  {
    icon: ShieldCheck,
    title: 'CLRA Form-VI & Form 35 Verified',
    desc: 'Authorized State & Central CLRA registration with Aadhaar KYC, Police PCC & medical fitness.',
  },
  {
    icon: Award,
    title: 'Factories Act & PTW Governance',
    desc: 'Structured safety PTW, LOTO interlocks, coupon weld QA/QC & continuous site-level SLA scoring.',
  },
  {
    icon: Building2,
    title: 'Govt, PSU & GeM Ready',
    desc: 'Compliant technical & financial dossiers structured for GeM 4.0 tenders and PSU plants.',
  },
  {
    icon: Radio,
    title: '48–72h Outage & Shift Mobilization',
    desc: 'Rapid shutdown crew dispatch paired with 1/6th trained relievers and biometric shift monitoring.',
  },
  {
    icon: CheckCircle2,
    title: '100% EPF, ESIC & LWF Pass-Through',
    desc: 'Downloadable monthly UAN ECR & ESIC Challans eliminating Section 7A PE liability.',
  },
  {
    icon: Users,
    title: '150+ WB & 857+ India Hubs',
    desc: 'Local trade desks embedded in Durgapur, Haldia, Dankuni, Rourkela, Jamnagar & Chennai.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Plant Scope & Trade Assessment',
    desc: 'Field mechanical & safety lead maps welder/fitter specs, Khalasi counts & shift patterns.',
  },
  {
    num: '02',
    title: 'Statutory State Wage Rate Card',
    desc: 'Zero-hidden-cost CTC sheet aligned with EPF 13%, ESIC 3.25%, 2x OT & Bonus.',
  },
  {
    num: '03',
    title: 'Coupon Test, KYC & Form 35 Screening',
    desc: '3G/4G/6G trade testing, Aadhaar KYC, ESIC Pehchan issue & FR/harness PPE kitting.',
  },
  {
    num: '04',
    title: 'Foreman & Challan Reconciliation',
    desc: 'Digital muster roll tracking plus monthly GST & EPF/ESIC challan binder delivery.',
  },
];

const DEPLOYED_ROSTER_ROLES = [
  { role: 'Khalasi (Heavy Shifting)', count: 75, tier: 'Erection & Mill Crew' },
  { role: 'Factory & Plant Helper', count: 50, tier: 'Shopfloor Support' },
  { role: 'Certified Welder (MIG / TIG / 6G)', count: 30, tier: 'Fabrication & Piping' },
  { role: 'Certified Rigger', count: 25, tier: 'SWL Lifting & Crane' },
  { role: 'Mechanical / Pipe Fitter', count: 15, tier: 'Fit-Up & Maintenance' },
  { role: 'Shift Foreman (Forman)', count: 5, tier: 'Frontline Supervision' },
  { role: 'MW Fitter (Millwright)', count: 4, tier: 'Turbine & Gearbox' },
  { role: 'Safety Supervisor (HSE)', count: 4, tier: 'PTW, LOTO & TBT' },
  { role: 'Diploma Supervisor', count: 4, tier: 'QA/QC & DPR Execution' },
  { role: 'Engineer Supervisor', count: 3, tier: 'Site Planning & Client QA' },
  { role: 'Structural Fabricator', count: 3, tier: 'Blueprint & Plate Layout' },
  { role: 'Industrial Electrician', count: 2, tier: 'HT/LT & Welding Rectifier' },
] as const;

export function CorporateTrustSuite() {
  return (
    <div className="w-full">
      {/* Verified Site Roster Showcase — 226 Workmen + 6 Staff */}
      <section className="py-16 bg-white border-t border-slate-200" aria-labelledby="deployed-roster-showcase">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl bg-[#001C36] text-white p-8 sm:p-12 shadow-xl border border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F09200]">
                  Sample Verified Site Turnaround &amp; Fabrication Roster
                </p>
                <h2 id="deployed-roster-showcase" className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Active Multi-Trade Site Strength: 226 Workmen + 6 Core Staff
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                  Turnkey industrial shutdown, erection &amp; plant maintenance capability managed under unified Foreman, Safety &amp; Engineering Supervision.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <div className="px-5 py-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Workmen Deployed</div>
                  <div className="font-mono text-3xl font-extrabold text-[#F09200] mt-0.5">226</div>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Core Site Staff</div>
                  <div className="font-mono text-3xl font-extrabold text-white mt-0.5">6</div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {DEPLOYED_ROSTER_ROLES.map((item) => (
                <div
                  key={item.role}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {item.tier}
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">{item.role}</div>
                  </div>
                  <div className="font-mono text-2xl font-extrabold text-[#F09200] tabular-nums shrink-0">
                    {item.count}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300">
              <span>100% Trade-Tested · Form 35 Cleared · CLRA Form-VI, EPF &amp; ESIC Covered</span>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/rate-card-calculator"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold transition-colors"
                >
                  Simulate Crew Wage Sheet →
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F09200] hover:bg-[#d98300] text-[#001C36] font-bold transition-colors"
                >
                  Request Shutdown / Roster Quote →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose OperateServices */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
              Why Choose OperateServices
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#001C36]">
              An Enterprise Compliance Partner You Can Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#001C36] text-[#F09200] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#001C36]">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
                {ACS_INDUSTRIES.length} Specialized Industry Verticals
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#001C36]">
                Heavy &amp; Enterprise Industries We Staff
              </h2>
            </div>
            <Link
              href="/sectors"
              className="text-sm font-bold text-[#00558C] hover:text-[#F09200] inline-flex items-center gap-1.5"
            >
              Explore All {ACS_INDUSTRIES.length} Sectors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ACS_INDUSTRIES.slice(0, 10).map((ind) => (
              <Link
                key={ind.slug}
                href={`/sectors/${ind.slug}`}
                className="group p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#00558C] hover:bg-white hover:shadow-md transition-all"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F09200]">
                  Sector SLA
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-[#001C36] group-hover:text-[#00558C]">
                  {ind.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{ind.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Client Sectors Strip */}
      <section className="py-12 bg-[#001C36] text-white">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#F09200]">
              Trusted Across Key Institutional &amp; Industrial Sectors
            </h3>
            <Link href="/clients" className="text-xs font-bold text-slate-200 hover:text-white underline">
              View Sector Credentials →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {ENTERPRISE_CLIENT_SECTORS.slice(0, 6).map((client) => (
              <div
                key={client.id}
                className="rounded-xl bg-white/5 border border-white/10 p-4 text-center"
              >
                <div className="text-xs font-bold text-white">{client.shortName}</div>
                <div className="text-[11px] text-slate-300 mt-1">{client.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our 4-Step Deployment Process */}
      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
              Standardized Mobilization Engine
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#001C36]">
              From Plant Audit to Shift Roll-Call in 4 Steps
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
                <div className="font-mono text-3xl font-extrabold text-[#F09200]">{step.num}</div>
                <h3 className="mt-3 text-lg font-bold text-[#001C36]">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#00558C] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold">
                Need Trade-Tested Welders, Fitters, Khalasis or IFM Crew Immediately?
              </h3>
              <p className="mt-1 text-slate-100 text-sm">
                Speak directly with our West Bengal &amp; Pan-India Operations Desk or request a zero-cost site audit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrackedPhoneLink
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                triggerSource="homepage_trust_cta"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#001C36] font-bold text-sm hover:bg-slate-100 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phone}</span>
              </TrackedPhoneLink>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] font-bold text-sm transition-colors"
              >
                <span>Request B2B Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
