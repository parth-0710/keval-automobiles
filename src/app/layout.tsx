import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import '@/styles/globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { CookieConsentBanner } from '@/components/CookieConsentBanner';
import { JsonLd } from '@/components/JsonLd';
import { businessInfo } from '@/data/business';
import { getOrganizationSchema, getWebSiteSchema, SITE_URL } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const googleVerification = (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '').trim();

export const viewport: Viewport = {
  themeColor: '#0F172A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${businessInfo.name} | ${businessInfo.tagline} in Rajkot`,
    template: `%s | ${businessInfo.name}`,
  },
  description:
    'Keval Automobiles is an automobile spare parts wholesaler and car spare parts supplier at Shop-118, First Floor, Atul Commercial Complex, Gondal Road (Opp. Bombay Hotel), Rajkot.',
  keywords: [
    'Keval Automobiles',
    'automobile spare parts wholesaler',
    'car spare parts supplier Rajkot',
    'wholesale automobile parts Gujarat',
    'car spare parts dealer Gondal Road',
    'Atul Commercial Complex Rajkot',
    'automobile spare parts shop near me',
  ],
  authors: [{ name: businessInfo.name }],
  creator: businessInfo.name,
  publisher: businessInfo.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: businessInfo.name,
    title: `${businessInfo.name} | ${businessInfo.tagline} in Rajkot`,
    description:
      'Wholesale supplier for all car spare parts on Gondal Road, Rajkot. Call or WhatsApp Keval Automobiles for availability and wholesale pricing.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${businessInfo.name} | Car Spare Parts Wholesaler, Rajkot`,
    description:
      'Shop-118, First Floor, Atul Commercial Complex, Gondal Road, Opp. Bombay Hotel, Rajkot - 360 002.',
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('keval_theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas dark:bg-[#080E1D] text-navy-900 dark:text-slate-100 overflow-x-clip transition-colors duration-200">
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <CookieConsentBanner />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
