import Link from 'next/link';

const BASE_URL = 'https://ironex-steel.vercel.app';

export interface Crumb {
  label: string;
  path?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.label,
        ...(item.path ? { item: `${BASE_URL}${item.path}` } : {}),
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="bg-[#F3F0E9] border-b border-[#101820]/10">
      <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-body uppercase tracking-[0.14em] text-[#101820]/55">
        <li>
          <Link href="/" className="hover:text-[#C66B45] transition-colors duration-300">
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-[#101820]/30">
                /
              </span>
              {item.path && !isLast ? (
                <Link
                  href={item.path}
                  className="hover:text-[#C66B45] transition-colors duration-300"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className="text-[#101820]/80">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
    </nav>
  );
}
