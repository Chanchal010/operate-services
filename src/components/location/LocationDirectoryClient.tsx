'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, Search, ArrowRight } from 'lucide-react';
import { ACS_CITIES, ACS_STATES } from '@/lib/cities';

export default function LocationDirectoryClient() {
  const [query, setQuery] = useState('');
  const [selectedState, setSelectedState] = useState('West Bengal');

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACS_CITIES.filter((c) => {
      if (!q && selectedState !== 'All' && c.state !== selectedState) return false;
      if (q) {
        return (
          c.name.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, selectedState]);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any Indian city, industrial hub, or district (e.g. Dankuni, Kolkata, Haldia, Durgapur, Pune)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-[#00558C] focus:outline-none"
            />
          </div>

          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-[#001C36] bg-white"
          >
            <option value="All">All States &amp; UTs ({ACS_CITIES.length} Cities)</option>
            {ACS_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {['West Bengal', 'Maharashtra', 'Karnataka', 'Delhi', 'Gujarat', 'Tamil Nadu', 'Telangana', 'Odisha'].map(
            (st) => {
              const stateSlug = ACS_CITIES.find((c) => c.state === st)?.stateSlug ?? st.toLowerCase().replace(/\s+/g, '-');
              return (
                <Link
                  key={st}
                  href={`/location/state/${stateSlug}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#F8FAFC] hover:bg-[#001C36] text-[#001C36] hover:text-white border border-slate-200 transition-colors"
                >
                  {st} State Hub →
                </Link>
              );
            }
          )}
        </div>
      </div>

      <div className="text-sm font-semibold text-slate-600">
        Showing <span className="text-[#001C36] font-bold">{filteredCities.length}</span> operational cities &amp; industrial clusters
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredCities.slice(0, 120).map((city) => (
          <Link
            key={city.slug}
            href={`/location/${city.slug}`}
            className="group p-4 rounded-xl bg-white border border-slate-200 hover:border-[#00558C] hover:shadow-md transition-all flex items-center justify-between"
          >
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#001C36] group-hover:text-[#00558C]">
                <MapPin className="w-3.5 h-3.5 text-[#F09200]" />
                <span>{city.name}</span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{city.state}</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00558C]" />
          </Link>
        ))}
      </div>
    </div>
  );
}
