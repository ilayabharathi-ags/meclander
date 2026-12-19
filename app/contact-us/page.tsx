import { breadcrumbJsonLd, collegeStructuredData, pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import PageShell from '@/components/page-shell';
import CampusLocationMap from '@/components/ui/campus-location-map';
import FAQSection from '@/components/ui/faq1';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';

export const metadata = pageMetadata({
  path: '/contact-us',
  title: 'Admissions & Contact | Madras Engineering College, Chennai',
  description: 'Contact the Madras Engineering College admissions team, get directions to the Vellarai campus, and ask about undergraduate engineering admissions and TNEA code 1203.',
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 11.5a8 8 0 0 1-11.6 7.15L4 20l1.35-4.3A8 8 0 1 1 20 11.5Z" />
      <path d="M9.6 8.8c-.2 0-.5.2-.6.4-.2.4-.5.9-.5 1.5 0 1 .7 2 1.1 2.4.9 1.1 2.1 1.9 3.6 2.3.5.1 1 0 1.4-.2.3-.2.7-.6.8-.9.1-.3 0-.5-.2-.6l-1.3-.6c-.2-.1-.4 0-.5.2l-.4.5c-.1.1-.3.2-.5.1-.7-.3-1.6-1.1-2-1.8-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.3.1-.5l-.5-1.3c-.1-.3-.3-.5-.5-.5Z" />
    </svg>
  );
}

const CONTACT_CHANNELS = [
  {
    key: 'address',
    title: 'Come say hello',
    body: (
      <address className="contact-channel-desc not-italic">
        Madras Engineering College
        <br />
        Tambaram Road, Vellarai, Tamil Nadu (Chennai) - 602105, India
        <br />
        TNEA Code 1203 · Anna University · AICTE
      </address>
    ),
    ctaLabel: 'Get directions',
    href: 'https://www.google.com/maps/place/Madras+Engineering+College/@12.9277504,79.9926235,18z',
    external: true,
    icon: <MapPin size={22} strokeWidth={1.75} />,
  },
  {
    key: 'call',
    title: 'Call our team',
    body: <p className="contact-channel-desc">+91 70020 80020</p>,
    ctaLabel: 'Call now',
    href: 'tel:+917002080020',
    external: false,
    icon: <Phone size={22} strokeWidth={1.75} />,
  },
  {
    key: 'whatsapp',
    title: 'Chat on WhatsApp',
    body: (
      <p className="contact-channel-desc">
        Ask a question. Start a quick conversation with our team.
      </p>
    ),
    ctaLabel: 'Chat now',
    href: 'https://wa.me/917002080020',
    external: true,
    icon: <WhatsAppIcon />,
  },
] as const;

export default function ContactPage() {
  return (
    <PageShell className="mec-contact-page">
      <JsonLd data={[
        collegeStructuredData,
        webPageJsonLd({
          path: '/contact-us',
          title: 'Admissions & Contact | Madras Engineering College, Chennai',
          description: 'Contact the Madras Engineering College admissions team, get directions to the Vellarai campus, and ask about undergraduate engineering admissions and TNEA code 1203.',
          type: 'ContactPage',
        }),
        breadcrumbJsonLd([
          { name: 'Home', path: '/home' },
          { name: 'Contact Us', path: '/contact-us' },
        ]),
      ]} />
      <h1 className="sr-only">Contact Madras Engineering College</h1>
      <CampusLocationMap mapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY} />

      <section className="contact-channels" id="get-in-touch" aria-label="Direct contact options">
        <Breadcrumbs items={[{ name: 'Home', path: '/home' }, { name: 'Contact Us', path: '/contact-us' }]} className="mb-4" />
        <div className="contact-channels-grid">
          {CONTACT_CHANNELS.map((channel) => (
            <article className="contact-channel-card" key={channel.key}>
              <div className="contact-channel-top">
                <span className="contact-channel-circle" aria-hidden="true">
                  {channel.icon}
                </span>
                <a
                  className="mec-hero-apply contact-channel-cta"
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noreferrer' : undefined}
                >
                  {channel.ctaLabel}
                  <ArrowUpRight data-icon-size="small" aria-hidden="true" />
                </a>
              </div>
              <h3 className="contact-channel-title">{channel.title}</h3>
              {channel.body}
            </article>
          ))}
        </div>
      </section>

      <FAQSection />
    </PageShell>
  );
}
