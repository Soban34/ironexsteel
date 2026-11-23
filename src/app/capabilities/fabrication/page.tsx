import FabricationCivil from '@/views/capabilities/FabricationCivil';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Structural Fabrication & Civil Works',
  description:
    'IRONEX structural fabrication and civil works — PEB structures, welding, finishing and on-site civil execution.',
  alternates: { canonical: '/capabilities/fabrication' },
};

export default function FabricationPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Capabilities', path: '/capabilities' },
          { label: 'Structural Fabrication & Civil Works' },
        ]}
      />
      <FabricationCivil />
    </>
  );
}
