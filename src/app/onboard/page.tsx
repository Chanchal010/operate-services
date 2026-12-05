import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import OnboardingPortal from '@/components/onboard/OnboardingPortal';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Worker, Technician & Partner Onboarding — Join Trade WhatsApp Groups',
  description:
    'Onboard with OperateServices across 8 ITI & industrial work categories at ₹0 registration fee. Verified workers immediately join their work-type WhatsApp dispatch group.',
  alternates: { canonical: `${siteConfig.url}/onboard` },
};

export default async function OnboardPage({
  searchParams,
}: {
  searchParams: Promise<{ work?: string }>;
}) {
  const { work } = await searchParams;

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Onboarding & Trade Groups', url: '/onboard' },
      ]}
      badge="₹0 Consultancy Fee · Verified Work-Type WhatsApp Dispatch"
      title="OperateServices Workforce & Trade Partner Onboarding"
      subtitle="Select your work category (Welders, Fitters, ITI Electricians, HVAC/Data Cooling, CNC/VMC, EV/PM-SETU, Plant Utilities, or Warehouse/IFM), submit your verified profile, and join your official work-type WhatsApp group immediately."
      ctaPrimary={{ label: 'Explore 40 ITI Trades', href: '/iti-technical-manpower' }}
      ctaSecondary={{ label: 'Call Command Desk', href: `tel:${siteConfig.phone.replace(/[^+\d]/g, '')}` }}
    >
      <OnboardingPortal initialWorkType={work} />
      <ComplianceTrustSection />
    </PageShell>
  );
}
