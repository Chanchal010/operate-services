export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top placeholder header bar */}
      <div className="h-20 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
        <div className="h-8 w-44 rounded-lg bg-slate-200 animate-pulse" />
        <div className="hidden md:flex gap-4">
          <div className="h-4 w-24 rounded bg-slate-200 animate-pulse" />
          <div className="h-4 w-24 rounded bg-slate-200 animate-pulse" />
          <div className="h-4 w-24 rounded bg-slate-200 animate-pulse" />
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="bg-[#001C36] py-16 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1600px] mx-auto space-y-4">
          <div className="h-5 w-48 rounded-full bg-white/15 animate-pulse" />
          <div className="h-10 w-3/4 max-w-2xl rounded-xl bg-white/20 animate-pulse" />
          <div className="h-5 w-2/3 max-w-xl rounded-lg bg-white/10 animate-pulse" />
        </div>
      </div>

      {/* Content skeleton grid */}
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="h-4 w-28 rounded bg-slate-200 animate-pulse" />
            <div className="h-7 w-40 rounded bg-slate-200 animate-pulse" />
            <div className="h-4 w-full rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-slate-100 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
