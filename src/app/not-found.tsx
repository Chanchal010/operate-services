import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArrowRight, Briefcase, Compass, Home, MapPin } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#081C31]">
      <Header />
      <main id="main-content" className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl w-full bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-14 text-center">
          <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#00558C]">
            Error 404 · Page Not Found
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#001C36] mt-3 tracking-tight">
            This Route Could Not Be Located
          </h1>
          <p className="text-slate-600 mt-4 leading-relaxed">
            The position, corridor, or staffing resource you requested may have been filled or moved. Explore our live industrial job board, regional corridors, or workforce solutions below.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <Link
              href="/"
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#00558C] hover:bg-slate-50 transition-all group"
            >
              <span className="inline-flex items-center gap-2.5 font-semibold text-sm text-[#001C36]">
                <Home className="w-4 h-4 text-[#00558C]" aria-hidden="true" />
                OperateServices Home
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00558C]" aria-hidden="true" />
            </Link>

            <Link
              href="/jobs"
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#00558C] hover:bg-slate-50 transition-all group"
            >
              <span className="inline-flex items-center gap-2.5 font-semibold text-sm text-[#001C36]">
                <Briefcase className="w-4 h-4 text-[#00558C]" aria-hidden="true" />
                Search Open Jobs
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00558C]" aria-hidden="true" />
            </Link>

            <Link
              href="/careers"
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#00558C] hover:bg-slate-50 transition-all group"
            >
              <span className="inline-flex items-center gap-2.5 font-semibold text-sm text-[#001C36]">
                <Compass className="w-4 h-4 text-[#00558C]" aria-hidden="true" />
                Career Opportunities
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00558C]" aria-hidden="true" />
            </Link>

            <Link
              href="/locations"
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#00558C] hover:bg-slate-50 transition-all group"
            >
              <span className="inline-flex items-center gap-2.5 font-semibold text-sm text-[#001C36]">
                <MapPin className="w-4 h-4 text-[#00558C]" aria-hidden="true" />
                Local Offices &amp; Hubs
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00558C]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
