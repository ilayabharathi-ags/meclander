import type { Metadata } from 'next';
import { sitePath } from './site-path';
import { programs, type Program } from './programs';

export const siteOrigin = 'https://www.madrascollege.ac.in';
export const collegeName = 'Madras Engineering College';
export const collegeId = `${siteOrigin}/#college`;
export const websiteId = `${siteOrigin}/#website`;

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
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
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
  description:
    'Madras Engineering College (TNEA 1203) in Chennai offers B.E. and B.Tech programs in CSE, AI & ML, AI & Data Science, Cyber Security, IT and CSBS with hands-on AI learning.',
});

const programMetaDescriptions: Record<string, string> = {
  'be-computer-science-engineering':
    'Study B.E. Computer Science & Engineering at MEC Chennai (TNEA 1203). Build foundations in algorithms, databases, systems and practical software development.',
  'btech-artificial-intelligence-data-science-aids':
    'Study B.Tech Artificial Intelligence & Data Science at MEC Chennai (TNEA 1203). Learn data handling, statistics, machine learning and applied AI systems.',
  'be-computer-science-engineering-aiml':
    'Study B.E. CSE (AI & ML) at MEC Chennai (TNEA 1203). Combine core computer science and algorithms with artificial intelligence and machine learning projects.',
  'be-computer-science-business-systems-csbs':
    'Study B.E. Computer Science & Business Systems at MEC Chennai (TNEA 1203). Blend computing, information systems, analytics and product thinking.',
  'btech-information-technology-it':
    'Study B.Tech Information Technology at MEC Chennai (TNEA 1203). Learn application development, databases, networks, web and cloud systems.',
  'be-computer-science-engineering-cyber-security':
    'Study B.E. CSE (Cyber Security) at MEC Chennai (TNEA 1203). Explore networks, operating systems, security principles and resilient software design.',
};

export function programMetadata(program: Program): Metadata {
  const shortTitle = `${program.degree} ${program.title} | MEC Chennai`;
  return pageMetadata({
    path: `/programs/${program.slug}`,
    title: shortTitle,
    description: programMetaDescriptions[program.slug] ?? program.intro,
  });
}

export const collegeStructuredData: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollegeOrUniversity',
  '@id': collegeId,
  name: collegeName,
  alternateName: ['MEC', 'MEC Chennai'],
  url: `${siteOrigin}/`,
  logo: canonicalUrl('/icon.png'),
  image: canonicalUrl('/og.png'),
  description:
    'Madras Engineering College is an undergraduate engineering college on Tambaram Road, Vellarai, Chennai, Tamil Nadu, affiliated to Anna University and approved by AICTE, offering six B.E. and B.Tech programs with hands-on AI and product-focused learning.',
  telephone: '+91-70020-80020',
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'TNEA Counselling Code',
    value: '1203',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tambaram Road, Vellarai',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '602105',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 12.9279806,
    longitude: 79.9930388,
  },
  hasMap: 'https://www.google.com/maps/place/Madras+Engineering+College/@12.9277504,79.9926235,18z',
  areaServed: [
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'State', name: 'Tamil Nadu' },
    { '@type': 'Country', name: 'India' },
  ],
  memberOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Anna University, Chennai',
  },
  knowsAbout: [
    'Computer Science and Engineering',
    'Artificial Intelligence and Data Science',
    'Artificial Intelligence and Machine Learning',
    'Cyber Security',
    'Information Technology',
    'Computer Science and Business Systems',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'admissions',
    telephone: '+91-70020-80020',
    areaServed: 'IN',
    url: canonicalUrl('/contact-us'),
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Undergraduate Engineering Programs',
    itemListElement: programs.map((program) => ({
      '@type': 'Course',
      name: `${program.degree} ${program.title}`,
      description: program.intro,
      url: canonicalUrl(`/programs/${program.slug}`),
      provider: { '@id': collegeId },
      educationalCredentialAwarded: program.degree,
    })),
  },
};

export const websiteStructuredData: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  name: collegeName,
  alternateName: 'MEC Chennai',
  url: canonicalUrl('/home'),
  inLanguage: 'en-IN',
  publisher: { '@id': collegeId },
};

export function webPageJsonLd({
  path,
  title,
  description,
  type = 'WebPage',
}: {
  path: string;
  title: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}): Record<string, unknown> {
  const url = canonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': websiteId },
    about: { '@id': collegeId },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function courseJsonLd(program: Program): Record<string, unknown> {
  const url = canonicalUrl(`/programs/${program.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${url}#course`,
    name: `${program.degree} ${program.title}`,
    description: program.intro,
    url,
    inLanguage: 'en-IN',
    educationalCredentialAwarded: program.degree,
    provider: { '@id': collegeId },
    about: program.title,
    teaches: program.curriculum.map((year) => year.title),
    occupationalCategory: program.careers,
  };
}

export function programsItemListJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Engineering Programs at Madras Engineering College',
    numberOfItems: programs.length,
    itemListElement: programs.map((program, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${program.degree} ${program.title}`,
      url: canonicalUrl(`/programs/${program.slug}`),
    })),
  };
}

export function faqPageJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}
