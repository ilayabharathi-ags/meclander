'use client';

import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Code,
  Compass,
  Cpu,
  FlaskConical,
  GitBranch,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { IconType } from 'react-icons';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  SiAnthropic,
  SiApachespark,
  SiBurpsuite,
  SiC,
  SiCloudflare,
  SiCplusplus,
  SiCursor,
  SiDatabricks,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGithubcopilot,
  SiGnubash,
  SiGooglecloud,
  SiGrafana,
  SiHuggingface,
  SiJenkins,
  SiJupyter,
  SiKalilinux,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiMetabase,
  SiMlflow,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNotion,
  SiNumpy,
  SiOpencv,
  SiOwasp,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPrometheus,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSnowflake,
  SiStreamlit,
  SiSwagger,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiVercel,
  SiWireshark,
} from 'react-icons/si';
import { VscAzure, VscVscode } from 'react-icons/vsc';

export type CurriculumToolKey =
  | 'python'
  | 'vscode'
  | 'git'
  | 'github'
  | 'linux'
  | 'figma'
  | 'c'
  | 'cpp'
  | 'java'
  | 'typescript'
  | 'postgresql'
  | 'postman'
  | 'docker'
  | 'pytorch'
  | 'redis'
  | 'nodejs'
  | 'aws'
  | 'mongodb'
  | 'kubernetes'
  | 'terraform'
  | 'githubactions'
  | 'vercel'
  | 'prometheus'
  | 'grafana'
  | 'anthropic'
  | 'cursor'
  | 'copilot'
  | 'huggingface'
  | 'jupyter'
  | 'pandas'
  | 'numpy'
  | 'scikitlearn'
  | 'langchain'
  | 'tensorflow'
  | 'react'
  | 'nextjs'
  | 'nginx'
  | 'cloudflare'
  | 'wireshark'
  | 'kalilinux'
  | 'burpsuite'
  | 'owasp'
  | 'fastapi'
  | 'mlflow'
  | 'spark'
  | 'snowflake'
  | 'gcp'
  | 'firebase'
  | 'notion'
  | 'streamlit'
  | 'databricks'
  | 'azure'
  | 'bash'
  | 'swagger'
  | 'opencv'
  | 'metabase'
  | 'jenkins';

export type CurriculumIconKey =
  | 'code'
  | 'cpu'
  | 'layers'
  | 'terminal'
  | 'gitbranch'
  | 'shield'
  | 'rocket'
  | 'flask'
  | 'boxes'
  | 'sparkles'
  | 'compass';

export type CurriculumModuleItem = {
  semester: string;
  title: string;
  outcome: string;
  tags: string[];
  icon?: CurriculumIconKey;
};

export type CurriculumToolItem = {
  id: CurriculumToolKey;
  name: string;
  role: string;
};

export type CurriculumDeliverable = {
  label: string;
  value: string;
  icon: CurriculumIconKey;
};

export type CurriculumCardItem = {
  id: string;
  semesters: string;
  title: string;
  subtitle: string;
  overview: string;
  description: string;
  tags: string[];
  modules?: CurriculumModuleItem[];
  tools?: CurriculumToolItem[];
  deliverables?: CurriculumDeliverable[];
};

