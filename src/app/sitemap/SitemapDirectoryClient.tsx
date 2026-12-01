'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ACS_SERVICES } from '@/lib/services';
import { ACS_CITIES, ACS_STATES } from '@/lib/cities';
import { ACS_INDUSTRIES } from '@/lib/industries';
import { getAllCorridors } from '@/lib/corridors';
import { getAllIndustrialParks } from '@/lib/industrialParks';
import { B2B_WORKFORCE_SERVICES, B2B_WORKER_ROLES } from '@/lib/metromitraB2B';

export default function SitemapDirectoryClient() {
  const [cityQuery, setCityQuery] = useState('');
  const corridors = getAllCorridors();
  const parks = getAllIndustrialParks();
  const matchingCities = cityQuery.trim()
    ? ACS_CITIES.filter((c) => c.name.toLowerCase().includes(cityQuery.toLowerCase())).slice(0, 60)
    : ACS_CITIES.slice(0, 60);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36] mb-4">Core B2B &amp; Compliance Pages</h2>
          <ul className="space-y-2 text-sm text-[#00558C] font-medium">
            <li><Link href="/" className="hover:underline">Home — OperateServices</Link></li>
            <li><Link href="/procurement" className="hover:underline">Enterprise Procurement Hub</Link></li>
            <li><Link href="/rate-card-calculator" className="hover:underline">WB / MH / KA Wage Calculator</Link></li>
            <li><Link href="/compliance" className="hover:underline">CLRA, Factories Act &amp; EPF Compliance Shield</Link></li>
            <li><Link href="/credentials" className="hover:underline">Statutory Credentials Vault</Link></li>
            <li><Link href="/tenders" className="hover:underline">GeM &amp; PSU Tenders</Link></li>
            <li><Link href="/request-audit" className="hover:underline">Request Compliance Audit</Link></li>
            <li><Link href="/quote" className="hover:underline">Request Commercial Quote</Link></li>
            <li><Link href="/clients" className="hover:underline">Client Sectors &amp; References</Link></li>
            <li><Link href="/case-studies" className="hover:underline">Enterprise Case Studies</Link></li>
            <li><Link href="/insights" className="hover:underline">Regulatory Insights</Link></li>
            <li><Link href="/sectors" className="hover:underline">{ACS_INDUSTRIES.length} Industry Sectors</Link></li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36] mb-4">All B2B Services ({ACS_SERVICES.length})</h2>
          <ul className="space-y-1.5 text-xs text-[#00558C] font-medium max-h-80 overflow-y-auto">
            {ACS_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36] mb-4">B2B Bulk Hiring &amp; Trades</h2>
          <ul className="space-y-1.5 text-xs text-[#00558C] font-medium">
            <li><Link href="/hire-workers" className="hover:underline font-bold">Hire Bulk Workers Hub</Link></li>
            <li><Link href="/for-companies" className="hover:underline font-bold">For Companies (Bulk SLAs)</Link></li>
            <li><Link href="/for-contractors" className="hover:underline font-bold">For EPC &amp; Site Contractors</Link></li>
            <li><Link href="/post-job" className="hover:underline font-bold">Post Bulk Requirement</Link></li>
            <li><Link href="/directory" className="hover:underline">Service &amp; Locality Directory</Link></li>
            <li><Link href="/guides" className="hover:underline">B2B Hiring &amp; Statutory Guides</Link></li>
            {B2B_WORKFORCE_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/hire-workers/${s.slug}`} className="hover:underline">
                  Hire {s.name}
                </Link>
              </li>
            ))}
            {B2B_WORKER_ROLES.slice(0, 6).map((r) => (
              <li key={r.slug}>
                <Link href={`/jobs/${r.slug}`} className="hover:underline">
                  Role: {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36] mb-4">Industrial Corridors ({corridors.length}) &amp; Parks ({parks.length})</h2>
          <div className="flex flex-wrap gap-2">
            {corridors.map((c) => (
              <Link
                key={c.slug}
                href={`/corridors/${c.slug}`}
                className="text-xs px-2.5 py-1 rounded bg-[#F8FAFC] border border-slate-200 text-[#00558C] hover:bg-[#001C36] hover:text-white"
              >
                {c.name}
              </Link>
            ))}
            {parks.slice(0, 12).map((p) => (
              <Link
                key={p.slug}
                href={`/industrial-parks/${p.slug}`}
                className="text-xs px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-[#001C36] hover:bg-[#F09200]"
              >
                {p.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h2 className="text-lg font-extrabold text-[#001C36] mb-4">15 Sectors &amp; State Hubs ({ACS_STATES.length})</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {ACS_INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/sectors/${ind.slug}`}
                className="text-xs px-2.5 py-1 rounded bg-[#F8FAFC] border border-slate-200 text-[#00558C] hover:underline"
              >
                {ind.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-extrabold text-[#001C36]">Indian Cities Preview ({ACS_CITIES.length}+ Total)</h2>
          <input
            type="text"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder="Filter city directory..."
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs w-64"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {matchingCities.map((c) => (
            <Link key={c.slug} href={`/location/${c.slug}`} className="text-xs text-[#00558C] hover:underline px-2 py-1 rounded bg-slate-50">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
