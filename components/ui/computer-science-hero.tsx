import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import type { Program } from '@/lib/programs';
import './computer-science-hero.css';

export default function ProgramHero({ program }: { program: Program }) {
  return (
    <section className="cse-program-hero mec-wide-layout" aria-labelledby="program-hero-title">
      <div className="cse-program-hero-media" aria-hidden="true">
        <Image src={sitePath("/hero-poster.webp")} alt="" fill preload fetchPriority="high" sizes="100vw" />
      </div>
      <div className="cse-program-hero-shade" aria-hidden="true" />

      <div className="cse-program-hero-content">
        <p className="cse-program-hero-kicker">{program.label}</p>
        <h1 id="program-hero-title">Bachelor&apos;s Programme in<br /><em>{program.title}</em></h1>
        <p className="cse-program-hero-description">{program.intro}</p>
      </div>

    </section>
  );
}
