import './globals.css';
import Script from 'next/script';
import { CONTACT, COMPANY } from './site-config';

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Ravion Studio',
  legalName: COMPANY.legalName,
  foundingDate: String(COMPANY.founded),
  founder: { '@type': 'Person', name: COMPANY.founder },
  url: 'https://www.ravionstudio.com',
  logo: 'https://www.ravionstudio.com/logo-512.png',
  image: 'https://www.ravionstudio.com/og.png',
  description:
    'US-registered software company with its delivery team in Sri Lanka, building management systems, POS, mobile apps, websites, online stores and AI agents for businesses.',
  telephone: '+' + CONTACT.call,
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address[0],
    addressLocality: 'Sheridan',
    addressRegion: 'WY',
    postalCode: '82801',
    addressCountry: 'US',
  },
  areaServed: ['LK', 'Worldwide'],
  knowsLanguage: ['en', 'si'],
};

export const metadata = {
  metadataBase: new URL('https://www.ravionstudio.com'),
  title: 'Ravion Studio | Software, Apps, Websites & AI Agents',
  description:
    'Ravion Studio LLC is a US-registered software company with its delivery team in Sri Lanka, building management systems, POS, mobile apps, websites, online stores and AI agents for businesses in Sri Lanka and abroad.',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Ravion Studio | Software, Apps, Websites & AI Agents',
    description: 'Management systems, POS, mobile apps, websites and AI agents for businesses.',
    images: ['/og.png'],
    type: 'website',
  },
};

export const viewport = { themeColor: '#0b0f2a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Geist:wght@400;500;600&family=Noto+Sans+Sinhala:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      </head>
      <body>
        {children}
        {/* Ravion SEO Engine analytics — cookie-free views, visitors & clicks (see SEO Engine → Analytics) */}
        <Script src="https://seo-engine.ravionstudio1.workers.dev/a/s.js" data-site="ravion-studio" strategy="afterInteractive" />
      </body>
    </html>
  );
}
