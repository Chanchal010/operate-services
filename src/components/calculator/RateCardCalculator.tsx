'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  AlertTriangle,
  Calculator,
  Download,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import {
  WB_WAGES_ZONE_A,
  WB_WAGES_ZONE_B,
  WB_CURRENT_PERIOD,
  WB_EPF_EMPLOYER_RATE,
  WB_ESIC_EMPLOYER_RATE,
  WB_BONUS_RATE,
  WB_LWF,
} from '@/lib/wb-wages';
import { MH_WAGES_ZONE_I, MH_WAGES_ENG_ZONE_I, MH_CURRENT_PERIOD } from '@/lib/mh-wages';
import { KA_WAGES_ZONE_1, KA_WAGES_ZONE_2, KA_CURRENT_PERIOD } from '@/lib/ka-wages';
import { PAN_INDIA_HEAVY_GAZETTES } from '@/lib/industrial-wages';

interface WageZoneConfig {
  stateName: string;
  zoneName: string;
  rates: {
    unskilled: number;
    semiSkilled: number;
    skilled: number;
    highlySkilled: number;
  };
  lwfMonthly: number;
  gazetteRef: string;
  effectivePeriod: string;
}

const WAGE_ZONES: Record<string, WageZoneConfig> = {
  'wb-zone-a': {
    stateName: 'West Bengal',
    zoneName: 'Zone A — Kolkata, Salt Lake, Howrah, Dankuni, Durgapur, Asansol, Siliguri Municipal & WBIDC Parks',
    rates: {
      unskilled: WB_WAGES_ZONE_A.unskilled.monthly,
      semiSkilled: WB_WAGES_ZONE_A.semiSkilled.monthly,
      skilled: WB_WAGES_ZONE_A.skilled.monthly,
      highlySkilled: WB_WAGES_ZONE_A.highlySkilled.monthly,
    },
    lwfMonthly: Number((WB_LWF.employer / 6).toFixed(2)),
    gazetteRef: 'WB Labour Commissioner Semi-Annual VDA Circular (Zone A)',
    effectivePeriod: WB_CURRENT_PERIOD,
  },
  'wb-zone-b': {
    stateName: 'West Bengal',
    zoneName: 'Zone B — Non-Municipal Rural / Gram Panchayat Industrial Blocks in West Bengal',
    rates: {
      unskilled: WB_WAGES_ZONE_B.unskilled.monthly,
      semiSkilled: WB_WAGES_ZONE_B.semiSkilled.monthly,
      skilled: WB_WAGES_ZONE_B.skilled.monthly,
      highlySkilled: WB_WAGES_ZONE_B.highlySkilled.monthly,
    },
    lwfMonthly: Number((WB_LWF.employer / 6).toFixed(2)),
    gazetteRef: 'WB Labour Commissioner Semi-Annual VDA Circular (Zone B)',
    effectivePeriod: WB_CURRENT_PERIOD,
  },
  'mh-zone-1-shops': {
    stateName: 'Maharashtra',
    zoneName: 'Zone I (Shops Act) — Mumbai MMR, Bhiwandi, Thane, Pune & Navi Mumbai',
    rates: {
      unskilled: MH_WAGES_ZONE_I.unskilled.monthly,
      semiSkilled: MH_WAGES_ZONE_I.semiSkilled.monthly,
      skilled: MH_WAGES_ZONE_I.skilled.monthly,
      highlySkilled: MH_WAGES_ZONE_I.highlySkilled.monthly,
    },
    lwfMonthly: 12,
    gazetteRef: 'Maharashtra Labour Commissionerate Semi-Annual VDA Schedule',
    effectivePeriod: MH_CURRENT_PERIOD,
  },
  'mh-zone-1-eng': {
    stateName: 'Maharashtra',
    zoneName: 'Zone I (Engineering) — Chakan MIDC, Talegaon, Pimpri & Aurangabad Factories',
    rates: {
      unskilled: MH_WAGES_ENG_ZONE_I.unskilled.monthly,
      semiSkilled: MH_WAGES_ENG_ZONE_I.semiSkilled.monthly,
      skilled: MH_WAGES_ENG_ZONE_I.skilled.monthly,
      highlySkilled: MH_WAGES_ENG_ZONE_I.highlySkilled.monthly,
    },
    lwfMonthly: 12,
    gazetteRef: 'Maharashtra Engineering Industry VDA Notification',
    effectivePeriod: MH_CURRENT_PERIOD,
  },
  'ka-zone-1': {
    stateName: 'Karnataka',
    zoneName: 'Zone 1 — Bengaluru BBMP, Peenya, Electronic City, Whitefield & Hoskote',
    rates: {
      unskilled: KA_WAGES_ZONE_1.unskilled.monthly,
      semiSkilled: KA_WAGES_ZONE_1.semiSkilled.monthly,
      skilled: KA_WAGES_ZONE_1.skilled.monthly,
      highlySkilled: KA_WAGES_ZONE_1.highlySkilled.monthly,
    },
    lwfMonthly: 8.33,
    gazetteRef: 'Karnataka Labour Dept Notification No. KAE 411 LWA 2023',
    effectivePeriod: KA_CURRENT_PERIOD,
  },
  'ka-zone-2': {
    stateName: 'Karnataka',
    zoneName: 'Zone 2 — Mysuru, Hubballi-Dharwad, Mangaluru & Belagavi Municipal Corporations',
    rates: {
      unskilled: KA_WAGES_ZONE_2.unskilled.monthly,
      semiSkilled: KA_WAGES_ZONE_2.semiSkilled.monthly,
      skilled: KA_WAGES_ZONE_2.skilled.monthly,
      highlySkilled: KA_WAGES_ZONE_2.highlySkilled.monthly,
    },
    lwfMonthly: 8.33,
    gazetteRef: 'Karnataka Labour Dept Gazette Zone 2',
    effectivePeriod: KA_CURRENT_PERIOD,
  },
  'central-sphere': {
    stateName: 'Central Sphere (GeM / PSU)',
    zoneName: 'Central CLC Notification — Railways, Power Utilities, Mines, Major Ports & Central PSUs',
    rates: {
      unskilled: 20228,
      semiSkilled: 22438,
      skilled: 24726,
      highlySkilled: 26858,
    },
    lwfMonthly: 0,
    gazetteRef: 'Chief Labour Commissioner (Central) Area A VDA Notification',
    effectivePeriod: 'April 2026 – September 2026',
  },
  ...Object.fromEntries(
    PAN_INDIA_HEAVY_GAZETTES.map((g) => [
      `${g.code.toLowerCase()}-heavy`,
      {
        stateName: g.stateName,
        zoneName: g.zoneLabel,
        rates: g.monthlyFloor,
        lwfMonthly: 10,
        gazetteRef: g.authority,
        effectivePeriod: g.gazettePeriod,
      },
    ])
  ),
};

