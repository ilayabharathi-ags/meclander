import type { Metadata } from 'next';
import './globals.css';
import { Header1 } from '@/components/ui/header';
import Footer4 from '@/components/ui/footer-section-4';
import StudentBuiltStrip from '@/components/student-built-strip';
import { MessageCircle, Phone } from 'lucide-react';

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
      <body>
        <div className="mec-landing min-h-screen bg-white">
          <Header1 />
          {children}
          <Footer4 />
          <StudentBuiltStrip />
          <a
            className="mec-whatsapp"
            href="https://wa.me/917002080020"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Madras Engineering College on WhatsApp"
          >
            <MessageCircle className="mec-whatsapp-bubble" />
            <Phone className="mec-whatsapp-phone" />
            <i aria-hidden="true" />
          </a>
        </div>
      </body>
    </html>
  );
}
