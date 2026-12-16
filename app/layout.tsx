import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { LanguageProvider } from '@/context/LanguageContext';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { RESTAURANT_INFO } from '@/lib/menu-data';
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  safeJsonLd,
} from '@/lib/schema';
import { WEBMCP_SCHEMA } from '@/lib/webmcp';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
  adjustFontFallback: true,
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
  adjustFontFallback: true,
});

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : RESTAURANT_INFO.siteUrl)
).replace(/\/$/, '');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#181210',
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Al Posto Giusto — Pizzeria, Pasta alla Forma & Lounge Bar · Marina Parque das Nações, Lisboa',
  description:
    'Autêntica cozinha italiana junto à Marina do Parque das Nações em Lisboa. Pasta alla Forma na roda de Grana Padano, pizzas artesanais, esplanada sobre o Tejo e cannoli sicilianos.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Al Posto Giusto — Pizzeria, Pasta alla Forma & Esplanada na Marina de Lisboa',
    description:
      'Pasta alla Forma na roda de queijo Grana Padano, pizzas crocantes, aperitivos italianos e esplanada vista marina no Passeio de Neptuno, Parque das Nações.',
    url: baseUrl,
    siteName: 'Al Posto Giusto',
    type: 'website',
    locale: 'pt_PT',
    alternateLocale: ['en_US', 'it_IT', 'fr_FR', 'es_ES', 'de_DE'],
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Al Posto Giusto red-and-white checkered outdoor terrace with fresh Italian pasta and sparkling sangria in Lisbon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Al Posto Giusto · Marina Parque das Nações, Lisboa',
    description:
      'Pasta alla Forma na roda de Grana Padano, pizzas artesanais, vinhos italianos e esplanada na marina do Tejo.',
    images: ['/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = generateWebSiteSchema();
  const organizationSchema = generateOrganizationSchema();

  return (
    <html
      lang="pt"
      className={`${playfairDisplay.variable} ${dmSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema) }}
        />
        <script
          id="webmcp-schema"
          type="application/webmcp+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(WEBMCP_SCHEMA) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-sand font-sans text-charcoal antialiased selection:bg-bordeaux selection:text-sand"
      >
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
