import type { Metadata } from 'next';
import Industries from '@/views/Industries';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  alternates: { canonical: '/industries' },
  title: 'Industries We Serve',
  description:
    'Industries served by IRONEX across construction, infrastructure and industrial projects.',
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Industries We Serve' }]} />
      <Industries />
    </>
  );
}
