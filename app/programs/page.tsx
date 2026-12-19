import { breadcrumbJsonLd, pageMetadata, programsItemListJsonLd, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import PageShell from '@/components/page-shell';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import { programs } from '@/lib/programs';

export const metadata = pageMetadata({
  path: '/programs',
  title: 'Engineering Programs in Chennai | Madras Engineering College',
  description: 'Compare six B.E. and B.Tech engineering programs at MEC Chennai, including CSE, IT, artificial intelligence, data science, machine learning, cyber security and business systems.',
});

export default function ProgramsPage() {
  return <PageShell>
    <JsonLd data={[
      webPageJsonLd({
        path: '/programs',
        title: 'Engineering Programs in Chennai | Madras Engineering College',
        description: 'Compare six B.E. and B.Tech engineering programs at MEC Chennai, including CSE, IT, artificial intelligence, data science, machine learning, cyber security and business systems.',
        type: 'CollectionPage',
      }),
      programsItemListJsonLd(),
      breadcrumbJsonLd([
        { name: 'Home', path: '/home' },
        { name: 'Programs', path: '/programs' },
      ]),
    ]} />
    <section className="page-wrap split mec-wide-layout">
      <div>
        <p className="eyebrow">Find your direction</p>
        <h1>Big ideas.<br /><span className="muted">Real skills.</span></h1>
        <p className="lead">Explore six engineering pathways built around the technologies, questions and possibilities that interest you.</p>
        <a className="mec-hero-apply" href="#degrees">Explore programs →</a>
      </div>
      <Image className="photo" src={sitePath("/hero-poster.webp")} alt="MEC student community" width={2898} height={1918} sizes="(max-width: 800px) 100vw, 50vw" preload fetchPriority="high" />
    </section>

    <section id="degrees" className="mec-light-section page-wrap scroll-mt-24">
      <Breadcrumbs items={[{ name: 'Home', path: '/home' }, { name: 'Programs', path: '/programs' }]} className="mb-4" />
      <p className="eyebrow">Our program stack / 06 pathways</p>
      <h2>Choose what you want to build.</h2>
      <div className="cards">
        {programs.map((program, index) => <article className="tile" key={program.slug} style={{ background: ['var(--mec-card)', 'var(--mec-elevated)', 'var(--mec-card)'][index % 3] }}>
          <span className="tag">0{index + 1} / {program.degree}</span>
          <h3>{program.title}</h3>
          <p>{program.intro}</p>
          <p className="tag">{program.cards.map(({ title }) => title).join(' · ')}</p>
          <a href={sitePath(`/programs/${program.slug}`)}>Explore this program ↗</a>
        </article>)}
      </div>
    </section>

    <section className="page-wrap">
      <p className="eyebrow">The learning experience</p>
      <h2>From understanding to doing.</h2>
      <div className="steps">
        {[
          ['Learn the foundations', 'Develop the concepts and habits that help you approach unfamiliar problems.'],
          ['Put ideas to work', 'Explore projects, collaborate with peers and turn learning into something tangible.'],
          ['Find your next step', 'Connect your interests with product building, software, entrepreneurship or further study.'],
        ].map(([title, body], index) => <article className="step" key={title}>
          <span className="tag">0{index + 1}</span><h3>{title}</h3><p>{body}</p>
        </article>)}
      </div>
    </section>

    <CareerNextStepCta programsHref="#degrees" admissionsHref={sitePath("/contact-us?interest=Admissions")} />
  </PageShell>;
}
