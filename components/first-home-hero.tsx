import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import './first-home-hero.css';

export default function FirstHomeHero({ children }: { children?: ReactNode }) {
  return (
    <section className="first-hero" aria-labelledby="first-hero-title">
      <div className="first-hero-main">
        <p className="home-section-label">Engineering, reimagined</p>
        <h1 id="first-hero-title">
          <span className="mec-hero-line">
            <span className="mec-hero-line__inner" style={{ '--hero-delay': '60ms' } as React.CSSProperties}>
              India&apos;s first.
            </span>
          </span>
          <br />
          <span className="mec-hero-line">
            <span className="mec-hero-line__inner" style={{ '--hero-delay': '135ms' } as React.CSSProperties}>
              <em>AI-native.</em> By design.
            </span>
          </span>
        </h1>
        <p className="first-hero-degree">B.Tech in Computer Science &amp; AI</p>
      </div>
      {children}
      <div className="first-hero-footer">
        <p className="first-hero-description">
          Learn from engineers who&apos;ve built real systems.
          <br /> Build the skills to create what comes next.
        </p>
        <div className="first-hero-actions">
          <a href={sitePath('/contact-us?interest=Admissions')} className="first-hero-primary">
            Apply now <ArrowRight aria-hidden="true" />
          </a>
          <a href={sitePath('/programs')} className="first-hero-secondary">
            Explore our programs <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
