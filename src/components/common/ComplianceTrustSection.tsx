import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileCheck, Lock, Scale, Building, Award, ArrowRight } from 'lucide-react';

interface ComplianceTrustSectionProps {
  className?: string;
  cityName?: string;
}

export default function ComplianceTrustSection({ className = '', cityName }: ComplianceTrustSectionProps) {
  const compliancePoints = [
    {
      icon: ShieldCheck,
      title: 'CLRA Form-VI & Factories Act License',
      tag: 'Labour Dept Certified',
      desc: 'Active Central & State CLRA Contract Labour registration, Form 35 medical clearances, and verified Aadhaar/Police KYC across all plant & shutdown deployments.',
    },
    {
      icon: Scale,
      title: 'Principal Employer Indemnity',
      tag: 'CLRA Section 21(4) Shield',
      desc: 'Complete statutory protection against back-wage claims and joint-liability notices through certified Form V & Form XIII contract labour compliance.',
    },
    {
      icon: FileCheck,
      title: '100% EPF TRRN & ESIC Proof',
      tag: 'Electronic ECR Verified',
      desc: 'Line-item UAN ECR receipts, ESIC 3.25% / Workmen Compensation challans, and bank NEFT payroll proof attached monthly to every client GST invoice.',
    },
    {
      icon: Award,
      title: 'Factories Act & OSHA-Aligned PTW',
      tag: 'OH&S & QA/QC Protocol',
      desc: 'Standardized SOPs covering 3G/4G/6G welding QA/QC, hot-work & LOTO safety interlocks, SWL rigging checks, and mechanized facility upkeep.',
    },
    {
      icon: Building,
      title: 'Zero Wage Undercutting',
      tag: 'WB · OR · JH · GJ · MH Parity',
      desc: 'Exact VDA wage revisions applied per State & Central CLC gazettes plus 2x Factories Act OT, protecting plants from attrition and labour unrest.',
    },
    {
      icon: Lock,
      title: '1/6th Reliever & 48h Outage SLA',
      tag: 'Shutdown & Shift Ready',
      desc: 'Dedicated Foremen, DISH/NEBOSH Safety Supervisors & 10–15% trained trade reliever pools keep furnace, mill, and dispatch lines staffed 24x7.',
    },
  ];

  return (
    <section className={`py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200 ${className}`}>
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#001C36] text-[#F09200] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Statutory Immunity &amp; Enterprise Governance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#001C36]">
            Zero Legal Liability for {cityName ? `${cityName} Principal Employers` : 'Principal Employers'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            In fabrication, plant shutdowns, IFM, and contract manpower outsourcing, vendor non-compliance triggers direct prosecution under EPF Section 7A and CLRA laws. OperateServices guarantees 100% audit-ready statutory transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {compliancePoints.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#001C36] text-[#F09200] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#00558C]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#001C36]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/credentials"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#001C36] hover:bg-[#00558C] text-white text-sm font-bold transition-colors"
          >
            <span>Inspect Statutory Credentials Vault</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
