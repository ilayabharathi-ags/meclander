import { sitePath } from '@/lib/site-path';
import { ArrowRight, GraduationCap, Landmark, ShieldCheck } from 'lucide-react';
import './first-home-hero.css';
import CompanyLogoShowcase from './company-logo-showcase';



export default function FirstHomeHero() {
  return (
    <section className="first-hero" aria-labelledby="first-hero-title">
      <div className="first-hero-main">
        <p className="home-section-label">Engineering, reimagined</p>
        <h2 id="first-hero-title">India&apos;s first.<br /><em>AI-native.</em> By design.</h2>
        <p className="first-hero-degree">B.Tech in Computer Science &amp; AI</p>
        <p className="first-hero-description">Learn from engineers who&apos;ve built real systems.<br /> Build the skills to create what comes next.</p>
        <div className="first-hero-actions">
          <a href={sitePath("/contact-us?interest=Admissions")} className="first-hero-primary">Apply now <ArrowRight aria-hidden="true" /></a>
          <a href={sitePath("/programs")} className="first-hero-secondary">Explore our programs <ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="first-hero-accreditations"><span><ShieldCheck aria-hidden="true" /> AICTE Approved</span><span><GraduationCap aria-hidden="true" /> Anna University Affiliated</span><span><Landmark aria-hidden="true" /> TNEA Code 1203</span></div>
      <CompanyLogoShowcase />
      <CompanyLogoShowcase id="build-with-ai-title" heading="Build what’s next" highlight="with AI." />
    </section>
  );
}
