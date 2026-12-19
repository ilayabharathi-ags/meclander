import type { CSSProperties } from 'react';
import { TechSpriteIcon } from '@/components/ui/tech-sprite-icon';
import { CompanyLogoSprite } from '@/components/ui/company-logo-sprite';

const SiZohoLogo = (props: { 'aria-hidden'?: boolean }) => <TechSpriteIcon id="SiZoho" {...props} />;
const SiTcsLogo = (props: { 'aria-hidden'?: boolean }) => <TechSpriteIcon id="SiTcs" {...props} />;
const SiInfosysLogo = (props: { 'aria-hidden'?: boolean }) => <TechSpriteIcon id="SiInfosys" {...props} />;

const partners = [
  { name: 'Siemens', file: 'siemens.webp', width: 136, height: 22 },
  { name: 'Zoho', Icon: SiZohoLogo },
  { name: 'PayPal', file: 'paypal.webp', width: 118, height: 32 },
  { name: 'TCS Research', Icon: SiTcsLogo },
  { name: 'Infosys', Icon: SiInfosysLogo },
  { name: 'Oracle', file: 'oracle.webp', width: 136, height: 18 },
  { name: 'Intel', file: 'intel.webp', width: 72, height: 47 },
  { name: 'Cisco', file: 'cisco.webp', width: 80, height: 42 },
] as const;

export default function LabPartnerLogos() {
  return (
    <div className="mec-lb-partner-viewport">
      <div className="mec-lb-partner-track">
        {[false, true].map((isClone) => (
          <ul
            key={isClone ? 'clone' : 'primary'}
            className={isClone ? 'mec-lb-partner-list mec-lb-partner-list--clone' : 'mec-lb-partner-list'}
            aria-hidden={isClone || undefined}
            aria-label={isClone ? undefined : 'Featured partner companies'}
          >
            {partners.map((partner, index) => (
              <li
                key={partner.name}
                style={{ '--lb-logo-delay': `${-(partners.length - index - 0.5) / partners.length * 32}s` } as CSSProperties}
              >
                {'Icon' in partner ? (
                  <>
                    <partner.Icon aria-hidden />
                    {!isClone && <span className="sr-only">{partner.name}</span>}
                  </>
                ) : (
                  <CompanyLogoSprite
                    file={partner.file}
                    name={isClone ? '' : partner.name}
                    width={partner.width}
                    height={partner.height}
                    style={{ width: undefined, '--logo-w': `${partner.width}px` } as CSSProperties}
                  />
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
