import { companyLogos } from '@/lib/company-logos';
import { sitePath } from '@/lib/site-path';
import { SkillLogoMarquee } from '@/components/ui/skill-logo-marquee';
import MobileListDisclosure from '@/components/ui/mobile-list-disclosure';
import { DatabaseZap, Factory, Network, Table2, Workflow } from 'lucide-react';
import { TechSpriteIcon } from '@/components/ui/tech-sprite-icon';
import { CompanyLogoSprite } from '@/components/ui/company-logo-sprite';
import {
  DiMsqlServer, FaCss3Alt, SiApachespark, SiBootstrap, SiDatabricks, SiDocker,
  SiExpress, SiGrafana, SiHelm, SiHtml5, SiJavascript, SiJenkins, SiJson,
  SiJsonwebtokens, SiKubernetes, SiMongodb, SiNginx, SiNodedotjs, SiPostgresql,
  SiPostman, SiPrometheus, SiPython, SiReact, SiSnowflake, SiSwagger,
  SiTerraform, SiYaml, TbApi, TbInfinity, TbSql, VscAzure,
} from '@/components/ui/tech-icons';
import logoSizes from './company-logo-sizes.json';
import './company-logo-showcase.css';

const skills = [
  ["HTML5", SiHtml5, "#e34f26"],
  ["CSS3", FaCss3Alt, "#1572b6"],
  ["Bootstrap", SiBootstrap, "#7952b3"],
  ["JavaScript", SiJavascript, "#ba8900"],
  ["React.js", SiReact, "#087ea4"],
  ["Node.js", SiNodedotjs, "#43853d"],
  ["Express.js", SiExpress, "var(--mec-text)"],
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
  ["JSON", SiJson, "#a3a3a3"],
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

const placementSkills: ReadonlyArray<readonly [string, string, string, string?]> = [
  ["HTML5", "SiHtml5", "#e34f26"],
  ["CSS3", "FaCss3Alt", "#1572b6", "0 0 384 512"],
  ["JavaScript", "SiJavascript", "#ba8900"],
  ["React.js", "SiReact", "#087ea4"],
  ["Node.js", "SiNodedotjs", "#43853d"],
  ["Express.js", "SiExpress", "var(--mec-text)"],
  ["REST API", "TbApi", "#137843"],
  ["MongoDB", "SiMongodb", "#008c45"],
  ["PostgreSQL", "SiPostgresql", "#336791"],
  ["Docker", "SiDocker", "#1d63ed"],
  ["Kubernetes", "SiKubernetes", "#326ce5"],
  ["Microsoft Azure", "VscAzure", "#0078d4", "0 0 16 16"],
  ["Terraform", "SiTerraform", "#7b42bc"],
  ["Jenkins", "SiJenkins", "#d33833"],
  ["CI/CD", "TbInfinity", "#6d28d9"],
  ["Postman", "SiPostman", "#e94e1b"],
  ["Helm", "SiHelm", "#277a9f"],
  ["Snowflake", "SiSnowflake", "#0087b9"],
  ["SQL and Stored Procedures", "TbSql", "#1565a7"],
  ["Python and PySpark", "SiPython", "#3776ab"],
  ["Apache Spark", "SiApachespark", "#e25a1c"],
  ["Azure Data Factory (ADF)", "lucide:Factory", "#0078d4"],
  ["Azure Databricks", "SiDatabricks", "#e04436"],
  ["Azure Data Engineering", "lucide:DatabaseZap", "#0078d4"],
];

const placementSkillItems = placementSkills.map(([name, iconId, color, viewBox]) => {
  const style = { color, "--skill-icon-scale": skillIconScale[name as (typeof skills)[number][0]] } as React.CSSProperties;
  const icon = iconId === "lucide:Factory"
    ? <Factory aria-hidden="true" className="size-8 shrink-0" style={style} />
    : iconId === "lucide:DatabaseZap"
      ? <DatabaseZap aria-hidden="true" className="size-8 shrink-0" style={style} />
      : <TechSpriteIcon id={iconId} viewBox={viewBox} aria-hidden className="size-8 shrink-0" style={style} />;
  return { name, icon };
});

export function TechnicalSkillsGrid() {
  return (
    <div className="placement-skills-shell">
      <MobileListDisclosure label="technical skills">
        <ul className="placement-skills" aria-label="Core technical skills">
          {placementSkillItems.map(({ name, icon }, index) => (
            <li
              key={name}
              className="placement-skill"
              data-extra-item={index >= 12 ? 'true' : undefined}
            >
              {icon}
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </MobileListDisclosure>
    </div>
  );
}

type CompanyLogoShowcaseProps = {
  id?: string;
  heading?: string;
  highlight?: string;
  className?: string;
};

export default function CompanyLogoShowcase({
  id = "company-showcase-title",
  heading = "Build practical",
  highlight = "tech skills.",
  className = "",
}: CompanyLogoShowcaseProps = {}) {
  if (id === "company-showcase-title") {
    return (
      <section id={id} className={`skills-showcase px-[var(--mec-page-gutter)] ${className}`} aria-labelledby="skills-heading">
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
    <section className={`company-showcase ${className}`} aria-labelledby={id}>
      <p className="home-section-label">Build with AI</p>
      <h3 id={id}>{heading}<br /><span>{highlight}</span></h3>
      <p className="home-section-description">Explore the tools and ideas shaping the next generation of technology.</p>
      <MobileListDisclosure label="companies">
        <ul className="company-showcase-grid" aria-label="Companies">
          {companyLogos.map(([name, file], index) => (
            <li
              className="company-showcase-logo"
              key={name}
              data-extra-item={index >= (id === 'build-with-ai-title' ? 15 : 8) ? 'true' : undefined}
            >
              <CompanyLogoSprite file={file} name={name} width={logoSizes[file].width} />
            </li>
          ))}
        </ul>
      </MobileListDisclosure>
    </section>
  );
}
