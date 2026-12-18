import type { Metadata } from 'next';
import { sitePath } from './site-path';
import type { Program } from './programs';

export const siteOrigin = 'https://www.madrascollege.ac.in';
export const collegeName = 'Madras Engineering College';

export function canonicalUrl(path: string) {
  const publicPath = sitePath(path).replace(/\/$/, '');
  return new URL(publicPath || '/', siteOrigin).toString();
}

type PageSeo = { path: string; title: string; description: string };

export function pageMetadata({ path, title, description }: PageSeo): Metadata {
  const url = canonicalUrl(path);
  const image = canonicalUrl('/og.png');
  return {
    metadataBase: new URL(siteOrigin),
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: collegeName,
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: collegeName }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export const homeMetadata = pageMetadata({
  path: '/home',
  title: 'Madras Engineering College, Chennai | Engineering & AI',
  description: 'Explore B.E. and B.Tech engineering programs at Madras Engineering College in Chennai, with hands-on AI learning, product development, internships and campus life. TNEA code 1203.',
});

export function programMetadata(program: Program): Metadata {
  return pageMetadata({
    path: `/programs/${program.slug}`,
    title: `${program.degree} ${program.title} | ${collegeName}, Chennai`,
    description: program.intro,
  });
}

export const collegeStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollegeOrUniversity',
  '@id': `${siteOrigin}/#college`,
  name: collegeName,
  alternateName: 'MEC',
  url: `${siteOrigin}/`,
  logo: canonicalUrl('/mec-shield.png'),
  image: canonicalUrl('/og.png'),
  description: 'An engineering college in the Chennai metropolitan area with six undergraduate engineering pathways and practical AI and product-focused learning.',
  telephone: '+91 70020 80020',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tambaram Road, Vellarai',
    addressLocality: 'Chennai Metropolitan Area',
    addressRegion: 'Tamil Nadu',
    postalCode: '602105',
    addressCountry: 'IN',
  },
};
