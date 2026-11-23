import type { Metadata } from 'next';
import About from '@/views/About';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'IRONEX Steel & Infra LLP — an integrated industrial company with 21+ years of operating experience across scrap procurement, scaffolding systems, steel supply, structural fabrication and civil works.',
};

export default function AboutPage() {
  return <About />;
}
