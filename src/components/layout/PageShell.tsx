import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BreadcrumbBar, type BreadcrumbCrumb } from '@/components/seo/BreadcrumbBar';
import { EditorialAuthorBox, DEFAULT_EDITORIAL_REVIEWERS, type EditorialReviewer } from '@/components/seo/EditorialAuthorBox';
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { siteConfig } from '@/lib/config';

interface PageShellProps {
  crumbs: BreadcrumbCrumb[];
  badge?: string;
  title: string;
  subtitle?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  reviewer?: EditorialReviewer;
  extraSchema?: object | null;
  children: React.ReactNode;
}

export function PageShell({
  crumbs,
  badge,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  reviewer = DEFAULT_EDITORIAL_REVIEWERS.safety,
  extraSchema,
  children,
}: PageShellProps) {
  const schemaCrumbs = crumbs.map((c) => ({
    name: c.name,
    url: c.url.startsWith('http') ? c.url : `${siteConfig.url}${c.url}`,
  }));
  const breadcrumbSchema = buildBreadcrumbSchema(schemaCrumbs);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#081C31]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {extraSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(extraSchema) }}
        />
      )}

      <Header />
      <BreadcrumbBar crumbs={crumbs} />

      <section className="bg-[#001C36] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          {badge && (
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F09200] mb-3">
              {badge}
            </p>
          )}
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-4xl leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
          {(ctaPrimary || ctaSecondary) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {ctaPrimary && (
                <Link
                  href={ctaPrimary.href}
                  className="px-6 py-3 rounded-xl bg-[#F09200] hover:bg-[#d98300] text-[#001C36] text-sm font-bold transition-colors"
                >
                  {ctaPrimary.label}
                </Link>
              )}
              {ctaSecondary && (
                <Link
                  href={ctaSecondary.href}
                  className="px-6 py-3 rounded-xl border border-white/25 hover:bg-white/10 text-white text-sm font-bold transition-colors"
                >
                  {ctaSecondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      <main id="main-content" className="flex-1 py-12 sm:py-16">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
          {children}
          <EditorialAuthorBox reviewer={reviewer} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
