import Link from 'next/link';
import { routePath } from '@/lib/site-path';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | Madras Engineering College',
  description: 'The requested page could not be found on the Madras Engineering College website.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="home-section-label">404</p>
      <h1 className="mt-2">Page not found</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        The page you are looking for may have moved or does not exist. Explore our engineering programs, campus life, or admissions information below.
      </p>
      <nav aria-label="Helpful links" className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link className="mec-hero-apply" href={routePath('/home')}>Home</Link>
        <Link className="mec-hero-apply" href={routePath('/programs')}>Programs</Link>
        <Link className="mec-hero-apply" href={routePath('/about')}>About Us</Link>
        <Link className="mec-hero-apply" href={routePath('/contact-us')}>Contact Us</Link>
      </nav>
    </main>
  );
}
