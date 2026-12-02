import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import { GraduationCap, Landmark, ShieldCheck } from 'lucide-react';
import './first-home-hero.css';
import HeroBackgroundVideo from './hero-background-video';

const companies = [
  ['Google', 'google.svg'],
  ['Microsoft', 'microsoft-on-white.svg'],
  ['Amazon', 'amazon-on-white.svg'],
  ['Meta', 'meta.svg'],
  ['Adobe', 'adobe.webp'],
];

export default function FirstHomeHero() {
  return (
    <section className="first-hero" aria-labelledby="first-hero-title">
      <div className="first-hero-stage">
        <div className="first-hero-main">
          <h1 id="first-hero-title" className="first-hero-headline">
            <span>India&apos;s first.</span>{' '}
            <span><em>AI-native.</em> By design.</span>
          </h1>
          <p className="first-hero-degree">B.Tech in Computer Science &amp; AI</p>
          <p className="first-hero-description">
            Build the skills to create the next generation of software and AI.<br />
            Learn from engineers who’ve worked at
          </p>
          <ul className="hero-company-row" aria-label="Companies">
            {companies.map(([name, file]) => (
              <li key={name}>
                <Image src={sitePath('/company-logos/' + file)} alt={name} width={84} height={25} unoptimized />
              </li>
            ))}
          </ul>
        </div>
        <HeroBackgroundVideo />
      </div>
      <div className="first-hero-accreditations"><span><ShieldCheck aria-hidden="true" /> AICTE Approved</span><span><GraduationCap aria-hidden="true" /> Anna University Affiliated</span><span><Landmark aria-hidden="true" /> TNEA Code 1203</span></div>
    </section>
  );
}
