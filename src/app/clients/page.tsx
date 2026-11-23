import type { Metadata } from 'next';
import Clients from '@/views/Clients';

export const metadata: Metadata = {
  title: 'Clients & Partners',
  description: 'Clients and partners of IRONEX Steel & Infra LLP.',
};

export default function ClientsPage() {
  return <Clients />;
}
