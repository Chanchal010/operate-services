import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import ContactForm from '@/components/contact/ContactForm';
import { siteConfig } from '@/lib/config';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact OperateServices — Kolkata HQ & Pan-India Command Desk',
  description:
    'Contact OperateServices Salt Lake Sector V Kolkata HQ for Certified MIG/TIG Welders & Fitters, Integrated Facility Management (IFM), and bulk B2B staffing proposals across West Bengal & India.',
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Contact Us', url: '/contact' },
      ]}
      badge="24x7 Command & Enterprise Desk"
      title="Contact OperateServices Kolkata HQ & Regional Hubs"
      subtitle="Connect with our B2B fabrication manpower, IFM, and statutory manpower teams for urgent crew relief, bulk loading crews, or annual RFP quotes."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <h2 className="text-xl font-extrabold text-[#001C36]">Eastern Command Headquarters</h2>
            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F09200] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#001C36]">Registered Office</p>
                  <p>
                    {siteConfig.address.streetAddress}, {siteConfig.address.addressLocality},{' '}
                    {siteConfig.address.addressRegion} — {siteConfig.address.postalCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#00558C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#001C36]">24x7 Operations Desk</p>
                  {siteConfig.phones.map((p) => (
                    <p key={p}>
                      <a href={`tel:${p.replace(/[^+\d]/g, '')}`} className="hover:underline font-medium">
                        {p}
                      </a>
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#00558C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#001C36]">Enterprise Proposals &amp; RFPs</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-[#00558C] font-semibold hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#001C36]">Operating Hours</p>
                  <p>Mon–Sat 9:00 AM – 6:30 PM IST (QRT Dispatch Active 24x7)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </PageShell>
  );
}
