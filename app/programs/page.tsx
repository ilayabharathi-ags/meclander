import { sitePath } from '@/lib/site-path';
import PageShell from '@/components/page-shell';
import { programs } from '@/lib/programs';

export const metadata = { title: 'Programs | Madras Engineering College' };

export default function ProgramsPage() {
  return <PageShell>
    <section className="page-wrap split">
      <div>
        <p className="eyebrow">Find your direction</p>
        <h1>Big ideas.<br /><span className="muted">Real skills.</span></h1>
        <p className="lead">Explore six engineering pathways built around the technologies, questions and possibilities that interest you.</p>
        <a className="mec-hero-apply" href="#degrees">Explore programs →</a>
      </div>
      <img className="photo" src={sitePath("/hero-poster.webp")} alt="MEC student community" />
    </section>

    <section id="degrees" className="page-wrap scroll-mt-24">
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

    <section className="page-wrap">
      <div className="page-cta">
        <div><h2>Not sure where to start?</h2><p>Talk through your interests with the MEC team.</p></div>
        <a className="mec-hero-apply" href={sitePath("/contact-us")}>Let’s talk →</a>
      </div>
    </section>
  </PageShell>;
}
