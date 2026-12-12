import { ArrowUpRight } from 'lucide-react';
import { placementOffers } from '@/lib/placement-offers';
import LabPartnerLogos from './lab-partner-logos';
import './lab-to-production.css';

const metrics = [
  { value: '92%', label: 'Pre-Placement Offer Rate' },
  { value: '1,000+', label: 'Internship Opportunities' },
  { value: '140+', label: 'Hiring Partners' },
];

export default function LabToProduction() {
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
            <a className="mec-lb-placement-link" href="#placement-program">
              Explore the placement program <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <div className="mec-lb-partners">
              <h3>Our Internship Partners</h3>
              <LabPartnerLogos />
            </div>
          </div>
        </div>

        <div className="mec-lb-results">
          <h3>Internship outcomes</h3>
          <dl className="mec-lb-metrics">
            {metrics.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mec-lb-offers">
            <h3>Placement offers</h3>
            <dl className="mec-lb-metrics">
              <div>
                <dt>Highest offer</dt>
                <dd>{placementOffers.highest}</dd>
              </div>
              <div>
                <dt>Average offer</dt>
                <dd>{placementOffers.average}</dd>
              </div>
            </dl>
            <p>LPA means lakh per annum. *Individual offers vary.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
