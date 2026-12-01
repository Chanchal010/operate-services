import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { getAllInsights, getInsightBySlug } from '@/lib/insights';
import { siteConfig } from '@/lib/config';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return getAllInsights().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords.join(', '),
    alternates: { canonical: `${siteConfig.url}/insights/${article.slug}` },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Insights', url: '/insights' },
        { name: article.category, url: `/insights/${article.slug}` },
      ]}
      badge={`${article.category} · ${article.date} · ${article.readTime}`}
      title={article.title}
      subtitle={`By ${article.author.name} (${article.author.role})`}
      ctaPrimary={{ label: 'Request Compliance Audit', href: '/request-audit' }}
    >
      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 max-w-4xl">
        <p className="text-base sm:text-lg font-medium text-[#001C36] leading-relaxed border-l-4 border-[#F09200] pl-4">
          {article.content.lead}
        </p>

        {article.content.sections.map((sec) => (
          <section key={sec.heading} className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#001C36]">{sec.heading}</h2>
            {sec.body.map((para, i) => (
              <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}
            {sec.keyTakeaways && (
              <ul className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-2 text-sm text-[#081C31]">
                {sec.keyTakeaways.map((kt) => (
                  <li key={kt} className="font-medium">• {kt}</li>
                ))}
              </ul>
            )}
            {sec.callout && (
              <div className="bg-[#001C36] text-white rounded-xl p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#F09200]">
                  {sec.callout.title}
                </div>
                <p className="text-sm text-slate-200 mt-1.5">{sec.callout.text}</p>
              </div>
            )}
          </section>
        ))}
      </article>

      <div>
        <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-[#00558C] hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to All Regulatory Insights
        </Link>
      </div>
    </PageShell>
  );
}
