import ScrapImports from '@/views/capabilities/ScrapImports';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'International Scrap Imports',
  description:
    'IRONEX overseas scrap sourcing and imports — offer evaluation, specification confirmation, inspection and shipment coordination.',
  alternates: { canonical: '/capabilities/scrap-imports' },
};

export default function ScrapImportsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Capabilities', path: '/capabilities' },
          { label: 'International Scrap Imports' },
        ]}
      />
      <ScrapImports />
    </>
  );
}
