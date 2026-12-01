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

const WHY_CHOOSE = [
  {
    icon: ShieldCheck,
    title: 'PSARA Licensed & Police PCC',
    desc: 'Authorized security operations with end-to-end district Police Character Certificates.',
  },
  {
    icon: Award,
    title: 'ISO 9001 & 45001 Governance',
    desc: 'Audited safety, quality management, and continuous site-level SLA scoring.',
  },
  {
    icon: Building2,
    title: 'Govt, PSU & GeM Ready',
    desc: 'Compliant technical & financial dossiers structured for GeM tenders and enterprises.',
  },
  {
    icon: Radio,
    title: '24x7 Command & Response Desk',
    desc: 'Sub-4-hour night-patrol QRT escalation and automated biometric shift monitoring.',
  },
  {
    icon: CheckCircle2,
    title: '100% EPF, ESIC & LWF Pass-Through',
    desc: 'Downloadable monthly UAN ECR & ESIC Challans eliminating Section 7A PE liability.',
  },
  {
    icon: Users,
    title: '147+ WB & 852+ India Hubs',
    desc: 'Local field officers embedded in Dankuni, Uluberia, Haldia, Durgapur, Pune & Bengaluru.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Site Vulnerability & Shift Audit',
    desc: 'Field engineering & security lead inspects plant gates, bays, and shift rosters.',
  },
  {
    num: '02',
    title: 'Statutory Zone A/B Rate Card',
    desc: 'Zero-hidden-cost CTC sheet aligned with EPF 13%, ESIC 3.25%, Bonus & LWF.',
  },
  {
    num: '03',
    title: 'KYC, Police PCC & Safety Induction',
    desc: 'Aadhaar verification, ESIC Pehchan issue, uniforming & LOTO/gate drills completed.',
  },
  {
    num: '04',
    title: '24x7 Supervisor & Challan Dossier',
    desc: 'Digital muster roll tracking plus monthly GST & EPF/ESIC challan reconciliation.',
  },
];

export function CorporateTrustSuite() {
  return (
    <div className="w-full">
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
                15 Specialized Industry Verticals
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#001C36]">
                Industries We Protect &amp; Staff
              </h2>
            </div>
            <Link
              href="/sectors"
              className="text-sm font-bold text-[#00558C] hover:text-[#F09200] inline-flex items-center gap-1.5"
            >
              Explore All 15 Sectors <ArrowRight className="w-4 h-4" />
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
              From Site Audit to Shift Roll-Call in 4 Steps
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
                Need PSARA Security, IFM or 50+ Logistics Crew Immediately?
              </h3>
              <p className="mt-1 text-slate-100 text-sm">
                Speak directly with our West Bengal &amp; Pan-India Command Desk or request a zero-cost site audit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#001C36] font-bold text-sm hover:bg-slate-100 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phone}</span>
              </a>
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
