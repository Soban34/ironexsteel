import type { MetadataRoute } from 'next';

const BASE_URL = 'https://ironex-steel.vercel.app';

const routes: Array<{ path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' }> = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/capabilities', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/capabilities/scrap', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/capabilities/scrap-imports', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/capabilities/scaffolding', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/capabilities/scaffolding-exports', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/capabilities/steel', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/capabilities/fabrication', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/industries', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/clients', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/quote', priority: 0.9, changeFrequency: 'weekly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
