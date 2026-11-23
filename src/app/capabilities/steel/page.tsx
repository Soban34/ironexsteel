import SteelSupply from '@/views/capabilities/SteelSupply';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Steel & Material Supply',
  description:
    'IRONEX steel and material supply — BOQ-driven sourcing of products, grades and sizes with specification review and delivery planning.',
  alternates: { canonical: '/capabilities/steel' },
};

export default function SteelPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Capabilities', path: '/capabilities' },
          { label: 'Steel & Material Supply' },
        ]}
      />
      <SteelSupply />
    </>
  );
}
