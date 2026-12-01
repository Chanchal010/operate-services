import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import CredentialModalViewer from '@/components/credentials/CredentialModalViewer';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'PSARA License Verification Checklist — Controlling Authority Audit',
  description:
    'Mandatory PSARA Act 2005 compliance checks for industrial plants and corporate towers before signing security agency contracts in West Bengal and Pan-India.',
  alternates: { canonical: `${siteConfig.url}/procurement/psara-license-verification-checklist` },
};

export default function PsaraChecklistPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Procurement', url: '/procurement' },
        { name: 'PSARA Verification Checklist', url: '/procurement/psara-license-verification-checklist' },
      ]}
      badge="Private Security Agencies (Regulation) Act, 2005"
      title="PSARA License & Guard Vetting Verification Checklist"
      subtitle="Protect facility directors from statutory penalties by verifying active Controlling Authority registration, Police PCC certificates, and 160-hour guard training logs."
      ctaPrimary={{ label: 'Book Security Audit', href: '/request-audit' }}
    >
      <CredentialModalViewer />
    </PageShell>
  );
}
