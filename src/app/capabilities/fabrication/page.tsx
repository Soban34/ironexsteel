import type { Metadata } from 'next';
import FabricationCivil from '@/views/capabilities/FabricationCivil';

export const metadata: Metadata = {
  title: 'Structural Fabrication & Civil Works',
  description:
    'IRONEX structural fabrication and civil works — PEB structures, welding, finishing and on-site civil execution.',
};

export default function FabricationPage() {
  return <FabricationCivil />;
}
