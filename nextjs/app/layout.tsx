import type { Metadata } from 'next';
import { Syne, Archivo } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { ToastProvider } from '@/components/ui/Toast';

const display = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const body = Archivo({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://chainlinesupply.com'),
  title: 'Chainline Supply — Ride Further. Carry Less Worry.',
  description: 'Premium cycling accessories — phone mounts, locks, bags, pumps, care products, and precision components for road, gravel, and commuter bikes.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Chainline Supply — Ride Further. Carry Less Worry.',
    description: 'Premium cycling accessories for every kind of rider.',
    type: 'website',
    url: 'https://chainlinesupply.com',
    images: ['/og.png'],
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Chainline Supply',
  url: 'https://chainlinesupply.com',
  logo: 'https://chainlinesupply.com/icon.svg',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-800-242-4565',
    contactType: 'customer service',
    email: 'support@chainlinesupply.com',
    areaServed: 'US',
    availableLanguage: 'English',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '500 Madison Ave, Suite 20',
    addressLocality: 'New York',
    addressRegion: 'NY',
    postalCode: '10022',
    addressCountry: 'US',
  },
};

const storeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'Chainline Supply',
  url: 'https://chainlinesupply.com',
  image: 'https://chainlinesupply.com/og.png',
  description: 'Premium cycling accessories — phone mounts, locks, bags, pumps, care products, and precision components for road, gravel, and commuter bikes.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '500 Madison Ave, Suite 20',
    addressLocality: 'New York',
    addressRegion: 'NY',
    postalCode: '10022',
    addressCountry: 'US',
  },
  priceRange: '$4-$170',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-[var(--bg)] text-[var(--text)] font-body antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
        <ToastProvider>
          <Header />
          <main id="main-content" className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  );
}
