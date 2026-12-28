import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import Providers from './providers';
import '../index.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ironexsteel.com'),
  title: {
    default: 'IRONEX Steel & Infra LLP | Industrial Procurement & Infrastructure',
    template: '%s | IRONEX Steel & Infra LLP',
  },
  description:
    'Integrated industrial company operating across scrap procurement, scaffolding systems, steel and material supply, structural fabrication and civil works. 21+ years of operating experience.',
  alternates: { canonical: '/' },
  icons: { icon: '/ironex-logo.png' },
  openGraph: {
    type: 'website',
    siteName: 'IRONEX Steel & Infra LLP',
    title: 'IRONEX Steel & Infra LLP | Industrial Procurement & Infrastructure',
    description:
      'Integrated industrial company operating across scrap procurement, scaffolding systems, steel and material supply, structural fabrication and civil works.',
    url: 'https://ironex-steel.vercel.app/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IRONEX Steel & Infra LLP | Industrial Procurement & Infrastructure',
    description:
      'Integrated industrial company operating across scrap procurement, scaffolding systems, steel and material supply, structural fabrication and civil works.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Cinzel:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&family=Jost:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F3F0E9] text-[#101820] font-body antialiased">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
