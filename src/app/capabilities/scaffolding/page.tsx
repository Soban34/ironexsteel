import type { Metadata } from 'next';
import ScaffoldingFormwork from '@/views/capabilities/ScaffoldingFormwork';

export const metadata: Metadata = {
  title: 'Scaffolding & Formwork Systems',
  description:
    'Explore IRONEX scaffolding and formwork solutions, including Cuplock, H-Frame, Tube & Coupler, props, jacks and project-based supply, rental and site support.',
};

export default function ScaffoldingPage() {
  return <ScaffoldingFormwork />;
}
