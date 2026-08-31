import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Madras Engineering College | Build What Comes Next',
  description: 'Madras Engineering College is an AI, startup and product-focused engineering college in Chennai. Applications for the 2026 cohort are now open.',
  openGraph: {
    title: 'Madras Engineering College | Build What Comes Next',
    description: 'Engineering a 10x mindset through AI-native, product-focused learning.',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Madras Engineering College | Build What Comes Next',
    description: 'Engineering a 10x mindset through AI-native, product-focused learning.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
