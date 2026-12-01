import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import CredentialModalViewer from '@/components/credentials/CredentialModalViewer';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'CLRA Form-VI License & Form 35 Verification Checklist — Labour Dept Audit',
  description:
    'Mandatory CLRA Act 1970, Factories Act Form 35, BOCW, EPF Section 7A & ESIC verification checks for plant heads before awarding manpower contracts.',
  alternates: { canonical: `${siteConfig.url}/procurement/clra-license-verification-checklist` },
};

export default function ClraChecklistPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'CLRA Verification Checklist', url: '/procurement/clra-license-verification-checklist' },
      ]}
      badge="Contract Labour (R&A) Act 1970 & Factories Act 1948"
      title="CLRA Form-VI License & Workmen Vetting Verification Checklist"
      subtitle="Protect plant directors from Section 7A / 21(4) penalties by verifying active CLRA registration capacity, Form 35 medical fitness, trade test logs, and monthly TRRN/ECR proof."
      ctaPrimary={{ label: 'Book Principal Employer Audit', href: '/request-audit' }}
    >
      <CredentialModalViewer />
    </PageShell>
  );
}
