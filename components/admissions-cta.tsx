import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function AdmissionsCta({ showContactActions = false }: { showContactActions?: boolean }) {
  return (
    <section className="mec-admissions-cta mec-wide-layout" aria-label="Take your next step with MEC">
      <div className="mec-admissions-cta-panel">
        <Image src={sitePath("/hero-poster.webp")} alt="Madras Engineering College student community" width={2898} height={1918} sizes="(max-width: 767px) 100vw, 50vw" loading="lazy" decoding="async" />
        <div className="mec-admissions-cta-photo-caption"><span>THE MEC COMMUNITY</span><p>Your next chapter<br />starts here.</p></div>
        <div className="mec-admissions-cta-copy">
          <p className="mec-admissions-cta-label">Admissions 2026</p>
          <h2>Build what&apos;s next<br /><span className="mec-admissions-cta-accent">with AI.</span></h2><p className="home-section-description">Take the next step toward an engineering education built around doing.</p>
          <div className="mec-admissions-cta-actions">
            <a className="mec-hero-apply" href={sitePath("/contact-us?interest=Admissions")}>Apply Now <ArrowRight aria-hidden="true" /></a>
            {showContactActions && <>
              <a className="mec-admissions-cta-outline" href="tel:+917002080020">Talk to admissions <PhoneCall aria-hidden="true" /></a>
              <a className="mec-admissions-cta-text" href="https://wa.me/917002080020" target="_blank" rel="noreferrer">Enquire now <ArrowRight aria-hidden="true" /></a>
            </>}
          </div>
        </div>
      </div>
    </section>
  );
}
