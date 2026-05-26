import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://eapcet-rank-predictor.example.com'),
  title: {
    template: '%s | EAPCET Hub 2026',
    default: 'AP EAPCET 2026 Rank Predictor & College Guide | EAPCET Hub',
  },
  description: 'Free AP EAPCET 2026 rank predictor using the official 75:25 method. Get your expected rank, cutoff analysis, counselling roadmap and top college lists.',
  keywords: ['AP EAPCET 2026', 'EAPCET rank predictor', 'AP EAMCET rank calculator', 'EAPCET marks vs rank', 'AP EAPCET cutoff 2026'],
  authors: [{ name: 'EAPCET Hub' }],
  creator: 'EAPCET Hub',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'EAPCET Hub',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'AP EAPCET 2026 Rank Predictor' }],
  },
  twitter: { card: 'summary_large_image', creator: '@eapcethub' },
  verification: { google: '6y3tKDOBduxhMR0deKupvlabhGS4q4wI3MuNS45m0hY' },
};

const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AP EAPCET 2026 Rank Predictor',
  url: 'https://eapcet-rank-predictor.example.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  description: 'Free tool to predict AP EAPCET 2026 rank using the official 75:25 combined score methodology.',
  featureList: ['EAPCET weightage calculator', 'IPE weightage calculator', 'Rank prediction engine', 'Dark mode support'],
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EAPCET Hub',
  url: 'https://eapcet-rank-predictor.example.com',
  description: 'Educational analytics platform for AP EAPCET aspirants.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 antialiased">
        <div className="relative flex flex-col min-h-screen">
          {/* Background glow blobs */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
            <div className="absolute -top-40 -left-40 w-[70vw] h-[70vw] rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-3xl animate-[float_14s_infinite_alternate_ease-in-out]" />
            <div className="absolute -bottom-40 -right-40 w-[80vw] h-[80vw] rounded-full bg-violet-500/10 dark:bg-violet-500/5 blur-3xl animate-[float_18s_infinite_alternate-reverse_ease-in-out]" />
            <div className="bg-grid-pattern absolute inset-0" />
          </div>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
