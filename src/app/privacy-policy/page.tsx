import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy — OperateServices',
  description: 'Privacy, Aadhaar KYC data protection, and enterprise B2B inquiry handling policy for OperateServices.',
  alternates: { canonical: `${siteConfig.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Privacy Policy', url: '/privacy-policy' },
      ]}
      badge="Data Governance & IT Act Compliance"
      title="Privacy & Data Protection Policy"
      subtitle="Effective 2026 · Applicable to OperateServices Enterprise Portals and Statutory Workforce Systems."
    >
      <div className="bg-white rounded-2xl border border-slate-200 p-8 prose max-w-none text-slate-700 space-y-5">
        <p>
          OperateServices collects corporate inquiry details and statutory workforce onboarding records solely for the purpose of delivering Certified MIG/TIG Welders & Fittersing, Integrated Facility Management (IFM), and CLRA-compliant manpower deployments across India.
        </p>
        <h2 className="text-xl font-bold text-[#001C36]">1. Statutory KYC &amp; Compliance Records</h2>
        <p>
          Personnel identification records (Aadhaar KYC, UAN EPF details, ESIC Pehchan records, and Police Character Certificates) are processed strictly in accordance with statutory Indian labour mandates and are accessible only to authorized client audit officers under signed Principal Employer agreements.
        </p>
        <h2 className="text-xl font-bold text-[#001C36]">2. Enterprise Inquiry Confidentiality</h2>
        <p>
          Plant audit requests, shift headcount projections, and custom rate card simulations submitted via operateservices.com are kept strictly confidential and never shared with third-party brokers. For privacy requests, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </div>
    </PageShell>
  );
}
