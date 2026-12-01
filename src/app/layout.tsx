import type { Metadata } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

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
    default: 'OperateServices | PSARA Security, IFM & Bulk B2B Workforce (West Bengal & Pan-India)',
    template: '%s | OperateServices',
  },
  description:
    'PSARA industrial security guards, Integrated Facility Management (IFM), and CLRA-compliant bulk warehouse/factory staffing across West Bengal (Kolkata, Dankuni, Uluberia, Haldia, Durgapur) and 852+ Indian cities.',
  keywords: [
    'OperateServices',
    'PSARA security guard agency West Bengal',
    'security guard company Kolkata',
    'Integrated Facility Management IFM Kolkata',
    'warehouse loading unloading hamali labour Dankuni',
    'bulk factory manpower staffing India',
    'CLRA EPF ESIC statutory contractor',
    'GeM security manpower vendor West Bengal',
    'WB Zone A Zone B minimum wage calculator',
    'HT LT electrician HVAC technician staffing',
  ],
  authors: [{ name: 'OperateServices Enterprise Workforce & Security' }],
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
    title: 'OperateServices | PSARA Security, IFM & Bulk B2B Workforce',
    description:
      'Enterprise PSARA security guards, Integrated Facility Management (IFM), and bulk CLRA warehouse/factory staffing across West Bengal & 852+ Indian cities.',
    images: [
      {
        url: '/images/hero_workforce_team_1794749051365.webp',
        width: 1376,
        height: 768,
        alt: 'OperateServices PSARA Security, IFM & B2B Workforce',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OperateServices | PSARA Security, IFM & Bulk B2B Workforce',
    description:
      'PSARA security guards, Integrated Facility Management, and bulk B2B staffing across West Bengal & Pan-India.',
    images: ['/images/hero_workforce_team_1794749051365.webp'],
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
          'Enterprise PSARA industrial security, Integrated Facility Management (IFM), and bulk CLRA warehouse/factory staffing across West Bengal & 852+ Indian cities.',
        telephone: '+91-33-4000-8900',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Plot 14, Block EN, Sector V, Salt Lake Electronics Complex',
          addressLocality: 'Kolkata',
          addressRegion: 'WB',
          postalCode: '700091',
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
        {children}
      </body>
    </html>
  );
}
