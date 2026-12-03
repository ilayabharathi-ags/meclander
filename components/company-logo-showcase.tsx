import { sitePath } from '@/lib/site-path';
import logoSizes from './company-logo-sizes.json';
import './company-logo-showcase.css';

const companyLogos = [["Google","google.svg"],["Microsoft","microsoft-on-white.svg"],["Amazon","amazon-on-white.svg"],["Meta","meta.svg"],["Adobe","adobe.webp"],["Intel","intel.webp"],["Salesforce","salesforce.webp"],["Cisco","cisco.webp"],["Oracle","oracle.webp"],["Atlassian","atlassian.webp"],["PayPal","paypal.webp"],["LinkedIn","linkedin.webp"],["Dell","dell.png"],["SAP","sap.webp"],["Qualcomm","qualcomm.webp"],["VMware","vmware.webp"],["Red Hat","redhat.webp"],["Siemens","siemens.webp"]];

const skills = [
  "Python", "JavaScript", "Web Development", "Databases",
  "Data Analysis", "Machine Learning", "Prompt Engineering", "AI Agents",
  "Cloud Computing", "Cybersecurity", "Git & Version Control", "Software Testing",
  "UI/UX Design", "Prototyping", "Product Design", "Technical Communication",
];

type CompanyLogoShowcaseProps = {
  id?: string;
  heading?: string;
  highlight?: string;
};

export default function CompanyLogoShowcase({
  id = "company-showcase-title",
  heading = "Build practical",
  highlight = "tech skills.",
}: CompanyLogoShowcaseProps = {}) {
  const showSkills = id === "company-showcase-title";

  return (
    <section className="company-showcase" aria-labelledby={id}>
      <p className="home-section-label">{showSkills ? "Skills" : "Build with AI"}</p>
      <h3 id={id}>{heading}<br /><span>{highlight}</span></h3>
      <p className="home-section-description">{showSkills ? "Explore skills across software engineering, AI, and product development." : "Explore the tools and ideas shaping the next generation of technology."}</p>
      <ul className="company-showcase-grid" aria-label={showSkills ? "Technical skills" : "Companies"}>
        {showSkills ? skills.map((skill) => (
          <li className="company-showcase-logo text-center text-base font-semibold leading-snug text-[#172014] sm:text-lg" key={skill}>
            {skill}
          </li>
        )) : companyLogos.map(([name, file]) => (
          <li className="company-showcase-logo" key={name}>
            <img src={sitePath(`/company-logos/${file}`)} alt={name} loading="lazy" style={{ width: logoSizes[file as keyof typeof logoSizes].width }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
