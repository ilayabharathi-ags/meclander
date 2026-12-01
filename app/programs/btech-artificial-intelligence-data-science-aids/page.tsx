import ProgramDetailLayout from '@/components/program-detail-page';
import ProgramHero from '@/components/ui/computer-science-hero';
import ProgramPageSections from '@/components/program-page-sections';
import { getProgram } from '@/lib/programs';

const program = getProgram('btech-artificial-intelligence-data-science-aids')!;

export const metadata = {
  title: `${program.title} | Madras Engineering College`,
  description: program.intro,
};

export default function ProgramPage() {
  return <ProgramDetailLayout program={program} hero={<ProgramHero program={program} />} belowHero={<ProgramPageSections programTitle={program.title} />} />;
}
