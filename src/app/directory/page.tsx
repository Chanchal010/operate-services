import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { B2B_WORKFORCE_SERVICES, B2B_LOCATION_HUBS } from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { MapPin, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'B2B Workforce Trades & 575+ Industrial Hubs Directory',
  description:
    'Complete directory of verified blue-collar trade services and 575+ Indian cities and micro-localities covered by OperateServices.',
  alternates: { canonical: `${siteConfig.url}/directory` },
};

export default function DirectoryPage() {
  const wbHubs = B2B_LOCATION_HUBS.filter((l) => l.state === 'West Bengal');
  const nationalHubs = B2B_LOCATION_HUBS.filter((l) => l.state !== 'West Bengal').slice(0, 60);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'B2B Directory', url: '/directory' },
      ]}
      badge="575+ B2B Deployment Hubs"
      title="OperateServices Trades & Location Directory"
      subtitle="Navigate every deployable trade, West Bengal industrial hub, and Pan-India commercial zone."
    >
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          13 B2B Workforce &amp; Trade Verticals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {B2B_WORKFORCE_SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/hire-workers/${s.slug}`}
              className="p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-xs font-bold text-[#001C36] flex items-center justify-between"
            >
              <span>{s.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          West Bengal Priority Hubs ({wbHubs.length})
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {wbHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/jobs/location/${hub.slug}`}
              className="p-2.5 rounded-lg bg-[#F8FAFC] hover:bg-[#00558C] hover:text-white border border-slate-200 text-xs font-semibold text-[#001C36] flex items-center gap-1.5"
            >
              <MapPin className="w-3 h-3 text-[#F09200] shrink-0" />
              <span className="truncate">{hub.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          National Industrial Hubs Sample (60 of {B2B_LOCATION_HUBS.length} Total)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {nationalHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/jobs/location/${hub.slug}`}
              className="p-2.5 rounded-lg bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-xs font-semibold text-[#001C36] flex items-center gap-1.5"
            >
              <MapPin className="w-3 h-3 text-[#00558C] shrink-0" />
              <span className="truncate">{hub.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
