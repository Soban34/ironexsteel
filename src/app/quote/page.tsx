import type { Metadata } from 'next';
import Quote from '@/views/Quote';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  alternates: { canonical: '/quote' },
  title: 'Request a Quote',
  description:
    'Share your requirement with IRONEX — submit an enquiry for scrap procurement, scrap imports, scaffolding, steel supply, fabrication or civil works.',
};

export default function QuotePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Request a Quote' }]} />
      <Quote />
    </>
  );
}
