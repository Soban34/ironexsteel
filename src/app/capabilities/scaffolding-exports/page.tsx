import ScaffoldingExports from '@/views/capabilities/ScaffoldingExports';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Scaffolding Exports',
  description:
    'IRONEX scaffolding and formwork exports — manufacturing, quality inspection and dispatch for international orders.',
  alternates: { canonical: '/capabilities/scaffolding-exports' },
};

export default function ScaffoldingExportsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Capabilities', path: '/capabilities' },
          { label: 'Scaffolding Exports' },
        ]}
      />
      <ScaffoldingExports />
    </>
  );
}