const toolIconMap: Record<CurriculumToolKey, { Icon: IconType; color: string }> = {
  python: { Icon: SiPython, color: '#4B9CD3' },
  vscode: { Icon: VscVscode, color: '#38BDF8' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: '#F5F5F2' },
  linux: { Icon: SiLinux, color: '#FACC15' },
  figma: { Icon: SiFigma, color: '#F24E1E' },
  c: { Icon: SiC, color: '#60A5FA' },
  cpp: { Icon: SiCplusplus, color: '#659BD3' },
  java: { Icon: FaJava, color: '#F89820' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  postgresql: { Icon: SiPostgresql, color: '#60A5FA' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  pytorch: { Icon: SiPytorch, color: '#EE4C2C' },
  redis: { Icon: SiRedis, color: '#EF4444' },
  nodejs: { Icon: SiNodedotjs, color: '#5FA04E' },
  aws: { Icon: FaAws, color: '#FF9900' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  kubernetes: { Icon: SiKubernetes, color: '#528BFF' },
  terraform: { Icon: SiTerraform, color: '#A78BFA' },
  githubactions: { Icon: SiGithubactions, color: '#60A5FA' },
  vercel: { Icon: SiVercel, color: '#F5F5F2' },
  prometheus: { Icon: SiPrometheus, color: '#F97316' },
  grafana: { Icon: SiGrafana, color: '#FB923C' },
  anthropic: { Icon: SiAnthropic, color: '#F5F5F2' },
  cursor: { Icon: SiCursor, color: '#D9FF00' },
  copilot: { Icon: SiGithubcopilot, color: '#F5F5F2' },
  huggingface: { Icon: SiHuggingface, color: '#FACC15' },
  jupyter: { Icon: SiJupyter, color: '#F37626' },
  pandas: { Icon: SiPandas, color: '#A78BFA' },
  numpy: { Icon: SiNumpy, color: '#38BDF8' },
  scikitlearn: { Icon: SiScikitlearn, color: '#F7931E' },
  langchain: { Icon: SiLangchain, color: '#4ADE80' },
  tensorflow: { Icon: SiTensorflow, color: '#FF6F00' },
  react: { Icon: SiReact, color: '#61DAFB' },
  nextjs: { Icon: SiNextdotjs, color: '#F5F5F2' },
  nginx: { Icon: SiNginx, color: '#22C55E' },
  cloudflare: { Icon: SiCloudflare, color: '#F38020' },
  wireshark: { Icon: SiWireshark, color: '#38BDF8' },
  kalilinux: { Icon: SiKalilinux, color: '#60A5FA' },
  burpsuite: { Icon: SiBurpsuite, color: '#FF6633' },
  owasp: { Icon: SiOwasp, color: '#F5F5F2' },
  fastapi: { Icon: SiFastapi, color: '#10B981' },
  mlflow: { Icon: SiMlflow, color: '#38BDF8' },
  spark: { Icon: SiApachespark, color: '#F97316' },
  snowflake: { Icon: SiSnowflake, color: '#38BDF8' },
  gcp: { Icon: SiGooglecloud, color: '#4285F4' },
  firebase: { Icon: SiFirebase, color: '#FFCA28' },
  notion: { Icon: SiNotion, color: '#F5F5F2' },
  streamlit: { Icon: SiStreamlit, color: '#FF4B4B' },
  databricks: { Icon: SiDatabricks, color: '#FF3621' },
  azure: { Icon: VscAzure, color: '#38BDF8' },
  bash: { Icon: SiGnubash, color: '#4ADE80' },
  swagger: { Icon: SiSwagger, color: '#85EA2D' },
  opencv: { Icon: SiOpencv, color: '#38BDF8' },
  metabase: { Icon: SiMetabase, color: '#60A5FA' },
  jenkins: { Icon: SiJenkins, color: '#F87171' },
};

const lucideIconMap: Record<CurriculumIconKey, typeof Code> = {
  code: Code,
  cpu: Cpu,
  layers: Layers,
  terminal: Terminal,
  gitbranch: GitBranch,
  shield: ShieldCheck,
  rocket: Rocket,
  flask: FlaskConical,
  boxes: Boxes,
  sparkles: Sparkles,
  compass: Compass,
};

function yearNumber(index: number) {
  return String(index + 1).padStart(2, '0');
}

export default function CurriculumCards({
  items,
  children,
}: {
  items: CurriculumCardItem[];
  children: ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];

  function moveYear(direction: number) {
    setActiveIndex((index) => (index + direction + items.length) % items.length);
  }

  return (
    <div className="pcur-explorer">
      <div className="pcur-explorer__sidebar">
        {children}
        <ol className="pcur-explorer__timeline" aria-label="Curriculum years">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={activeIndex === index ? 'step' : undefined}
                aria-controls="curriculum-year-panel"
                onClick={() => setActiveIndex(index)}
              >
                <span className="pcur-explorer__number">
                  <span className="pcur-explorer__year-prefix" aria-hidden="true">
                    Year{' '}
                  </span>
                  {yearNumber(index)}
                </span>
                <span className="pcur-explorer__year-label">
                  <strong>{item.title}</strong>
                  <small>
                    Semesters {item.semesters} • {item.overview}
                  </small>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="pcur-explorer__meta">08 Semesters • 100% Practical &amp; Lab Work</p>
      </div>

      <article
        className="pcur-explorer__panel"
        id="curriculum-year-panel"
        aria-labelledby="curriculum-active-title"
      >
        <div className="pcur-explorer__toolbar">
          <p className="pcur-explorer__period">
            Year {yearNumber(activeIndex)} • Semesters {active.semesters}
          </p>
          <div className="pcur-explorer__controls">
            <span aria-live="polite">
              <strong>{yearNumber(activeIndex)}</strong> / {yearNumber(items.length - 1)}
            </span>
            <button type="button" onClick={() => moveYear(-1)} aria-label="Previous year">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => moveYear(1)} aria-label="Next year">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pcur-explorer__copy" key={active.id}>
          <div className="pcur-explorer__copy-head">
            <h3 id="curriculum-active-title">{active.title}</h3>
            <p className="pcur-explorer__lead">{active.description}</p>
          </div>

          {active.modules && active.modules.length > 0 ? (
            <div className="pcur-explorer__modules-grid">
              {active.modules.map((module) => {
                const ModuleIcon = lucideIconMap[module.icon ?? 'code'];
                return (
                  <section key={module.title} className="pcur-explorer__topics pcur-explorer__topic-card">
                    <div className="pcur-explorer__module-head">
                      <p className="pcur-explorer__module-label">{module.semester} · Core studio</p>
                      <span className="pcur-explorer__module-badge" aria-hidden="true">
                        <ModuleIcon size={15} />
                      </span>
                    </div>
                    <h4>{module.title}</h4>
                    <p>{module.outcome}</p>
                    <ul className="pcur-explorer__tags" aria-label="Topics">
                      {module.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="pcur-explorer__topics pcur-explorer__topic-card">
              <p className="pcur-explorer__module-label">Semesters {active.semesters}</p>
              <h4>{active.overview}</h4>
              <p>{active.subtitle}</p>
              <ul className="pcur-explorer__tags" aria-label="Topics">
                {active.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          )}

          {active.tools && active.tools.length > 0 && (
            <div className="pcur-explorer__stack">
              <div className="pcur-explorer__stack-head">
                <span className="pcur-explorer__stack-title">Apps, Tools &amp; Stack</span>
                <span className="pcur-explorer__stack-subtitle">{active.subtitle}</span>
              </div>
              <ul className="pcur-explorer__app-grid" aria-label="Apps and tools covered">
                {active.tools.map((tool) => {
                  const meta = toolIconMap[tool.id];
                  const ToolIcon = meta.Icon;
                  return (
                    <li key={tool.id} className="pcur-explorer__app-tile">
                      <span
                        className="pcur-explorer__app-icon"
                        style={{ color: meta.color }}
                        aria-hidden="true"
                      >
                        <ToolIcon size={18} focusable="false" />
                      </span>
                      <span className="pcur-explorer__app-meta">
                        <strong>{tool.name}</strong>
                        <small>{tool.role}</small>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {active.deliverables && active.deliverables.length > 0 && (
            <div className="pcur-explorer__deliverables" aria-label="Year milestones">
              {active.deliverables.map((item) => {
                const DeliverableIcon = lucideIconMap[item.icon];
                return (
                  <div key={item.label} className="pcur-explorer__deliverable">
                    <span className="pcur-explorer__deliverable-icon" aria-hidden="true">
                      <DeliverableIcon size={15} />
                    </span>
                    <div className="pcur-explorer__deliverable-copy">
                      <span className="pcur-explorer__deliverable-label">{item.label}</span>
                      <strong className="pcur-explorer__deliverable-value">{item.value}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <a className="pcur-explorer__cta" href={`#program-year-${yearNumber(activeIndex)}`}>
            View Full Year {yearNumber(activeIndex)} Curriculum &amp; Syllabus{' '}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  );
}
