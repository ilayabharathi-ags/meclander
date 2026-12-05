import { ArrowUpRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import type { Program } from '@/lib/programs';
import PageShell from '@/components/page-shell';
import type { ReactNode } from 'react';
import './program-detail-page.css';

export default function ProgramDetailPage({ program, hero, belowHero }: { program: Program; hero?: ReactNode; belowHero?: ReactNode }) {
  const admissionsHref = `/contact-us?interest=${encodeURIComponent(program.title)}`;

  return <PageShell>
    <div className="program-detail-page">
      {hero ?? <section className="program-detail-hero page-wrap split">
        <div>
          <a className="program-back-link" href={sitePath("/programs")}>← All programs</a>
          <p className="eyebrow">{program.label}</p>
          <h1>{program.heading}<br /><span className="muted">{program.accent}</span></h1>
          <p className="lead">{program.intro}</p>
          <div className="program-detail-actions">
            <a className="mec-hero-apply" href="#highlights">Explore highlights <span aria-hidden="true">↓</span></a>
            <a href={sitePath(admissionsHref)}>Admissions &amp; fees <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <Image className="photo" src={sitePath("/hero-poster.webp")} alt={`Madras Engineering College students exploring ${program.title}`} width={960} height={720} priority />
      </section>}
      {belowHero}

    </div>
  </PageShell>;
}
