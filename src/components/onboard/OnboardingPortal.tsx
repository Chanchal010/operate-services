'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Users,
  ShieldCheck,
  Briefcase,
  Building2,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import {
  ONBOARDING_WORK_TYPES,
  getWorkTypeById,
  type OnboardingWorkTypeId,
} from '@/data/onboardingWorkTypes';
import { buildPreFilledWhatsAppUrl, submitSheetLead } from '@/lib/leadCapture';

type OnboardingApplicantType = 'ITI_Worker_Candidate' | 'EPC_Contractor' | 'B2B_Enterprise';

export default function OnboardingPortal({ initialWorkType }: { initialWorkType?: string }) {
  const defaultWork =
    ONBOARDING_WORK_TYPES.find((w) => w.id === initialWorkType)?.id || 'welding-fabrication';

  const [applicantType, setApplicantType] = useState<OnboardingApplicantType>('ITI_Worker_Candidate');
  const [workTypeId, setWorkTypeId] = useState<OnboardingWorkTypeId>(defaultWork);
  const [subTrade, setSubTrade] = useState(getWorkTypeById(defaultWork).sampleTrades[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Barrackpore / Kolkata, West Bengal');
  const [qualification, setQualification] = useState('NCVT / SCVT ITI Certified');
  const [experience, setExperience] = useState('2–5 Years Plant Experience');
  const [availability, setAvailability] = useState('Immediate (All 3 Shifts)');
  const [teamStrength, setTeamStrength] = useState('Individual Specialist');
  const [kycReady, setKycReady] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedWork = getWorkTypeById(workTypeId);

  const handleSelectWork = (id: OnboardingWorkTypeId) => {
    setWorkTypeId(id);
    const next = getWorkTypeById(id);
    setSubTrade(next.sampleTrades[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || submitting) return;
    setSubmitting(true);

    const { referenceId } = await submitSheetLead({
      sheetTab: 'Worker_Onboarding',
      userType: applicantType,
      workCategory: selectedWork.title,
      payload: {
        applicantType,
        workTypeId: selectedWork.id,
        workTypeTitle: selectedWork.title,
        subTrade,
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city: city.trim(),
        qualification,
        experience,
        availability,
        teamStrength,
        aadhaarBankReady: kycReady,
      },
    });

    setSubmitting(false);
    setSubmittedRef(referenceId);
  };

  const joinWhatsAppHref = selectedWork.whatsappGroupUrl
    ? selectedWork.whatsappGroupUrl
    : buildPreFilledWhatsAppUrl({
        customText: [
          `*OperateServices Onboarding Complete — Ref #${submittedRef || 'NEW'}*`,
          `Role: ${applicantType.replace(/_/g, ' ')}`,
          `Work Group: ${selectedWork.title}`,
          `Trade: ${subTrade}`,
          `Name: ${fullName} | Phone: ${phone}`,
          `City: ${city} | Exp: ${experience}`,
          `Please send me the official ${selectedWork.shortLabel} WhatsApp group invite link so I can receive active shift alerts.`,
        ].join('\n'),
      });

  return (
    <div className="space-y-12">
      {/* 3-Step Visual Onboarding Process Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            step: 'STEP 01',
            title: 'Select Work Category & Trade',
            desc: 'Choose from 8 verified industrial & PM-SETU work groups matching your trade certificate or team capability.',
          },
          {
            step: 'STEP 02',
            title: 'Log Profile to Master Roster',
            desc: 'Zero consultancy fee (₹0 brokerage). Your profile syncs directly to OperateServices deployment coordinators.',
          },
          {
            step: 'STEP 03',
            title: 'Join Trade WhatsApp Dispatch Group',
            desc: 'Instant access to your dedicated work-type WhatsApp community for active plant shifts, coupons & site alerts.',
          },
        ].map((item) => (
          <div key={item.step} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="font-mono text-xs font-extrabold text-[#F09200]">{item.step}</div>
            <h2 className="text-lg font-extrabold text-[#001C36] mt-1">{item.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Main Interactive Onboarding Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Choose Applicant Role & 8 Work Types */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#00558C]">
              1. Who is Onboarding Today?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: 'ITI_Worker_Candidate' as const,
                  label: 'ITI / Skilled Worker',
                  sub: '₹0 Fee Direct Job Pool',
                  icon: UserCheck,
                },
                {
                  id: 'EPC_Contractor' as const,
                  label: 'Trade Foreman / Gang',
                  sub: 'Bring 5–50+ Crew',
                  icon: Users,
                },
                {
                  id: 'B2B_Enterprise' as const,
                  label: 'Factory / Hirer Partner',
                  sub: 'Hire On-Demand Teams',
                  icon: Building2,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = applicantType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setApplicantType(opt.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#001C36] border-[#001C36] text-white shadow-sm'
                        : 'bg-[#F8FAFC] border-slate-200 text-[#001C36] hover:border-[#00558C]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-1.5 ${active ? 'text-[#F09200]' : 'text-[#00558C]'}`} />
                    <div className="text-xs font-extrabold">{opt.label}</div>
                    <div className={`text-[11px] mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                      {opt.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#00558C]">
                2. Choose Your Work Type ({ONBOARDING_WORK_TYPES.length} Trade Groups)
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Separate WhatsApp Group Each
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ONBOARDING_WORK_TYPES.map((wt) => {
                const active = workTypeId === wt.id;
                return (
                  <button
                    key={wt.id}
                    type="button"
                    onClick={() => handleSelectWork(wt.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      active
                        ? 'border-2 border-[#F09200] bg-amber-50/70 shadow-sm'
                        : 'border-slate-200 bg-[#F8FAFC] hover:border-[#00558C]'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#00558C]">
                        {wt.categoryTag}
                      </div>
                      <div className="text-sm font-extrabold text-[#001C36] mt-0.5">
                        {wt.shortLabel}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                        {wt.sampleTrades.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-slate-200/70 text-[11px] font-mono font-bold text-[#F09200]">
                      {wt.monthlyPayBracket}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Structured Onboarding Form OR WhatsApp Group Join Confirmation */}
        <div className="lg:col-span-6">
          {submittedRef ? (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-7 sm:p-9 shadow-xl space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="font-mono text-xs font-extrabold uppercase text-emerald-700">
                    Onboarding Registered · Ref #{submittedRef}
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#001C36] mt-1">
                    Welcome, {fullName}!
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Your profile under <strong className="text-[#001C36]">{selectedWork.title}</strong> ({subTrade}) is saved in our deployment roster.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#001C36] text-white space-y-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
                  Next Mandatory Step · Join Official Trade Community
                </div>
                <h4 className="text-lg font-extrabold">
                  {selectedWork.shortLabel} — Verified WhatsApp Dispatch Group
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  All daily plant shut-down slots, direct MSME factory openings, coupon test dates, and shift requirements for <strong className="text-white">{selectedWork.shortLabel}</strong> are posted live inside this WhatsApp group.
                </p>

                <a
                  href={joinWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    submitSheetLead({
                      sheetTab: 'WhatsApp_Group_Joins',
                      userType: applicantType,
                      workCategory: selectedWork.title,
                      payload: {
                        onboardingRefId: submittedRef,
                        fullName: fullName.trim(),
                        phone: phone.trim(),
                        email: email.trim(),
                        city: city.trim(),
                        qualification,
                        experience,
                        workTypeId: selectedWork.id,
                        workTypeTitle: selectedWork.title,
                        subTrade,
                        groupUrl: selectedWork.whatsappGroupUrl || 'pre-filled-dispatch-request',
                      },
                    });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#001C36] font-extrabold text-sm sm:text-base shadow-lg transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>
                    {selectedWork.whatsappGroupUrl
                      ? `Join ${selectedWork.shortLabel} WhatsApp Group`
                      : `Get Instant ${selectedWork.shortLabel} Group Link on WhatsApp`}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="font-bold text-[#00558C] hover:underline cursor-pointer"
                >
                  ← Onboard Another Person / Trade
                </button>
                <Link href="/iti-technical-manpower" className="font-bold text-[#001C36] hover:underline">
                  Explore 40 ITI &amp; PM-SETU Trades →
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xl space-y-4"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
                    3. Complete Verified Onboarding
                  </div>
                  <h3 className="text-xl font-extrabold text-[#001C36] mt-0.5">
                    {selectedWork.title}
                  </h3>
                </div>
                <ShieldCheck className="w-6 h-6 text-[#00558C] shrink-0" />
              </div>

              <p className="text-xs text-slate-600 bg-[#F8FAFC] p-3 rounded-xl border border-slate-200">
                {applicantType === 'B2B_Enterprise' ? selectedWork.b2bInquiryHint : selectedWork.workerJoinHint}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Subhajit Das"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    Primary Trade / Specialization
                  </label>
                  <select
                    value={subTrade}
                    onChange={(e) => setSubTrade(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                  >
                    {selectedWork.sampleTrades.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    City &amp; Preferred Work Belt *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    Trade Qualification / License
                  </label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option>NCVT / SCVT ITI Certified</option>
                    <option>PM-SETU / Tata Tech CoE Trained</option>
                    <option>ASME / IBR 6G Coupon / CEA Wireman</option>
                    <option>Diploma / B.Tech Supervisor</option>
                    <option>Experienced Hands-On Tradesman</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    {applicantType === 'B2B_Enterprise' ? 'Required Crew Size' : 'Experience Level'}
                  </label>
                  <input
                    type="text"
                    value={applicantType === 'B2B_Enterprise' ? teamStrength : experience}
                    onChange={(e) =>
                      applicantType === 'B2B_Enterprise'
                        ? setTeamStrength(e.target.value)
                        : setExperience(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#001C36] mb-1">
                    Shift Availability
                  </label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option>Immediate (All 3 Shifts)</option>
                    <option>Within 7 Days</option>
                    <option>Outstation Shutdown Travel Ready</option>
                    <option>Day Shift / Local Only</option>
                  </select>
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-700 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={kycReady}
                  onChange={(e) => setKycReady(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300"
                />
                <span>
                  I confirm valid Aadhaar KYC &amp; bank passbook readiness for direct NEFT wages &amp; EPF/ESIC (Zero brokerage / zero registration fee).
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] font-extrabold text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>{submitting ? 'Registering & Preparing Group Link...' : 'Submit Onboarding & Get WhatsApp Group Link'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Live Overview Showcase of All 8 Trade WhatsApp Communities */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5">
          <Briefcase className="w-5 h-5 text-[#F09200]" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#001C36]">
            Official Trade-Wise WhatsApp Dispatch Channels
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          OperateServices segments active site openings, shutdown calls, and verified contractor benches across 8 dedicated trade groups so workers receive relevant opportunities immediately after onboarding:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#001C36] text-white text-xs uppercase tracking-wider">
                <th className="p-3.5 rounded-tl-xl">Work Category</th>
                <th className="p-3.5">Included Trades</th>
                <th className="p-3.5">Monthly Pay Bracket</th>
                <th className="p-3.5 rounded-tr-xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ONBOARDING_WORK_TYPES.map((wt) => (
                <tr key={wt.id} className="hover:bg-[#F8FAFC]">
                  <td className="p-3.5 font-extrabold text-[#001C36]">{wt.title}</td>
                  <td className="p-3.5 text-slate-600">{wt.sampleTrades.join(', ')}</td>
                  <td className="p-3.5 font-mono font-bold text-[#F09200] whitespace-nowrap">{wt.monthlyPayBracket}</td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectWork(wt.id);
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="text-xs font-extrabold text-[#00558C] hover:text-[#F09200] cursor-pointer whitespace-nowrap"
                    >
                      Select &amp; Onboard →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
