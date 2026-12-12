import PageShell from '@/components/page-shell';
import ProgramPageSections from '@/components/program-page-sections';
import ProgramHero from '@/components/ui/computer-science-hero';
import type { Program } from '@/lib/programs';
import './program-detail-page.css';

export default function ProgramDetailPage({ program }: { program: Program }) {
  return (
    <PageShell>
      <div className="program-detail-page" data-program={program.slug}>
        <ProgramHero program={program} />
        <ProgramPageSections program={program} />
      </div>
    </PageShell>
  );
}
