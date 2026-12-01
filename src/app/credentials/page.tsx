import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import CredentialModalViewer from '@/components/credentials/CredentialModalViewer';
import EvidenceTrustEngine from '@/components/common/EvidenceTrustEngine';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Statutory Credentials Vault — CLRA Form-VI, ISO 9001 & EPF/ESIC Records',
  description:
    'Inspect verified OperateServices enterprise governance documents: CLRA Form-VI & ISO 45001 compliant compliance, ISO 9001:2015 & 45001 systems, EPF TRRN proofs, and GeM eligibility credentials.',
  alternates: { canonical: `${siteConfig.url}/credentials` },
};

export default function CredentialsPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Credentials Vault', url: '/credentials' },
      ]}
      badge="Enterprise Audit Dossier"
      title="Statutory Credentials & Compliance Vault"
      subtitle="Inspection-ready regulatory clearances governing CLRA Form-VI & ISO 45001 compliant, Integrated Facility Management, and third-party industrial contract staffing."
      ctaPrimary={{ label: 'Book Principal Employer Audit', href: '/request-audit' }}
    >
      <CredentialModalViewer />
      <EvidenceTrustEngine showTitle={true} />
    </PageShell>
  );
}
