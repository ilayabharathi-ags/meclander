import PageShell from '@/components/page-shell';
import ProgramPageSections from '@/components/program-page-sections';
import ProgramHero from '@/components/ui/computer-science-hero';
import { JsonLd } from '@/components/seo/json-ld';
import { breadcrumbJsonLd, courseJsonLd, webPageJsonLd } from '@/lib/seo';
import type { Program } from '@/lib/programs';
import './program-detail-page.css';

export default function ProgramDetailPage({ program }: { program: Program }) {
  const path = `/programs/${program.slug}`;
  return (
    <PageShell>
      <JsonLd data={[
        courseJsonLd(program),
        webPageJsonLd({
          path,
          title: `${program.degree} ${program.title} | MEC Chennai`,
          description: `${program.degree} ${program.title} at Madras Engineering College, Chennai (TNEA 1203). ${program.intro}`,
        }),
        breadcrumbJsonLd([
          { name: 'Home', path: '/home' },
          { name: 'Programs', path: '/programs' },
          { name: `${program.degree} ${program.title}`, path },
        ]),
      ]} />
      <div className="program-detail-page" data-program={program.slug}>
        <ProgramHero program={program} />
        <ProgramPageSections program={program} />
      </div>
    </PageShell>
  );
}
