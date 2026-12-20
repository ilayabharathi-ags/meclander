import type { ReactNode } from "react";
import { sitePath } from '@/lib/site-path';
import { ArrowUpRight } from 'lucide-react';
import { programs } from '@/lib/programs';
import './program-stack.css';

export default function ProgramStack({
  eyebrow,
  heading,
  sectionId = 'curriculum',
}: { eyebrow?: string; heading?: ReactNode; sectionId?: string } = {}) {
  return (
    <section id={sectionId} className="mec-light-section program-stack mec-wide-layout scroll-mt-24" aria-labelledby="program-stack-title">
      <div className="program-stack-inner">
        <header className="program-stack-header">
          {(eyebrow || !heading) && <p className="home-section-label">{eyebrow ?? 'Our programs'}</p>}
          <h2 id="program-stack-title">{heading ?? <>Find your Vibe.<br /><em>Build your Path.</em></>}</h2>
          <p className="home-section-description">Explore engineering programs built around your interests and ambitions.</p>
        </header>
        <section className="program-table-wrap" aria-label="Engineering programs">
          <table className="program-table">
            <caption className="sr-only">Explore our engineering degree programs</caption>
            <colgroup><col /><col className="program-table-action-column" /></colgroup>
            <tbody>
              {programs.map((program, index) => (
                <tr key={program.slug}>
                  <th scope="row" aria-label={`${program.degree} in ${program.title}`}><div className="program-table-course"><span className="program-table-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="program-table-name">{program.degree} in {program.title}</span></div></th>
                  <td className="program-table-action"><a href={sitePath(`/programs/${program.slug}`)} aria-label={`Explore ${program.degree} in ${program.title}`}><span>Explore</span> <ArrowUpRight aria-hidden="true" /></a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </section>
  );
}
