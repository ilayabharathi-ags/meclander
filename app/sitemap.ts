import type { MetadataRoute } from 'next';
import { programs } from '@/lib/programs';
import { canonicalUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPages: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/home', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/programs', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/campus-life', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact-us', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/study-abroad', changeFrequency: 'monthly', priority: 0.7 },
  ];

  const programPages: MetadataRoute.Sitemap = programs.map((program) => ({
    url: canonicalUrl(`/programs/${program.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [
    ...staticPages.map(({ path, changeFrequency, priority }) => ({
      url: canonicalUrl(path),
      lastModified,
      changeFrequency,
      priority,
    })),
    ...programPages,
  ];
}
