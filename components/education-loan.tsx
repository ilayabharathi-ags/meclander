import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import './education-loan.css';

export default function EducationLoan() {
  return (
    <section className="mec-loan" id="education-loan" aria-labelledby="education-loan-heading">
      <div className="mec-loan-intro">
        <span className="mec-loan-eyebrow">EDUCATION LOAN GUIDANCE</span>
        <h2 id="education-loan-heading">Big dreams.<br /><em>A clear plan.</em></h2>
        <p>Planning your education includes planning how to fund it. Start a conversation about education loans with the MEC admissions team.</p>
        <Link className="mec-loan-link" href="/contact-us?interest=Education%20Loan">Talk to admissions <ArrowUpRight data-icon-size="default" /></Link>
      </div>
      <div className="mec-loan-visual">
        <div className="mec-loan-photo"><Image src={sitePath("/hero-poster.webp")} alt="Students together at Madras Engineering College" fill sizes="(max-width: 760px) 90vw, 45vw" /><span>Your next chapter starts here.</span></div>
        <div className="mec-loan-card">
          <div className="mec-loan-card-top"><span>INVEST IN YOUR NEXT CHAPTER</span><GraduationCap data-icon-size="large" /></div>
          <h3 className="mec-loan-rate">0<span>%</span></h3>
          <div className="mec-loan-rate-label">INTEREST.<br />EVER.</div>
          <p className="mec-loan-sample">Sample offer for design preview.</p>
          <Link href="/contact-us?interest=Education%20Loan">Enquire about education loans <ArrowUpRight data-icon-size="feature" /></Link>
        </div>
        <span className="mec-loan-sticker" aria-hidden="true">A FUTURE<br />WORTH BUILDING ↗</span>
      </div>
    </section>
  );
}
