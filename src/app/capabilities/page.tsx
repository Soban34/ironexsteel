import Capabilities from '@/views/Capabilities';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Capabilities',
  description:
    'Explore IRONEX divisions — scrap procurement, international scrap imports, scaffolding & formwork systems, scaffolding exports, steel & material supply, and structural fabrication & civil works.',
  alternates: { canonical: '/capabilities' },
};

export default function CapabilitiesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Capabilities' }]} />
      <Capabilities />
    </>
  );
}
