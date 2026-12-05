import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';
import './hero-03.css';

export function HeroSection03() {
  return (
    <section className="startup-hero" aria-labelledby="startup-hero-title">
      <div className="startup-hero-background" aria-hidden="true"><Image src={sitePath("/hero-poster.webp")} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 45%' }} /></div>
      <div className="startup-hero-main">
        <div className="startup-hero-message">
          <h1 id="startup-hero-title">What if?<br /><em>Why not.</em></h1>
          <p className="startup-hero-intro">Your idea deserves a first version.</p>
          <p className="startup-hero-description">Find a problem worth solving. Bring your curiosity, build with others and turn a little “what if” into something real.</p>
          <Link className="startup-hero-cta" href="/contact-us?interest=Startup%20and%20entrepreneurship">Let’s build something <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link>
        </div>
        <div className="startup-idea-card">
          <div className="startup-idea-top"><span>THE NEXT BIG THING</span><MoveUpRight data-icon-size="feature" aria-hidden="true" /></div>
          <p>Could start<br />with <em>you.</em></p>
          <div className="startup-idea-bottom"><span>A question.<br />A sketch. A first attempt.</span><span className="startup-idea-spark" aria-hidden="true">✳</span></div>
        </div>
      </div>
      <div className="startup-hero-footer">
        <p>Big ideas. Real products.<br /><strong>Made at MEC.</strong></p>
        <div className="startup-hero-steps" aria-label="From idea to product"><span><small>01</small> Question</span><span><small>02</small> Create</span><span><small>03</small> Grow</span></div>
        <Link href="#explore" className="startup-hero-explore">Explore the journey <ArrowDown data-icon-size="default" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
export default HeroSection03;
