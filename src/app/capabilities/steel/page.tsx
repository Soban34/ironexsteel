import type { Metadata } from 'next';
import SteelSupply from '@/views/capabilities/SteelSupply';

export const metadata: Metadata = {
  title: 'Steel & Material Supply',
  description:
    'IRONEX steel and material supply — BOQ-driven sourcing of products, grades and sizes with specification review and delivery planning.',
};

export default function SteelPage() {
  return <SteelSupply />;
}
