import { sitePath } from '@/lib/site-path';
import { SkillLogoMarquee } from '@/components/ui/logo-clouds';
import { DatabaseZap, Factory, Network, Table2, Workflow } from 'lucide-react';
import { DiMsqlServer } from 'react-icons/di';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiApachespark, SiBootstrap, SiDatabricks, SiDocker, SiExpress, SiGrafana, SiHelm,
  SiHtml5, SiJavascript, SiJenkins, SiJson, SiJsonwebtokens, SiKubernetes,
  SiMongodb, SiNginx, SiNodedotjs, SiPostgresql, SiPostman,
  SiPrometheus, SiPython, SiReact, SiSnowflake, SiSwagger, SiTerraform, SiYaml,
} from 'react-icons/si';
import { TbApi, TbInfinity, TbSql } from 'react-icons/tb';
import { VscAzure } from 'react-icons/vsc';
import logoSizes from './company-logo-sizes.json';
import './company-logo-showcase.css';

const companyLogos = [["Google","google.svg"],["Microsoft","microsoft-on-white.svg"],["Amazon","amazon-on-white.svg"],["Meta","meta.svg"],["Adobe","adobe.webp"],["Intel","intel.webp"],["Salesforce","salesforce.webp"],["Cisco","cisco.webp"],["Oracle","oracle.webp"],["Atlassian","atlassian.webp"],["PayPal","paypal.webp"],["LinkedIn","linkedin.webp"],["Dell","dell.png"],["SAP","sap.webp"],["Qualcomm","qualcomm.webp"],["VMware","vmware.webp"],["Red Hat","redhat.webp"],["Siemens","siemens.webp"],
  ["IBM","ibm.svg"],["GitHub","github.svg"],["Autodesk","autodesk.svg"],["Figma","figma.svg"],
  ["ServiceNow","service-now.webp"],["HPE","hpe.webp"],["Dropbox","dropbox.svg"],["Zoom","zoom.svg"],
  ["Synopsys","synopsys.webp"],["Texas Instruments","texas-instruments.webp"],
];

const skills = [
  ["HTML5", SiHtml5, "#e34f26"],
  ["CSS3", FaCss3Alt, "#1572b6"],
  ["Bootstrap", SiBootstrap, "#7952b3"],
  ["JavaScript", SiJavascript, "#ba8900"],
  ["React.js", SiReact, "#087ea4"],
  ["Node.js", SiNodedotjs, "#43853d"],
  ["Express.js", SiExpress, "#171717"],
  ["REST API", TbApi, "#137843"],
  ["JWT", SiJsonwebtokens, "#b02ba4"],
  ["MongoDB", SiMongodb, "#008c45"],
  ["PostgreSQL", SiPostgresql, "#336791"],
  ["Microsoft SQL Server", DiMsqlServer, "#b51f29"],
  ["React Native", SiReact, "#087ea4"],
  ["Docker", SiDocker, "#1d63ed"],
  ["Kubernetes", SiKubernetes, "#326ce5"],
  ["Microsoft Azure", VscAzure, "#0078d4"],
  ["Azure Kubernetes Service (AKS)", Network, "#0078d4"],
  ["Terraform", SiTerraform, "#7b42bc"],
  ["Jenkins", SiJenkins, "#d33833"],
  ["CI/CD", TbInfinity, "#6d28d9"],
  ["JSON", SiJson, "#444444"],
  ["Postman", SiPostman, "#e94e1b"],
  ["Swagger", SiSwagger, "#598000"],
  ["YAML", SiYaml, "#cb171e"],
  ["Nginx", SiNginx, "#009639"],
  ["Helm", SiHelm, "#277a9f"],
  ["Prometheus", SiPrometheus, "#e6522c"],
  ["Grafana", SiGrafana, "#dd6100"],
  ["Snowflake", SiSnowflake, "#0087b9"],
  ["Snowpipe", Workflow, "#0087b9"],
  ["SQL and Stored Procedures", TbSql, "#1565a7"],
  ["Python and PySpark", SiPython, "#3776ab"],
  ["Apache Spark", SiApachespark, "#e25a1c"],
  ["Delta Live Tables (DLT)", Table2, "#e04436"],
  ["Azure Data Factory (ADF)", Factory, "#0078d4"],
  ["Azure Databricks", SiDatabricks, "#e04436"],
  ["Azure Data Engineering", DatabaseZap, "#0078d4"],
] as const;

// These glyphs occupy less of their SVG canvas than the surrounding logos.
const skillIconScale: Partial<Record<(typeof skills)[number][0], number>> = {
  "REST API": 1.2,
  "Microsoft SQL Server": 1.35,
  "CI/CD": 1.2,
  "SQL and Stored Procedures": 1.2,
};

const skillLogos = skills.map(([name, Icon, color]) => ({
  name,
  icon: <Icon aria-hidden="true" className="size-8 shrink-0" style={{ color, "--skill-icon-scale": skillIconScale[name] } as React.CSSProperties} />,
}));

const placementSkills = new Set<string>([
  "HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "REST API",
  "MongoDB", "PostgreSQL", "SQL and Stored Procedures", "Docker", "Kubernetes",
  "Microsoft Azure", "Terraform", "Jenkins", "CI/CD", "Postman", "Helm", "Snowflake", "Python and PySpark",
  "Apache Spark", "Azure Data Factory (ADF)", "Azure Databricks", "Azure Data Engineering",
]);

export function TechnicalSkillsGrid() {
  return (
    <ul className="placement-skills" aria-label="Core technical skills">
      {skillLogos.filter(({ name }) => placementSkills.has(name)).map(({ name, icon }) => (
        <li key={name} className="placement-skill">
          {icon}
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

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
      <section id={id} className="skills-showcase px-[var(--mec-page-gutter)]" aria-labelledby="skills-heading">
        <header className="skills-showcase-copy program-stack-header">
          <p className="home-section-label">Skills</p>
          <h2 id="skills-heading">{heading}<br /><em>{highlight}</em></h2>
          <p className="home-section-description">Explore skills across software engineering, AI, and product development.</p>
        </header>
        <SkillLogoMarquee rowCount={4} logos={skillLogos} />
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
