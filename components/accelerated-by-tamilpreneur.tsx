import type { CSSProperties } from 'react';
import { sitePath } from '@/lib/site-path';
import './accelerated-by-tamilpreneur.css';

interface PartnerLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const partnerLogos: PartnerLogo[] = [
  { src: '/images/tamilpreneur/tamilpreneur.png', alt: 'Tamilpreneur', width: 107, height: 26 },
  { src: '/images/tamilpreneur/gallabox.png', alt: 'Gallabox', width: 102, height: 26 },
  { src: '/images/tamilpreneur/anicut.png', alt: 'Anicut', width: 78, height: 48 },
  { src: '/images/tamilpreneur/aquaconnect-global.png', alt: 'Aquaconnect Global', width: 123, height: 39 },
  { src: '/images/tamilpreneur/aws.png', alt: 'AWS', width: 60, height: 38 },
  { src: '/images/tamilpreneur/backspace.png', alt: 'Backspace', width: 106, height: 22 },

  { src: '/images/tamilpreneur/bcs.png', alt: 'BCS', width: 85, height: 39 },
  { src: '/images/tamilpreneur/become.png', alt: 'Become', width: 105, height: 35 },
  { src: '/images/tamilpreneur/bitscrunch.png', alt: 'bitsCrunch', width: 110, height: 27 },
  { src: '/images/tamilpreneur/codifi.png', alt: 'CodiFi', width: 99, height: 29 },
  { src: '/images/tamilpreneur/the-divine-foods.png', alt: 'The Divine Foods', width: 56, height: 47 },
  { src: '/images/tamilpreneur/ensign.png', alt: 'Ensign', width: 102, height: 29 },

  { src: '/images/tamilpreneur/facilio.png', alt: 'Facilio', width: 100, height: 30 },
  { src: '/images/tamilpreneur/agnikul.png', alt: 'Agnikul', width: 115, height: 19 },
  { src: '/images/tamilpreneur/google.png', alt: 'Google', width: 93, height: 30 },
  { src: '/images/tamilpreneur/gozen.png', alt: 'GoZen', width: 102, height: 29 },
  { src: '/images/tamilpreneur/guvi.png', alt: 'GUVI', width: 83, height: 30 },
  { src: '/images/tamilpreneur/the-indus-valley.png', alt: 'The Indus Valley', width: 83, height: 48 },

  { src: '/images/tamilpreneur/ippo-pay.png', alt: 'IppoPay', width: 100, height: 27 },
  { src: '/images/tamilpreneur/m2p.png', alt: 'M2P', width: 45, height: 45 },
  { src: '/images/tamilpreneur/mind-and-mom.png', alt: 'Mind & Mom', width: 93, height: 26 },
  { src: '/images/tamilpreneur/netcore.png', alt: 'Netcore Experience the Infinite', width: 105, height: 39 },
  { src: '/images/tamilpreneur/ninjacart.png', alt: 'Ninjacart', width: 100, height: 29 },
  { src: '/images/tamilpreneur/pickyourtrail.png', alt: 'Pickyourtrail', width: 115, height: 26 },

  { src: '/images/tamilpreneur/put-chi.png', alt: 'Put-Chi', width: 71, height: 40 },
  { src: '/images/tamilpreneur/qapita.png', alt: 'Qapita', width: 97, height: 39 },
  { src: '/images/tamilpreneur/raptee.png', alt: 'Raptee', width: 107, height: 17 },
  { src: '/images/tamilpreneur/the-social-company.png', alt: 'The Social Company', width: 88, height: 40 },
  { src: '/images/tamilpreneur/zetwerk.png', alt: 'Zetwerk', width: 102, height: 30 },
];

export default function AcceleratedByTamilpreneur({
  theme = 'light',
  id = 'accelerated-by-tamilpreneur',
}: {
  theme?: 'light' | 'dark';
  id?: string;
} = {}) {
  const isDark = theme === 'dark';
  const headingId = `${id}-heading`;
  const logoDir = isDark ? '/images/tamilpreneur-dark/' : '/images/tamilpreneur/';

  return (
    <section
      id={id}
      className={
        isDark
          ? 'tamilpreneur-section tamilpreneur-section--dark'
          : 'mec-light-section tamilpreneur-section'
      }
      aria-labelledby={headingId}
    >
      <div className="tamilpreneur-inner">
        <header className="tamilpreneur-header">
          <p className="tamilpreneur-badge">
            <span className="tamilpreneur-dot" aria-hidden="true" />
            <span>Backed &amp; Supported</span>
          </p>
          <h2 id={headingId} className="tamilpreneur-heading">
            Accelerated by Tamilpreneur
          </h2>
          <p className="tamilpreneur-description">
            Big ideas start here. Build. Launch. Learn from founders. Plug into the Tamilpreneur{' '}
            <br className="tamilpreneur-break" />
            network of startups, partners and VC&apos;s to turn ideas into real products and careers.
          </p>
        </header>

        <ul className="tamilpreneur-grid" aria-label="Tamilpreneur network partners">
          {partnerLogos.map((logo) => {
            const filename = logo.src.split('/').pop()!;
            return (
              <li key={logo.src} className="tamilpreneur-cell">
                <img
                  src={sitePath(`${logoDir}${filename}`)}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  style={{ '--logo-w': `${logo.width}px` } as CSSProperties}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            );
          })}
          <li className="tamilpreneur-cell tamilpreneur-cell--more">
            <div className="tamilpreneur-more">
              <strong>20+</strong>
              <span>Top Company</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
