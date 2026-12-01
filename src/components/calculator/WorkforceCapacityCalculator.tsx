'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  OPERATIONAL_HUBS,
  SOURCING_TIERS,
  evaluateDeploymentFeasibility,
  type DeploymentEvaluationRequest,
} from '@/lib/capacityModel';
import { Shield, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export default function WorkforceCapacityCalculator() {
  const [hubId, setHubId] = useState<string>(OPERATIONAL_HUBS[0].hubId);
  const [numberOfPosts, setNumberOfPosts] = useState<number>(10);
  const [shiftCoverage, setShiftCoverage] =
    useState<DeploymentEvaluationRequest['shiftCoverage']>('24x7_continuous');
  const [category, setCategory] = useState<keyof typeof SOURCING_TIERS>('welders_ibr_mig_tig');
  const [clientCreditDays, setClientCreditDays] =
    useState<DeploymentEvaluationRequest['clientCreditDays']>(45);

  const evaluation = useMemo(() => {
    return evaluateDeploymentFeasibility({
      hubId,
      numberOfPosts,
      shiftCoverage,
      category,
      clientCreditDays,
    });
  }, [hubId, numberOfPosts, shiftCoverage, category, clientCreditDays]);

  const selectedTier = SOURCING_TIERS[category];
  const selectedHub = OPERATIONAL_HUBS.find((h) => h.hubId === hubId) || OPERATIONAL_HUBS[0];

  const formatINR = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-[#001C36] border border-white/10 rounded-3xl shadow-2xl p-6 sm:p-10 text-white">
      <div className="border-b border-white/10 pb-6 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#F09200] text-xs font-bold uppercase tracking-wider mb-3">
          <Shield className="w-3.5 h-3.5" />
          <span>Enterprise Workforce Supply &amp; Float Simulation</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold">
          Operational Capacity, Reliever Roster &amp; Payroll Float Model
        </h3>
        <p className="text-slate-300 text-sm mt-2">
          Model exact active personnel counts (including statutory 1/6th weekly-off relievers), lead time, and 60-day payroll float readiness.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              1. Deployment Region / Operating Hub
            </label>
            <select
              value={hubId}
              onChange={(e) => setHubId(e.target.value)}
              className="w-full bg-[#07294A] border border-white/20 rounded-xl px-4 py-3 text-white text-sm"
            >
              {OPERATIONAL_HUBS.map((hub) => (
                <option key={hub.hubId} value={hub.hubId}>
                  {hub.name} ({hub.clraJurisdiction === 'DIRECT_FORM_VI' ? 'CLRA Form-VI Direct' : 'Central & State Hub'})
                </option>
              ))}
            </select>
            <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-300 mt-1.5">
              <span>Supervisors: {selectedHub.activeSupervisors} Active</span>
              <span>Reserve Held: {formatINR(selectedHub.monthlyPayrollReserveHeldINR)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                2. Trade Stations / Work Benches ({numberOfPosts})
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={numberOfPosts}
                onChange={(e) => setNumberOfPosts(Math.max(1, Number(e.target.value) || 1))}
                className="w-full bg-[#07294A] border border-white/20 rounded-xl px-4 py-3 text-white text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                3. Shift Coverage Pattern
              </label>
              <select
                value={shiftCoverage}
                onChange={(e) => setShiftCoverage(e.target.value as DeploymentEvaluationRequest['shiftCoverage'])}
                className="w-full bg-[#07294A] border border-white/20 rounded-xl px-4 py-3 text-white text-sm"
              >
                <option value="24x7_continuous">24x7 Continuous (3 x 8hr Shifts + Relievers)</option>
                <option value="12h_dual">12-Hour Day &amp; Night Dual Shifts</option>
                <option value="8h_single">8-Hour Daytime Single Shift</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                4. Personnel Tier
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as keyof typeof SOURCING_TIERS)}
                className="w-full bg-[#07294A] border border-white/20 rounded-xl px-4 py-3 text-white text-sm"
              >
                {Object.entries(SOURCING_TIERS).map(([k, tier]) => (
                  <option key={k} value={k}>
                    {tier.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                5. Client Payment Cycle (Credit Days)
              </label>
              <select
                value={clientCreditDays}
                onChange={(e) => setClientCreditDays(Number(e.target.value) as 30 | 45 | 60)}
                className="w-full bg-[#07294A] border border-white/20 rounded-xl px-4 py-3 text-white text-sm"
              >
                <option value={30}>30 Days Standard Invoice Credit</option>
                <option value={45}>45 Days Corporate ERP Cycle</option>
                <option value={60}>60 Days PSU / Infrastructure Cycle</option>
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Feasibility Output
              </span>
              {evaluation.feasible ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" /> Immediate Capacity
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-300">
                  <AlertCircle className="w-4 h-4" /> Staged Rollout
                </span>
              )}
            </div>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-300">Base Trade Headcount</dt>
                <dd className="font-mono font-bold">{evaluation.baseWorkmenNeeded} Staff</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-300">1/6th Statutory Relievers</dt>
                <dd className="font-mono font-bold text-[#F09200]">+{evaluation.relieversNeeded} Staff</dd>
              </div>
              <div className="flex justify-between text-base font-extrabold pt-2 border-t border-white/10">
                <dt>Total Mobilized Roster</dt>
                <dd className="font-mono text-white">{evaluation.totalHeadcountDeployed} Staff</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-300">Estimated Mobilization Lead</dt>
                <dd className="font-semibold">{selectedTier.sourcingLeadTimeLabel}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-300">Required Agency Float</dt>
                <dd className="font-mono font-bold text-emerald-300">
                  {formatINR(evaluation.requiredPayrollFloatReserveINR)}
                </dd>
              </div>
            </dl>
          </div>

          <Link
            href="/quote"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] font-bold text-sm transition-colors"
          >
            <span>Book Mobilization Slot</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
