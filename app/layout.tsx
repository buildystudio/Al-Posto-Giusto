import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Instrument_Sans,
} from 'next/font/google';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#F5EFE6',
};

export const metadata: Metadata = {
  title:
    'Essence Restaurante — Comida portuguesa com alma | Parque das Nações, Lisboa',
  description:
    'Comida portuguesa com alma, sem cerimónias. Cozinha de conforto com toque contemporâneo, pratos para partilhar e esplanada na Alameda dos Oceanos, Lisboa.',
  openGraph: {
    title: 'Essence Restaurante — Parque das Nações, Lisboa',
    description:
      'Comida portuguesa com alma, sem cerimónias. Cozinha de conforto com toque contemporâneo, pratos para partilhar e esplanada na Alameda dos Oceanos.',
    type: 'website',
    locale: 'pt_PT',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Essence Restaurante — Parque das Nações, Lisboa',
    description:
      'Comida portuguesa com alma, sem cerimónias. Cozinha de conforto com toque contemporâneo na Alameda dos Oceanos, Lisboa.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt"
      className={`${cormorantGaramond.variable} ${instrumentSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F5EFE6] text-[#161311] font-sans antialiased selection:bg-[#9A4B2A]/20 selection:text-[#161311]"
      >
        {children}
      </body>
    </html>
  );
}
