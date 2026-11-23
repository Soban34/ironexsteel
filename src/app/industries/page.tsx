import type { Metadata } from 'next';
import Industries from '@/views/Industries';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description:
    'Industries served by IRONEX across construction, infrastructure and industrial projects.',
};

export default function IndustriesPage() {
  return <Industries />;
}
