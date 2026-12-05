import type { Metadata } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { TopNavigationProgress } from '@/components/layout/TopNavigationProgress';
import FloatingActionHub from '@/components/floating/FloatingActionHub';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const siteBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://operateservices.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: {
    default: 'OperateServices | Certified Industrial & Manufacturing Manpower Supply (West Bengal & Pan-India)',
    template: '%s | OperateServices',
  },
  description:
    'Certified MIG/TIG/6G Welders, Millwright & Pipe Fitters, Fabricators, SWL Riggers, Khalasi Crews, Soft IFM & CLRA-compliant bulk factory/warehouse manpower across West Bengal and 852+ Indian industrial hubs.',
  keywords: [
    'OperateServices',
    'industrial manpower supply West Bengal',
    'MIG TIG 6G welder contractor Kolkata Durgapur Haldia',
    'millwright fitter fabricator supplier India',
    'khalasi rigger shutdown crew contractor',
    'warehouse loading unloading hamali labour Dankuni',
    'Integrated Facility Management IFM Kolkata',
    'CLRA EPF ESIC statutory contractor',
    'WB Zone A Zone B minimum wage calculator',
    'HT LT electrician HVAC technician staffing',
  ],
  authors: [{ name: 'OperateServices Industrial Workforce & Manpower Supply' }],
  creator: 'OperateServices',
  publisher: 'OperateServices',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/favicon-32x32.png?v=2', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png?v=2', type: 'image/png', sizes: '16x16' },
      { url: '/images/icon-192.png?v=2', type: 'image/png', sizes: '192x192' },
      { url: '/images/icon-512.png?v=2', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png?v=2', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=2',
  },
  manifest: '/manifest.webmanifest',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteBaseUrl,
    siteName: 'OperateServices',
    title: 'OperateServices | Certified Industrial & Manufacturing Manpower Supply',
    description:
      'Coupon-tested MIG/TIG/6G Welders, Millwright Fitters, Fabricators, Khalasis, Shutdown Teams, Soft IFM & bulk CLRA warehouse/factory staffing across West Bengal & 852+ Indian cities.',
    images: [
      {
        url: '/images/hero_aerotek_workers_1794754110578.webp',
        width: 1376,
        height: 768,
        alt: 'OperateServices Certified Industrial & Manufacturing Manpower Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OperateServices | Certified Industrial & Manufacturing Manpower Supply',
    description:
      'MIG/TIG/6G Welders, Millwright Fitters, Fabricators, Khalasis, IFM & bulk B2B industrial staffing across West Bengal & Pan-India.',
    images: ['/images/hero_aerotek_workers_1794754110578.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'EmploymentAgency', 'LocalBusiness'],
        '@id': `${siteBaseUrl}/#organization`,
        name: 'OperateServices',
        url: siteBaseUrl,
        logo: `${siteBaseUrl}/images/operateservices_logo.webp`,
        description:
          'Pan-India B2B Industrial & Manufacturing Manpower Supply: MIG/TIG/6G Welders, Millwright Fitters, Fabricators, Riggers, Khalasi Crews, Soft IFM & CLRA staffing across West Bengal & 852+ Indian cities.',
        telephone: '+91-70444-19449',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '357, Mohan Pur',
          addressLocality: 'Barrackpore',
          addressRegion: 'West Bengal',
          postalCode: '700121',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteBaseUrl}/#website`,
        url: siteBaseUrl,
        name: 'OperateServices',
        publisher: {
          '@id': `${siteBaseUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${barlowCondensed.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-white text-[#081C31] antialiased selection:bg-[#F09200]/20 selection:text-[#001C36]">
        <TopNavigationProgress />
        {children}
        <FloatingActionHub />
      </body>
    </html>
  );
}
