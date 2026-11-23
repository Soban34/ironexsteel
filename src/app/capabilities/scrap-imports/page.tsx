import type { Metadata } from 'next';
import ScrapImports from '@/views/capabilities/ScrapImports';

export const metadata: Metadata = {
  title: 'International Scrap Imports',
  description:
    'IRONEX overseas scrap sourcing and imports — offer evaluation, specification confirmation, inspection and shipment coordination.',
};

export default function ScrapImportsPage() {
  return <ScrapImports />;
}
