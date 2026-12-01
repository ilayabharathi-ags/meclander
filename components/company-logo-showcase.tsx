import { sitePath } from '@/lib/site-path';
import logoSizes from './company-logo-sizes.json';
import './company-logo-showcase.css';

const companyLogos = [["Google","google.svg"],["Microsoft","microsoft-on-white.svg"],["Amazon","amazon-on-white.svg"],["Meta","meta.svg"],["Adobe","adobe.webp"],["Intel","intel.webp"],["Salesforce","salesforce.webp"],["Cisco","cisco.webp"],["Oracle","oracle.webp"],["Atlassian","atlassian.webp"],["PayPal","paypal.webp"],["LinkedIn","linkedin.webp"],["Dell","dell.png"],["SAP","sap.webp"],["Qualcomm","qualcomm.webp"],["VMware","vmware.webp"],["Red Hat","redhat.webp"],["Siemens","siemens.webp"]];

type CompanyLogoShowcaseProps = {
  id?: string;
  heading?: string;
  highlight?: string;
};

export default function CompanyLogoShowcase({
  id = "company-showcase-title",
  heading = "Learn from",
  highlight = "engineers at",
}: CompanyLogoShowcaseProps = {}) {
  return (
    <section className="company-showcase" aria-labelledby={id}>
      <p className="home-section-label">{id === "build-with-ai-title" ? "Build with AI" : "Industry connections"}</p>
      <h3 id={id}>{heading}<br /><span>{highlight}</span></h3>
      <p className="home-section-description">{id === "build-with-ai-title" ? "Explore the tools and ideas shaping the next generation of technology." : "Connect classroom learning with perspectives from the technology industry."}</p>
      <ul className="company-showcase-grid" aria-label="Companies">
        {companyLogos.map(([name, file]) => (
          <li className="company-showcase-logo" key={name}>
            <img src={sitePath(`/company-logos/${file}`)} alt={name} loading="lazy" style={{ width: logoSizes[file as keyof typeof logoSizes].width }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
