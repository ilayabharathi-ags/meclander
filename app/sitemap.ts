import type { MetadataRoute } from 'next';
import { programs } from '@/lib/programs';
import { canonicalUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/home', '/about', '/programs', '/campus-life', '/study-abroad', '/contact-us',
    ...programs.map(program => `/programs/${program.slug}`),
  ];
  return paths.map(path => ({ url: canonicalUrl(path) }));
}
