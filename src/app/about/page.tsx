import About from '@/views/About';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'About Us',
  description:
    'IRONEX Steel & Infra LLP — an integrated industrial company with 21+ years of operating experience across scrap procurement, scaffolding systems, steel supply, structural fabrication and civil works.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About Us' }]} />
      <About />
    </>
  );
}
