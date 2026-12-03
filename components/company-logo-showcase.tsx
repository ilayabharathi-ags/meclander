import { sitePath } from '@/lib/site-path';
import { Bot, BrainCircuit, ChartNoAxesCombined, Cloud, Code2, Database, FlaskConical, Layout, MessageSquare, MousePointer2, PenTool, Shield, Terminal } from 'lucide-react';
import { SiGit, SiJavascript, SiPython } from 'react-icons/si';
import logoSizes from './company-logo-sizes.json';
import './company-logo-showcase.css';

const companyLogos = [["Google","google.svg"],["Microsoft","microsoft-on-white.svg"],["Amazon","amazon-on-white.svg"],["Meta","meta.svg"],["Adobe","adobe.webp"],["Intel","intel.webp"],["Salesforce","salesforce.webp"],["Cisco","cisco.webp"],["Oracle","oracle.webp"],["Atlassian","atlassian.webp"],["PayPal","paypal.webp"],["LinkedIn","linkedin.webp"],["Dell","dell.png"],["SAP","sap.webp"],["Qualcomm","qualcomm.webp"],["VMware","vmware.webp"],["Red Hat","redhat.webp"],["Siemens","siemens.webp"]];

const skills = [
  ["Python", SiPython, "#3776ab"],
  ["JavaScript", SiJavascript, "#a87500"],
  ["Web Development", Code2, "#2563eb"],
  ["Databases", Database, "#087e7e"],
  ["Data Analysis", ChartNoAxesCombined, "#137843"],
  ["Machine Learning", BrainCircuit, "#6d28d9"],
  ["Prompt Engineering", Terminal, "#a14312"],
  ["AI Agents", Bot, "#036985"],
  ["Cloud Computing", Cloud, "#2563eb"],
  ["Cybersecurity", Shield, "#137843"],
  ["Git & Version Control", SiGit, "#d0412a"],
  ["Software Testing", FlaskConical, "#6d28d9"],
  ["UI/UX Design", Layout, "#a62876"],
  ["Prototyping", MousePointer2, "#955600"],
  ["Product Design", PenTool, "#a62876"],
  ["Technical Communication", MessageSquare, "#087e7e"],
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
  const showSkills = id === "company-showcase-title";

  return (
    <section className="company-showcase" aria-labelledby={id}>
      <p className="home-section-label">{showSkills ? "Skills" : "Build with AI"}</p>
      <h3 id={id}>{heading}<br /><span>{highlight}</span></h3>
      <p className="home-section-description">{showSkills ? "Explore skills across software engineering, AI, and product development." : "Explore the tools and ideas shaping the next generation of technology."}</p>
      <ul className="company-showcase-grid" aria-label={showSkills ? "Technical skills" : "Companies"}>
        {showSkills ? skills.map(([skill, Icon, color]) => (
          <li className="company-showcase-logo flex-col gap-2 text-center text-sm font-semibold leading-snug text-[#172014] sm:text-base" key={skill}>
            <Icon aria-hidden="true" className="size-6 shrink-0 sm:size-8" style={{ color }} />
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
