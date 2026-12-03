import { sitePath } from '@/lib/site-path';
import { SkillLogoGrid } from '@/components/ui/logo-clouds';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiDatabricks, SiDocker, SiExpress, SiHtml5, SiJavascript, SiKubernetes,
  SiMongodb, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiSnowflake,
} from 'react-icons/si';
import { TbApi, TbInfinity } from 'react-icons/tb';
import { VscAzure } from 'react-icons/vsc';
import logoSizes from './company-logo-sizes.json';
import './company-logo-showcase.css';

const companyLogos = [["Google","google.svg"],["Microsoft","microsoft-on-white.svg"],["Amazon","amazon-on-white.svg"],["Meta","meta.svg"],["Adobe","adobe.webp"],["Intel","intel.webp"],["Salesforce","salesforce.webp"],["Cisco","cisco.webp"],["Oracle","oracle.webp"],["Atlassian","atlassian.webp"],["PayPal","paypal.webp"],["LinkedIn","linkedin.webp"],["Dell","dell.png"],["SAP","sap.webp"],["Qualcomm","qualcomm.webp"],["VMware","vmware.webp"],["Red Hat","redhat.webp"],["Siemens","siemens.webp"]];

const skills = [
  ["HTML5", SiHtml5, "#e34f26"],
  ["CSS3", FaCss3Alt, "#1572b6"],
  ["JavaScript", SiJavascript, "#ba8900"],
  ["React.js", SiReact, "#087ea4"],
  ["Node.js", SiNodedotjs, "#43853d"],
  ["Express.js", SiExpress, "#171717"],
  ["REST API", TbApi, "#137843"],
  ["PostgreSQL", SiPostgresql, "#336791"],
  ["MongoDB", SiMongodb, "#008c45"],
  ["Docker", SiDocker, "#1d63ed"],
  ["Kubernetes", SiKubernetes, "#326ce5"],
  ["Microsoft Azure", VscAzure, "#0078d4"],
  ["CI/CD", TbInfinity, "#6d28d9"],
  ["Snowflake", SiSnowflake, "#0087b9"],
  ["Python and PySpark", SiPython, "#3776ab"],
  ["Azure Databricks", SiDatabricks, "#e04436"],
] as const;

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
  if (id === "company-showcase-title") {
    return (
      <section className="bg-white px-[var(--mec-page-gutter)] py-20 sm:py-28" aria-labelledby={id}>
        <header className="program-stack-header">
          <p className="home-section-label">Skills</p>
          <h2 id={id}>{heading}<br /><em>{highlight}</em></h2>
          <p className="home-section-description">Explore skills across software engineering, AI, and product development.</p>
        </header>
        <SkillLogoGrid logos={skills.map(([name, Icon, color]) => ({
          name,
          icon: <Icon aria-hidden="true" className="size-8 shrink-0 sm:size-10" style={{ color }} />,
        }))} />
      </section>
    );
  }

  return (
    <section className="company-showcase" aria-labelledby={id}>
      <p className="home-section-label">Build with AI</p>
      <h3 id={id}>{heading}<br /><span>{highlight}</span></h3>
      <p className="home-section-description">Explore the tools and ideas shaping the next generation of technology.</p>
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
