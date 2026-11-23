import type { Metadata } from 'next';
import Capabilities from '@/views/Capabilities';

export const metadata: Metadata = {
  title: 'Capabilities',
  description:
    'Explore IRONEX divisions — scrap procurement, international scrap imports, scaffolding & formwork systems, scaffolding exports, steel & material supply, and structural fabrication & civil works.',
};

export default function CapabilitiesPage() {
  return <Capabilities />;
}
