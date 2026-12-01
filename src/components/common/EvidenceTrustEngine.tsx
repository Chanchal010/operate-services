'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface EvidenceTrustEngineProps {
  cityName?: string;
  stateName?: string;
  serviceName?: string;
  showTitle?: boolean;
}

const PARAMETERS = [
  { id: 1, name: 'PSARA Jurisdiction', badge: 'Form-V Licensed', category: 'authority', summary: 'Compliant under the Private Security Agencies (Regulation) Act 2005 with verified Home Department registration and Police PCC protocols.' },
  { id: 2, name: 'ISO 9001:2015 & 45001', badge: 'IAF Audited', category: 'authority', summary: 'Audited Quality Management and Occupational Health & Safety systems covering guard drills, LOTO electrical SOPs, and cleanrooms.' },
  { id: 3, name: 'West Bengal & National Reach', badge: '852+ Cities', category: 'authority', summary: 'Rapid deployment infrastructure across 147 West Bengal industrial corridors (Kolkata, Dankuni, Haldia, Durgapur) and 852+ cities nationwide.' },
  { id: 4, name: 'Turnkey Crew Capacity', badge: '1 to 500+ Staff', category: 'deployment', summary: 'Deploy single weighbridge security posts or 300+ warehouse loaders, IFM cleaners, and factory helpers within 24–72 hours.' },
  { id: 5, name: '4-Stage SLA Onboarding', badge: 'Zero Gap Roll-Call', category: 'deployment', summary: '1. Site Vulnerability Survey -> 2. Zone A/B Cost Sheet -> 3. Police PCC & ESIC Issue -> 4. Day-1 Biometric Supervisor Handover.' },
  { id: 6, name: 'Reliever Bench Pool', badge: '< 4hr Backfill', category: 'deployment', summary: 'Mandatory 1/6th weekly-off reliever allocation guarantees zero unmanned factory gates or stopped 3PL conveyor lines.' },
  { id: 7, name: 'Industry Sector Mastery', badge: '15 Sectors', category: 'experience', summary: 'Proven governance across steel plants, petrochemical docks, cold chains, 3PL hubs, hospitals, IT SEZs, and PSU universities.' },
  { id: 8, name: 'EPF & ESIC Pass-Through', badge: '100% TRRN Proof', category: 'compliance', summary: 'Monthly UAN Electronic Challan-cum-Return (ECR) and ESIC Form 5 remittance receipts submitted directly to Principal Employers.' },
  { id: 9, name: 'WB Zone A/B & State Parity', badge: 'Zero Undercutting', category: 'compliance', summary: 'Exact Gazette-notified Basic + VDA, 8.33% Statutory Bonus, and LWF provisioning preventing union friction or labour notices.' },
] as const;

export default function EvidenceTrustEngine({
  cityName,
  stateName,
  serviceName,
  showTitle = true,
}: EvidenceTrustEngineProps) {
  const [tab, setTab] = useState<'all' | 'authority' | 'deployment' | 'compliance'>('all');
  const locationLabel = cityName && stateName ? `${cityName}, ${stateName}` : cityName || stateName || 'West Bengal & Pan-India';

  const visible = tab === 'all' ? PARAMETERS : PARAMETERS.filter((p) => p.category === tab);

  return (
    <section className="py-14 bg-white border-t border-slate-200">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {showTitle && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C]">
                <ShieldCheck className="w-4 h-4 text-[#F09200]" />
                9-Point Operational Verification Framework
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#001C36]">
                {serviceName ? `${serviceName} Governance in ${locationLabel}` : `Deployment Assurance Across ${locationLabel}`}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['all', 'authority', 'deployment', 'compliance'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                    tab === key ? 'bg-[#001C36] text-[#F09200]' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((p) => (
            <div key={p.id} className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h3 className="font-bold text-[#001C36] text-base">{p.name}</h3>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#00558C]/10 text-[#00558C]">
                  {p.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/request-audit"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00558C] hover:text-[#F09200]"
          >
            Book Principal Employer Audit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
