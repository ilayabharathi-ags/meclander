import { ArrowUpRight } from 'lucide-react';
import LabPlacementStats from './lab-placement-stats';
import LabPartnerLogos from './lab-partner-logos';
import './lab-to-production.css';

export default function LabToProduction({
  placementHref = '#placement-program',
}: {
  placementHref?: string;
} = {}) {
  return (
    <section
      id="internships"
      className="mec-lab-production scroll-mt-24"
      aria-labelledby="lab-production-heading"
    >
      <div className="mec-lb-copy">
        <div className="mec-lb-circle">
          <div className="mec-lb-intro">
            <p className="mec-lb-kicker">Internship Program</p>
            <h2 id="lab-production-heading" className="mec-lb-heading">
              From Lab Bench to <span>Real-World Impact</span>
            </h2>
            <p>Work on real products, solve real problems and ship in the industry before you graduate.</p>
            <a className="mec-lb-placement-link" href={placementHref}>
              Explore the placement program <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <LabPlacementStats />
            <div className="mec-lb-partners">
              <h3>Our Internship Partners</h3>
              <LabPartnerLogos />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
