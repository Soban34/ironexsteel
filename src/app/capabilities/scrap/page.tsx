import ScrapProcurement from '@/views/capabilities/ScrapProcurement';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Industrial Scrap Procurement',
  description:
    'IRONEX scrap procurement division — industrial scrap sourcing, processing and supply with specification, quality and logistics control.',
  alternates: { canonical: '/capabilities/scrap' },
};

export default function ScrapPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Capabilities', path: '/capabilities' },
          { label: 'Industrial Scrap Procurement' },
        ]}
      />
      <ScrapProcurement />
    </>
  );
}
