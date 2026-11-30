import Link from 'next/link';

export interface BreadcrumbCrumb {
  name: string;
  url: string;
}

export function BreadcrumbBar({ crumbs }: { crumbs: BreadcrumbCrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200">
      <ol className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-3 text-xs text-slate-600 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <li key={crumb.url} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-slate-400">
                  /
                </span>
              )}
              {isLast ? (
                <span className="font-semibold text-[#001C36]" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.url} className="hover:text-[#00558C] transition-colors">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
