import type { Metadata } from 'next';
import ScrapProcurement from '@/views/capabilities/ScrapProcurement';

export const metadata: Metadata = {
  title: 'Industrial Scrap Procurement',
  description:
    'IRONEX scrap procurement division — industrial scrap sourcing, processing and supply with specification, quality and logistics control.',
};

export default function ScrapPage() {
  return <ScrapProcurement />;
}
