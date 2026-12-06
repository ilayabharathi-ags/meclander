import ProgramDetailLayout from '@/components/program-detail-page';
import { getProgram } from '@/lib/programs';

const program = getProgram('be-computer-science-engineering-cyber-security')!;

export const metadata = {
  title: `${program.title} | Madras Engineering College`,
  description: program.intro,
};

export default function ProgramPage() {
  return <ProgramDetailLayout program={program} />;
}
