import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import './startup-mindset.css';

export default function StartupMindset() {
  return (
    <section className="startup-mindset" aria-labelledby="startup-mindset-title">
      <div className="startup-mindset-heading">
        <p className="startup-mindset-kicker">SMALL BEGINNINGS. BIG POSSIBILITIES.</p>
        <h2 id="startup-mindset-title">The rise of a<br /><span>10x <em>mindset.</em><Sparkles aria-hidden="true" /></span></h2>
        <p className="startup-mindset-description">Think beyond the classroom. Explore AI, build a first prototype and turn real problems into products people can use.</p>
        <div className="startup-mindset-actions"><Link href="/contact-us?interest=Startup%20and%20entrepreneurship">Talk to our team <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link><Link href="/contact-us?interest=Admissions">Apply now <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link></div>
      </div>
      <div className="startup-mindset-board">
        <div className="startup-mindset-note"><span>YOUR NEXT CHAPTER</span><p>Dream big.<br />Start <em>small.</em><br />Keep building.</p><span className="startup-mindset-note-bottom">A mindset, made at MEC. <ArrowUpRight data-icon-size="feature" aria-hidden="true" /></span></div>
        <div className="startup-mindset-photo"><Image src={sitePath("/hero-poster.webp")} alt="The MEC community coming together" fill sizes="(max-width:700px) 90vw, 55vw" style={{objectFit:'cover'}} /><div><span>IDEAS GROW BETTER TOGETHER</span><p>Find your people.<br />Build your next big thing.</p></div></div>
        <span className="startup-mindset-sticker" aria-hidden="true">MAKE<br />IT HAPPEN ↗</span>
      </div>
    </section>
  );
}
