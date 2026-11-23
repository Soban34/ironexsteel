import ScaffoldingFormwork from '@/views/capabilities/ScaffoldingFormwork';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Scaffolding & Formwork Systems',
  description:
    'Explore IRONEX scaffolding and formwork solutions, including Cuplock, H-Frame, Tube & Coupler, props, jacks and project-based supply, rental and site support.',
  alternates: { canonical: '/capabilities/scaffolding' },
};

export default function ScaffoldingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Capabilities', path: '/capabilities' },
          { label: 'Scaffolding & Formwork Systems' },
        ]}
      />
      <ScaffoldingFormwork />
    </>
  );
}
