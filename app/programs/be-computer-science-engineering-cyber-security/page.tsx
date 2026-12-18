import { programMetadata } from '@/lib/seo';
import ProgramDetailLayout from '@/components/program-detail-page';
import { getProgram } from '@/lib/programs';

const program = getProgram('be-computer-science-engineering-cyber-security')!;

export const metadata = programMetadata(program);

export default function ProgramPage() {
  return <ProgramDetailLayout program={program} />;
}
