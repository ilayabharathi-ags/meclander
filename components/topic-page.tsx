import { ArrowRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import type { ReactNode } from 'react';
import PageShell from '@/components/page-shell';

type Item = { title: string; body: string };
export type TopicPageContent = {
  label: string;
  heading: string;
  accent: string;
  intro: string;
  sectionTitle: string;
  cards: Item[];
  stepsTitle: string;
  steps: Item[];
  cta: string;
  action: string;
  interest: string;
};

export default function TopicPage({ content, hero, closingSection, exploreSection }: { content: TopicPageContent; hero?: ReactNode; closingSection?: ReactNode; exploreSection?: ReactNode }) {
  return (
    <PageShell>
      {hero ?? <section className="page-wrap split">
        <div>
          <a className="mb-6 inline-flex text-muted-foreground hover:text-foreground" href={sitePath("/programs")}>← All programs</a>
          <p className="eyebrow">{content.label}</p>
          <h1>{content.heading}<br /><span className="muted">{content.accent}</span></h1>
          <p className="lead">{content.intro}</p>
          <a className="mec-hero-apply" href="#explore">Explore the program <ArrowRight aria-hidden="true" /></a>
        </div>
        <Image className="photo" src={sitePath("/hero-poster.webp")} alt="The MEC student community" width={800} height={600} />
      </section>}
      {exploreSection ?? <section id="explore" className="page-wrap scroll-mt-24">
        <p className="eyebrow">Areas to explore</p>
        <h2>{content.sectionTitle}</h2>
        <div className="cards">
          {content.cards.map((item, index) => (
            <article className="tile" key={item.title} style={{ background: ['var(--mec-card)', 'var(--mec-elevated)', 'var(--mec-card)'][index % 3] }}>
              <span className="tag">0{index + 1} / Focus area</span>
              <h3>{item.title}</h3><p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>}
      <section className="page-wrap">
        <div className="lime-panel">
          <p className="eyebrow">How learning can take shape</p><h2>{content.stepsTitle}</h2>
          <div className="steps">
            {content.steps.map((item, index) => (
              <article className="step" key={item.title}>
                <span className="tag">0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {closingSection ?? <section className="page-wrap">
        <div className="page-cta">
          <div><h2>{content.cta}</h2><p>Start a conversation with the MEC team.</p></div>
          <a className="mec-hero-apply" href={sitePath(`/contact-us?interest=${encodeURIComponent(content.interest)}`)}>{content.action} <ArrowRight aria-hidden="true" /></a>
        </div>
      </section>}
    </PageShell>
  );
}
