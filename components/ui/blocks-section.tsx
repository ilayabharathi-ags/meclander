import { sitePath } from '@/lib/site-path';
import { ArrowRight } from "lucide-react";
import './blocks-section.css';

export default function BlocksSection({ actionHref = "/contact-us?interest=Admissions", className = "" }: { actionHref?: string; className?: string }) {
  return (
    <section className={`admissions-cta ${className}`.trim()} aria-labelledby="admissions-cta-title">
      <div className="admissions-cta-inner">
        <div><p className="home-section-label">Your next step</p><h2 id="admissions-cta-title">Your next chapter.<br /><em>Starts here.</em></h2></div>
        <div className="admissions-cta-content">
          <p>Find the right program for you.<br />Talk to our admissions team and take your next step.</p>
          <a href={sitePath(actionHref)}>Contact admissions <ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
