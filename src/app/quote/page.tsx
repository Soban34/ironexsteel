import type { Metadata } from 'next';
import Quote from '@/views/Quote';

export const metadata: Metadata = {
  title: 'Request a Quote',
  description:
    'Share your requirement with IRONEX — submit an enquiry for scrap procurement, scrap imports, scaffolding, steel supply, fabrication or civil works.',
};

export default function QuotePage() {
  return <Quote />;
}
