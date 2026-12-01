import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import './education-funding.css';

export default function EducationFunding() {
  return (
    <section className="mec-funding" aria-labelledby="funding-heading" id="education-loan">
      <div className="mec-funding-copy">
        <span className="mec-funding-eyebrow">EDUCATION LOANS</span>
        <h2 id="funding-heading">Big dreams.<br /><em>A clear plan.</em></h2>
        <p>Bring your education-loan questions to MEC. Start with your study plans, understand the costs and prepare for a conversation about funding.</p>
        
      </div>
      <div className="mec-funding-visual">
        <div className="mec-funding-photo"><Image src={sitePath("/images/learning-journey/year-1.jpg")} alt="Student holding a laptop on campus" fill sizes="(max-width: 700px) 80vw, 40vw" /></div>
        <div className="mec-funding-panel">
          <span className="mec-funding-panel-label">PLAN YOUR NEXT CHAPTER</span>
          <p>Your future.<br /><span>Within reach.</span></p>
          <Link className="mec-funding-cta" href="/contact-us?interest=Education%20Loan">Let’s talk funding <ArrowUpRight size={24}/></Link>
        </div>
      </div>
        <div className="mec-funding-banks" aria-label="Bank information">
          <div>
            <a href="https://www.icici.bank.in/" target="_blank" rel="noreferrer" aria-label="Visit ICICI Bank"><Image src={sitePath("/bank-logos/icici.svg")} alt="ICICI Bank" width={155} height={32} unoptimized /></a>
            <a href="https://www.hdfc.bank.in/" target="_blank" rel="noreferrer" aria-label="Visit HDFC Bank"><Image src={sitePath("/bank-logos/hdfc.svg")} alt="HDFC Bank" width={178} height={35} unoptimized /></a>
            <a href="https://www.idfcfirst.bank.in/" target="_blank" rel="noreferrer" aria-label="Visit IDFC FIRST Bank"><Image src={sitePath("/bank-logos/idfc-first.svg")} alt="IDFC FIRST Bank" width={101} height={36} unoptimized /></a>
            <a href="https://sbi.bank.in/" target="_blank" rel="noreferrer" aria-label="Visit State Bank of India"><Image src={sitePath("/bank-logos/sbi.svg")} alt="State Bank of India" width={150} height={38} unoptimized /></a>
            <a href="https://www.axis.bank.in/" target="_blank" rel="noreferrer" aria-label="Visit Axis Bank"><Image src={sitePath("/bank-logos/axis.svg")} alt="Axis Bank" width={150} height={38} unoptimized /></a>
            <a href="https://bankofbaroda.bank.in/" target="_blank" rel="noreferrer" aria-label="Visit Bank of Baroda"><Image src={sitePath("/bank-logos/bank-of-baroda.svg")} alt="Bank of Baroda" width={150} height={38} unoptimized /></a>
          </div>
        </div>
    </section>
  );
}
