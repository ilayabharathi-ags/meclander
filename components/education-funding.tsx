import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SkillLogoMarquee } from './ui/logo-clouds';
import { placementLogos } from '@/lib/placement-logos';
import './education-funding.css';

export default function EducationFunding() {
  return (
    <section className="mec-funding" aria-labelledby="funding-heading" id="education-loan">
      <div className="mec-funding-copy">
        <span className="mec-funding-eyebrow">EDUCATION LOANS</span>
        <h2 id="funding-heading">Big dreams.<br /><em className="home-heading-highlight">A clear plan.</em></h2>
        <p>Bring your education-loan questions to MEC. Start with your study plans, understand the costs and prepare for a conversation about funding.</p>
      </div>
      <div className="mec-funding-visual">
        <div className="mec-funding-photo"><Image src={sitePath("/images/learning-journey/year-1.jpg")} alt="Student holding a laptop on campus" fill sizes="(max-width: 700px) 80vw, 40vw" /></div>
        <div className="mec-funding-panel">
          <span className="mec-funding-panel-label">PLAN YOUR NEXT CHAPTER</span>
          <p>Your future.<br /><span>Within reach.</span></p>
          <Link className="mec-funding-cta" href={sitePath("/contact-us?interest=Education%20Loan")}>Let’s talk funding <ArrowUpRight data-icon-size="feature"/></Link>
        </div>
      </div>
      <div className="mec-funding-companies">
        <SkillLogoMarquee
          rowCount={1}
          label="Company logos"
          showNames={false}
          logos={placementLogos.slice(0, 21).map(({ name, src }) => ({
            name,
            icon: <Image src={src} alt={name} unoptimized width={112} height={40} />,
          }))}
        />
      </div>
    </section>
  );
}
