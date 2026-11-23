import type { Metadata } from 'next';
import ScaffoldingExports from '@/views/capabilities/ScaffoldingExports';

export const metadata: Metadata = {
  title: 'Scaffolding Exports',
  description:
    'IRONEX scaffolding and formwork exports — manufacturing, quality inspection and dispatch for international orders.',
};

export default function ScaffoldingExportsPage() {
  return <ScaffoldingExports />;
}
