import type { Metadata } from 'next';
import Clients from '@/views/Clients';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  alternates: { canonical: '/clients' },
  title: 'Clients & Partners',
  description: 'Clients and partners of IRONEX Steel & Infra LLP.',
};

export default function ClientsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Clients & Partners' }]} />
      <Clients />
    </>
  );
}