type SkillKey = 'unskilled' | 'semiSkilled' | 'skilled' | 'highlySkilled';

const ROLE_LABELS: Record<SkillKey, string> = {
  unskilled: 'Unskilled (Factory Plant Helper / Hamali Loader / General Sweeper)',
  semiSkilled: 'Semi-Skilled (Khalasi Erection Crew / Reach Loader / Mechanized Housekeeping)',
  skilled: 'Skilled (Pipe & Mech Fitter / Certified Rigger / ITI Electrician / HVAC Tech)',
  highlySkilled: 'Highly Skilled (Certified MIG/TIG/6G Welder / MW Fitter / Fabricator / Foreman / Safety Officer)',
};

export default function RateCardCalculator() {
  const [zoneKey, setZoneKey] = useState<string>('wb-zone-a');
  const [skill, setSkill] = useState<SkillKey>('highlySkilled');
  const [headcount, setHeadcount] = useState<number>(12);
  const [includeReliever, setIncludeReliever] = useState<boolean>(true);
  const [includeBonus, setIncludeBonus] = useState<boolean>(true);
  const [serviceMarginPct, setServiceMarginPct] = useState<number>(8);

  const selectedZone = WAGE_ZONES[zoneKey] || WAGE_ZONES['wb-zone-a'];

  const calc = useMemo(() => {
    const basicVda = selectedZone.rates[skill];
    const epf = Math.round(Math.min(basicVda, 15000) * WB_EPF_EMPLOYER_RATE);
    const esic = basicVda <= 21000 ? Math.round(basicVda * WB_ESIC_EMPLOYER_RATE) : 0;
    const bonus = includeBonus ? Math.round(basicVda * WB_BONUS_RATE) : 0;
    const lwf = Math.round(selectedZone.lwfMonthly);
    const reliever = includeReliever ? Math.round(basicVda / 6) : 0;
    const statutoryPerHead = basicVda + epf + esic + bonus + lwf + reliever;
    const serviceCharge = Math.round(statutoryPerHead * (serviceMarginPct / 100));
    const subTotalPerHead = statutoryPerHead + serviceCharge;
    const gstPerHead = Math.round(subTotalPerHead * 0.18);
    const totalWithGstPerHead = subTotalPerHead + gstPerHead;

    return {
      basicVda,
      epf,
      esic,
      bonus,
      lwf,
      reliever,
      statutoryPerHead,
      serviceCharge,
      subTotalPerHead,
      gstPerHead,
      totalWithGstPerHead,
      monthlyInvoiceExGst: subTotalPerHead * headcount,
      monthlyInvoiceIncGst: totalWithGstPerHead * headcount,
    };
  }, [selectedZone, skill, headcount, includeReliever, includeBonus, serviceMarginPct]);

  const handleDownloadCsv = () => {
    trackEvent('rate_card_download', { zone: zoneKey, skill, headcount });
    const rows = [
      ['OperateServices Statutory B2B Cost Sheet Estimate', ''],
      ['Zone / Jurisdiction', selectedZone.zoneName],
      ['Effective Period', selectedZone.effectivePeriod],
      ['Skill Category', ROLE_LABELS[skill]],
      ['Headcount', String(headcount)],
      ['Basic + VDA (INR/mo)', String(calc.basicVda)],
      ['Employer EPF 13% (INR)', String(calc.epf)],
      ['Employer ESIC 3.25% (INR)', String(calc.esic)],
      ['Statutory Bonus 8.33% (INR)', String(calc.bonus)],
      ['1/6th Weekly Reliever Allowance (INR)', String(calc.reliever)],
      ['Labour Welfare Fund (INR)', String(calc.lwf)],
      ['Total Statutory Floor Per Head (INR)', String(calc.statutoryPerHead)],
      [`Service Margin (${serviceMarginPct}%)`, String(calc.serviceCharge)],
      ['Taxable Billing Per Head (INR)', String(calc.subTotalPerHead)],
      ['GST 18% Per Head (INR)', String(calc.gstPerHead)],
      ['Total Invoice Per Head Inc. GST (INR)', String(calc.totalWithGstPerHead)],
      ['Monthly Site Invoice Ex-GST (INR)', String(calc.monthlyInvoiceExGst)],
    ];
    const csv = rows.map((r) => `"${r[0]}","${r[1]}"`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `operateservices-rate-card-${zoneKey}-${skill}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      <div className="bg-[#001C36] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F09200] mb-1">
            <Calculator className="w-4 h-4" />
            <span>Statutory Cost Sheet &amp; Minimum Wage Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            WB Zone A/B, MH, KA &amp; Central GeM CTC Calculator
          </h2>
        </div>
        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] text-sm font-bold cursor-pointer transition-colors shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Rate Sheet CSV</span>
        </button>
      </div>

      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <label htmlFor="rc-zone" className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-2">
              1. State &amp; Minimum Wage Zone
            </label>
            <select
              id="rc-zone"
              value={zoneKey}
              onChange={(e) => setZoneKey(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#081C31] focus:border-[#00558C] focus:outline-none"
            >
              {Object.entries(WAGE_ZONES).map(([k, cfg]) => (
                <option key={k} value={k}>
                  {cfg.stateName} — {cfg.zoneName}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-500">
              Ref: {selectedZone.gazetteRef} ({selectedZone.effectivePeriod})
            </p>
          </div>

          <div>
            <label htmlFor="rc-skill" className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-2">
              2. Workforce Trade / Skill Classification
            </label>
            <select
              id="rc-skill"
              value={skill}
              onChange={(e) => setSkill(e.target.value as SkillKey)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#081C31] focus:border-[#00558C] focus:outline-none"
            >
              {Object.entries(ROLE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rc-headcount" className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-2">
                3. Deployed Headcount ({headcount} Staff)
              </label>
              <input
                id="rc-headcount"
                type="number"
                min={1}
                max={2000}
                value={headcount}
                onChange={(e) => setHeadcount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#001C36] tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="rc-margin" className="block text-xs font-bold uppercase tracking-wider text-[#001C36] mb-2">
                4. Agency Service Charge ({serviceMarginPct}%)
              </label>
              <input
                id="rc-margin"
                type="range"
                min={3.85}
                max={15}
                step={0.25}
                value={serviceMarginPct}
                onChange={(e) => setServiceMarginPct(Number(e.target.value))}
                className="w-full accent-[#00558C] cursor-pointer mt-2"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                GeM minimum compliance floor is 3.85%+; standard full-SLA B2B is 7–10%.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200">
            <label className="flex items-center gap-3 text-sm font-medium text-[#081C31] cursor-pointer">
              <input
                type="checkbox"
                checked={includeReliever}
                onChange={(e) => setIncludeReliever(e.target.checked)}
                className="w-4 h-4 accent-[#00558C]"
              />
              <span>Include 1/6th Weekly-Off Reliever Reserve (16.67% for 30/31-day continuous coverage)</span>
            </label>

            <label className="flex items-center gap-3 text-sm font-medium text-[#081C31] cursor-pointer">
              <input
                type="checkbox"
                checked={includeBonus}
                onChange={(e) => setIncludeBonus(e.target.checked)}
                className="w-4 h-4 accent-[#00558C]"
              />
              <span>Include Statutory Annual Bonus Provision (8.33% Payment of Bonus Act)</span>
            </label>
          </div>

          {serviceMarginPct < 5 && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Procurement Warning: Bids below 5% agency fee rarely cover field supervision, night-check QRT officers, uniforms, and EPF administrative overhead — increasing compliance slippage risk.
              </span>
            </div>
          )}
        </div>

        {/* Breakdown Output */}
        <div className="lg:col-span-6 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00558C]">
                Per-Person Monthly Breakup
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                Zero Wage Undercutting
              </span>
            </div>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Minimum Wage (Basic + VDA)</dt>
                <dd className="font-mono font-bold text-[#001C36]">₹{calc.basicVda.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Employer EPF (13.00% up to ₹15k cap)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.epf.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Employer ESIC (3.25% up to ₹21k gross)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.esic.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Statutory Bonus (8.33%)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.bonus.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Weekly Reliever Cost (1/6th)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.reliever.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Labour Welfare Fund (Monthly Eq.)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.lwf.toLocaleString('en-IN')}</dd>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-between font-bold text-[#001C36]">
                <dt>Statutory Cost Floor (Per Head)</dt>
                <dd className="font-mono">₹{calc.statutoryPerHead.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Service / Supervision Fee ({serviceMarginPct}%)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.serviceCharge.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">GST @ 18% (Input Credit Eligible)</dt>
                <dd className="font-mono font-semibold text-slate-800">₹{calc.gstPerHead.toLocaleString('en-IN')}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-300 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Taxable Site Billing ({headcount} Staff Ex-GST)
              </span>
              <span className="font-mono text-2xl font-extrabold text-[#001C36]">
                ₹{calc.monthlyInvoiceExGst.toLocaleString('en-IN')}/mo
              </span>
            </div>
            <div className="flex items-baseline justify-between text-xs text-slate-600">
              <span>Total Payable Inc. 18% GST</span>
              <span className="font-mono font-bold text-[#00558C]">
                ₹{calc.monthlyInvoiceIncGst.toLocaleString('en-IN')}/mo
              </span>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#001C36] hover:bg-[#00558C] text-white text-sm font-bold transition-colors"
              >
                <span>Lock Rate Card &amp; Request Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/request-audit"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-[#001C36]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#F09200]" />
                <span>Audit Existing Vendor</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
