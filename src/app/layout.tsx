import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://afrigig.com'),
  title: {
    default: 'MicroGig - Earn Money Online in Africa | Micro-Tasks & Surveys',
    template: '%s | MicroGig',
  },
  description: 'The #1 micro-task platform for Africa. Earn money by completing surveys, installing apps, watching videos, and doing micro-tasks. Get paid via Mobile Money (MTN, Airtel, M-Pesa), Bank Transfer, or Crypto. Join 100,000+ earners across Nigeria, Kenya, Ghana, Rwanda, Uganda & South Africa.',
  keywords: [
    'earn money online Africa',
    'micro tasks Africa',
    'paid surveys Africa',
    'make money online',
    'work from home Africa',
    'MTN mobile money',
    'Airtel money jobs',
    'M-Pesa earn',
    'online jobs Nigeria',
    'online jobs Kenya',
    'gig economy Africa',
    'freelance Africa',
    'survey apps Africa',
    'app install rewards',
  ],
  authors: [{ name: 'AfriGig Team' }],
  creator: 'AfriGig',
  publisher: 'AfriGig',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['en_GB', 'fr_FR'],
    url: 'https://afrigig.com',
    siteName: 'AfriGig',
    title: 'AfriGig - Earn Money Online in Africa | Micro-Tasks & Surveys',
    description: 'The #1 micro-task platform for Africa. Earn money by completing surveys, installing apps, watching videos, and doing micro-tasks.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AfriGig - Earn Money Online in Africa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MicroGig - Earn Money Online in Africa',
    description: 'The #1 micro-task platform for Africa. Earn money by completing surveys, installing apps, watching videos, and doing micro-tasks.',
    images: ['/og-image.png'],
    creator: '@microgig',
    site: '@microgig',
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
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'AfriGig',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#10B981' },
    { media: '(prefers-color-scheme: dark)', color: '#059669' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD Structured Data for Organization
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MicroGig',
  url: 'https://microgig.com',
  logo: 'https://microgig.com/logo.png',
  description: 'The leading micro-task platform for Africa. Earn money by completing surveys, installing apps, and finishing micro-tasks.',
  foundingDate: '2024',
  areaServed: {
    '@type': 'Place',
    name: ['Nigeria', 'Kenya', 'Ghana', 'South Africa', 'Rwanda', 'Uganda', 'Tanzania'],
  },
  serviceType: ['Micro-task marketplace', 'Survey platform', 'Freelance platform'],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'support@afrigig.com',
    contactType: 'customer service',
    availableLanguage: ['English', 'French', 'Swahili'],
  },
  sameAs: [
    'https://twitter.com/afrigig',
    'https://facebook.com/afrigig',
    'https://instagram.com/afrigig',
    'https://linkedin.com/company/afrigig',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
