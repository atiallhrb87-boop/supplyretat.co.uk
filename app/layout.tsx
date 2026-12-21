import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppShell from '@/components/layout/AppShell';

const BASE_URL = process.env.APP_URL || 'https://ais-dev-36vfb3qfgydkoxnifycere-211561868014.europe-west2.run.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'ApexPeptides UK - Retatrutide & Research Peptides Platform',
    template: '%s | ApexPeptides UK',
  },
  description: 'High-purity UK research peptides platform featuring Retatrutide vials and multi-dose pens, HPLC/MS certified batch reports, interactive reconstitution calculator, and enterprise SEO architecture.',
  applicationName: 'ApexPeptides UK',
  keywords: [
    'buy retatrutide uk',
    'retatrutide 40mg pen',
    'alluvi retatrutide 40mg pen where to buy',
    'retatrutide pen price',
    'buy retatrutide peptides uk',
    'retatrutide uk supplier',
    'certified 99%+ purity uk & eu',
    'multi-dose pen system',
    'interactive peptide reconstitution calculator',
  ],
  authors: [{ name: 'Apex Scientific Peptides UK Ltd' }],
  creator: 'Apex Scientific Peptides UK Ltd',
  publisher: 'Apex Scientific Peptides UK Ltd',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: 'ApexPeptides UK - Retatrutide & Research Peptides Platform',
    description: 'High-purity UK research peptides platform featuring Retatrutide vials and multi-dose pens, HPLC/MS certified batch reports, interactive reconstitution calculator, and enterprise SEO architecture.',
    url: BASE_URL,
    siteName: 'ApexPeptides UK',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/hero_retatrutide_laboratory_1797450232237.jpg`,
        width: 1200,
        height: 630,
        alt: 'ApexPeptides UK - High Purity Retatrutide & Research Peptides',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ApexPeptides UK - Retatrutide & Research Peptides Platform',
    description: 'High-purity UK research peptides platform featuring Retatrutide vials and multi-dose pens, HPLC/MS certified batch reports, interactive reconstitution calculator, and enterprise SEO architecture.',
    images: [`${BASE_URL}/images/hero_retatrutide_laboratory_1797450232237.jpg`],
    creator: '@ApexPeptidesUK',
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

export const viewport: Viewport = {
  themeColor: '#0c0f17',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="htwVqNXH9UEnzzG1t2HLR7hThfsfu_M4080BXYIXd5Y"
        />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950" suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
