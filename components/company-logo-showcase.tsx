import { sitePath } from '@/lib/site-path';
import { SkillLogoGrid } from '@/components/ui/logo-clouds';
import { LogoOrbit } from '@/components/ui/logo-orbit';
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
    const orbitItems = skills.map(([label, Icon, color]) => ({
      label,
      color,
      icon: <Icon aria-hidden="true" />,
    }));

    return (
      <section id={id} className="bg-white px-[var(--mec-page-gutter)] py-20 sm:py-28" aria-label="Skills">
        <header className="program-stack-header xl:motion-safe:hidden">
          <p className="home-section-label">Skills</p>
          <h2>{heading}<br /><em>{highlight}</em></h2>
          <p className="home-section-description">Explore skills across software engineering, AI, and product development.</p>
        </header>
        <div className="relative hidden h-[clamp(20rem,105vw,30rem)] overflow-hidden rounded-3xl border border-slate-200 motion-safe:max-sm:block">
          <LogoOrbit
            className="absolute top-1/2 right-0 w-[135%] max-w-none translate-x-1/2 -translate-y-1/2"
            iconSize={36}
            showTracks
            orbits={[
              { items: orbitItems.slice(0, 10), radius: 0.44, lap: 38 },
              { items: orbitItems.slice(10, 22), radius: 0.67, lap: 48 },
              { items: orbitItems.slice(22), radius: 0.90, lap: 60 },
            ]}
          >
            <span className="grid size-20 place-items-center rounded-full bg-slate-50 text-[#087ea4] shadow-md">
              <SiReact className="size-10" aria-hidden="true" />
            </span>
          </LogoOrbit>
        </div>
        <div className="motion-safe:max-sm:hidden xl:motion-safe:hidden">
          <SkillLogoGrid logos={skills.map(([name, Icon, color]) => ({
            name,
            icon: <Icon aria-hidden="true" className="size-8 shrink-0 sm:size-10" style={{ color }} />,
          }))} />
        </div>
        <div className="mx-auto hidden max-w-[90rem] xl:motion-safe:block">
          <LogoOrbit orbits={[
            { items: orbitItems.slice(0, 17), radius: 0.66, lap: 42 },
            { items: orbitItems.slice(17), radius: 0.94, lap: -56 },
          ]}>
            <header className="text-[#172014]">
              <p className="home-section-label">Skills</p>
              <h2 className="text-[clamp(2.5rem,4vw,4.5rem)] font-medium leading-[1.1] tracking-[-.06em]">
                {heading}<br /><span className="home-heading-highlight">{highlight}</span>
              </h2>
              <p className="home-section-description mx-auto max-w-sm">Explore skills across software engineering, AI, and product development.</p>
            </header>
          </LogoOrbit>
        </div>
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
            <img src={sitePath(`/company-logos/${file}`)} alt={name} loading="lazy" style={{ width: logoSizes[file as keyof typeof logoSizes].width * 1.2 }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
