import type { MetadataRoute } from 'next';
import { canonicalUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Bingbot', 'OAI-SearchBot'],
        allow: '/',
        disallow: ['/dummy-home'],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dummy-home'],
      },
    ],
    sitemap: canonicalUrl('/sitemap.xml'),
  };
}
