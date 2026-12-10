'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  type IconType,
  FaAws,
  FaJava,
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
  SiGo,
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
  SiRust,
  SiScikitlearn,
  SiSnowflake,
  SiStreamlit,
  SiSwagger,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiVercel,
  SiWireshark,
  VscAzure,
  VscVscode,
} from '@/components/ui/tech-icons';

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
  | 'jenkins'
  | 'rust'
  | 'go';

export type CurriculumModuleItem = {
  semester: string;
  title: string;
  outcome: string;
  tags: string[];
};

export type CurriculumToolItem = {
  id: CurriculumToolKey;
  name: string;
  role: string;
};

export type CurriculumDeliverable = {
  label: string;
  value: string;
  subtitle: string;
};

export type CurriculumCardItem = {
  id: string;
  title: string;
  shortSubtitle: string;
  description: string;
  coreOutcome?: string;
  portfolioMilestone?: { value: string; subtitle: string };
  workflowNote?: string;
  modules: [CurriculumModuleItem, CurriculumModuleItem];
  tools: CurriculumToolItem[];
  deliverables: [CurriculumDeliverable, CurriculumDeliverable, CurriculumDeliverable];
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
  rust: { Icon: SiRust, color: '#FB923C' },
  go: { Icon: SiGo, color: '#38BDF8' },
};

const INTRO_HOLD_END = 0.15;
const MORPH_END = 0.23;

type IntroMetrics = {
  copyMaxW: number;
  copyTop: number;
  eyebrowX: number;
  eyebrowY: number;
  eyebrowScale: number;
  headingX: number;
  headingY: number;
  headingScale: number;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function segmentProgress(p: number, start: number, end: number) {
  return smoothstep((p - start) / (end - start));
}

function yearNumber(index: number) {
  return String(index + 1).padStart(2, '0');
}

function formatYearSummary(item: CurriculumCardItem) {
  return `Covers ${item.modules[0].title} and ${item.modules[1].title}. Includes ${item.shortSubtitle.toLowerCase()}, ${item.deliverables[0].value}, and ${item.deliverables[2].value.toLowerCase()}.`;
}

const SUPPLEMENTAL_TOOLS: CurriculumToolItem[] = [
  { id: 'cursor', name: 'Cursor', role: 'AI Code Editor' },
  { id: 'anthropic', name: 'Claude AI', role: 'AI Engineering' },
  { id: 'copilot', name: 'GitHub Copilot', role: 'AI Pair Dev' },
];

function resolveYearTools(tools: CurriculumToolItem[]) {
  if (tools.length >= 8) return tools;
  const existing = new Set(tools.map((t) => t.id));
  const extras = SUPPLEMENTAL_TOOLS.filter((t) => !existing.has(t.id)).slice(0, 8 - tools.length);
  return [...tools, ...extras];
}

export default function CurriculumCards({
  items,
  programLabel = 'B.E. COMPUTER SCIENCE & ENGINEERING',
}: {
  items: CurriculumCardItem[];
  programLabel?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const eyebrowAnchorRef = useRef<HTMLDivElement>(null);
  const headingAnchorRef = useRef<HTMLDivElement>(null);
  const copyMeasureRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<IntroMetrics | null>(null);
  const metricsVersion = useMotionValue(0);

  const [activeYear, setActiveYear] = useState(0);
  const [canInteract, setCanInteract] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const eyebrowAnchor = eyebrowAnchorRef.current;
    const headingAnchor = headingAnchorRef.current;
    const copyEl = copyMeasureRef.current;
    if (!stage || !eyebrowAnchor || !headingAnchor || !copyEl) return;

    const measure = () => {
      const sRect = stage.getBoundingClientRect();
      const eRect = eyebrowAnchor.getBoundingClientRect();
      const hRect = headingAnchor.getBoundingClientRect();
      const cRect = copyEl.getBoundingClientRect();
      if (!sRect.width || !sRect.height || !eRect.width || !hRect.width) return;

      const isMobile = sRect.width < 768;
      const cardW = Math.min(1180, sRect.width - (isMobile ? 32 : 96));
      const cardPadX = isMobile ? 16 : 32;
      const cardPadY = isMobile ? 28 : 40;
      const cardInnerW = Math.max(120, cardW - cardPadX * 2);
      const copyMaxW = Math.min(760, cardInnerW);

      const eyebrowScale = Math.min(isMobile ? 1 : 1.22, cardInnerW / eRect.width);
      const headingScale = Math.min(isMobile ? 1.24 : 1.85, cardInnerW / hRect.width);

      const eVisH = eRect.height * eyebrowScale;
      const hVisH = hRect.height * headingScale;
      const gap1 = isMobile ? 14 : 22;
      const gap2 = isMobile ? 18 : 28;
      const copyH = cRect.height || (isMobile ? 76 : 72);
      const totalH = eVisH + gap1 + hVisH + gap2 + copyH;
      const cardH = totalH + cardPadY * 2;
      const cardTop = (sRect.height - cardH) / 2;

      const eRestCenterX = eRect.left - sRect.left + eRect.width / 2;
      const eRestCenterY = eRect.top - sRect.top + eRect.height / 2;
      const hRestCenterX = hRect.left - sRect.left + hRect.width / 2;
      const hRestCenterY = hRect.top - sRect.top + hRect.height / 2;

      const eStartCenterX = sRect.width / 2;
      const eStartCenterY = cardTop + cardPadY + eVisH / 2;
      const hStartCenterX = sRect.width / 2;
      const hStartCenterY = cardTop + cardPadY + eVisH + gap1 + hVisH / 2;

      metricsRef.current = {
        copyMaxW,
        copyTop: cardTop + cardPadY + eVisH + gap1 + hVisH + gap2,
        eyebrowX: eStartCenterX - eRestCenterX,
        eyebrowY: eStartCenterY - eRestCenterY,
        eyebrowScale,
        headingX: hStartCenterX - hRestCenterX,
        headingY: hStartCenterY - hRestCenterY,
        headingScale,
      };
      metricsVersion.set(metricsVersion.get() + 1);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(headingAnchor);
    return () => ro.disconnect();
  }, [metricsVersion]);

  const eyebrowX = useTransform([scrollYProgress, metricsVersion], ([p]) => {
    const m = metricsRef.current;
    if (!m) return 0;
    const t = segmentProgress(p as number, INTRO_HOLD_END, MORPH_END);
    return m.eyebrowX * (1 - t);
  });

  const eyebrowY = useTransform([scrollYProgress, metricsVersion], ([p]) => {
    const m = metricsRef.current;
    if (!m) return 0;
    const t = segmentProgress(p as number, INTRO_HOLD_END, MORPH_END);
    return m.eyebrowY * (1 - t);
  });

  const eyebrowScale = useTransform([scrollYProgress, metricsVersion], ([p]) => {
    const m = metricsRef.current;
    if (!m) return 1;
    const t = segmentProgress(p as number, INTRO_HOLD_END, MORPH_END);
    return m.eyebrowScale + (1 - m.eyebrowScale) * t;
  });

  const headingX = useTransform([scrollYProgress, metricsVersion], ([p]) => {
    const m = metricsRef.current;
    if (!m) return 0;
    const t = segmentProgress(p as number, INTRO_HOLD_END, MORPH_END);
    return m.headingX * (1 - t);
  });

  const headingY = useTransform([scrollYProgress, metricsVersion], ([p]) => {
    const m = metricsRef.current;
    if (!m) return 0;
    const t = segmentProgress(p as number, INTRO_HOLD_END, MORPH_END);
    return m.headingY * (1 - t);
  });

  const headingScale = useTransform([scrollYProgress, metricsVersion], ([p]) => {
    const m = metricsRef.current;
    if (!m) return 1;
    const t = segmentProgress(p as number, INTRO_HOLD_END, MORPH_END);
    return m.headingScale + (1 - m.headingScale) * t;
  });

  const copyTop = useTransform([scrollYProgress, metricsVersion], () => {
    const m = metricsRef.current;
    return m ? m.copyTop : 380;
  });

  const copyMaxW = useTransform([scrollYProgress, metricsVersion], () => {
    const m = metricsRef.current;
    return m ? m.copyMaxW : 540;
  });

  const copyOpacity = useTransform(scrollYProgress, (p) => {
    return 1 - segmentProgress(p, INTRO_HOLD_END, 0.19);
  });

  const copyY = useTransform(scrollYProgress, (p) => {
    return -16 * segmentProgress(p, INTRO_HOLD_END, 0.19);
  });

  const rightCaptionOpacity = useTransform(scrollYProgress, (p) =>
    segmentProgress(p, 0.18, MORPH_END),
  );
  const rightCaptionY = useTransform(scrollYProgress, (p) =>
    14 * (1 - segmentProgress(p, 0.18, MORPH_END)),
  );

  const dividerOpacity = useTransform(scrollYProgress, (p) =>
    segmentProgress(p, 0.195, 0.228),
  );
  const dividerScaleX = useTransform(scrollYProgress, (p) =>
    0.92 + 0.08 * segmentProgress(p, 0.195, 0.228),
  );

  const col1Opacity = useTransform(scrollYProgress, (p) => segmentProgress(p, 0.196, 0.218));
  const col1Y = useTransform(scrollYProgress, (p) => 32 * (1 - segmentProgress(p, 0.196, 0.218)));

  const col2Opacity = useTransform(scrollYProgress, (p) => segmentProgress(p, 0.201, 0.222));
  const col2Y = useTransform(scrollYProgress, (p) => 32 * (1 - segmentProgress(p, 0.201, 0.222)));

  const col3Opacity = useTransform(scrollYProgress, (p) => segmentProgress(p, 0.206, 0.226));
  const col3Y = useTransform(scrollYProgress, (p) => 32 * (1 - segmentProgress(p, 0.206, 0.226)));

  const col4Opacity = useTransform(scrollYProgress, (p) => segmentProgress(p, 0.211, MORPH_END));
  const col4Y = useTransform(scrollYProgress, (p) => 32 * (1 - segmentProgress(p, 0.211, MORPH_END)));

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setCanInteract(latest >= 0.21);
    if (latest < MORPH_END) {
      setActiveYear((prev) => (prev === 0 ? prev : 0));
      return;
    }
    const yearProgress = Math.min(1, Math.max(0, (latest - MORPH_END) / (1 - MORPH_END)));
    const next = Math.min(items.length - 1, Math.max(0, Math.floor(yearProgress * items.length)));
    setActiveYear((prev) => (prev === next ? prev : next));
  });

  const scrollToYear = useCallback(
    (index: number) => {
      setActiveYear(index);
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const absTop = window.scrollY + rect.top;
      const maxTravel = Math.max(0, track.offsetHeight - window.innerHeight);
      const zoneProgress = MORPH_END + ((index + 0.5) / items.length) * (1 - MORPH_END);
      window.scrollTo({
        top: Math.round(absTop + maxTravel * Math.min(0.98, zoneProgress)),
        behavior: 'smooth',
      });
    },
    [items.length],
  );

  const activeItem = items[activeYear] ?? items[0];
  const activeNum = yearNumber(activeYear);
  const activeTools = resolveYearTools(activeItem.tools);
  const activeDeliverables = [
    ...activeItem.deliverables,
    {
      label: 'PORTFOLIO OUTPUT',
      value: activeItem.portfolioMilestone?.value ?? `${activeItem.title} Repository`,
      subtitle:
        activeItem.portfolioMilestone?.subtitle ??
        'Documented production repository verified in live code reviews.',
    },
  ];

  return (
    <section
      id="four-year-curriculum"
      className="four-year-curriculum relative w-full bg-[#0A0A0A]"
      aria-labelledby="four-year-curriculum-heading"
    >
      <div ref={trackRef} className="relative h-[520vh] w-full bg-[#0A0A0A]">
        <div ref={stageRef} className="sticky top-0 h-screen w-full overflow-hidden bg-[#0A0A0A]">
          {/* Centered Supporting Copy for Intro State (fades out on morph) */}
          <motion.div
            ref={copyMeasureRef}
            aria-hidden={!canInteract ? undefined : true}
            style={{ top: copyTop, maxWidth: copyMaxW, opacity: copyOpacity, y: copyY }}
            className="pointer-events-none absolute left-1/2 z-20 w-full -translate-x-1/2 px-4 text-center text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:text-xl"
          >
            Build, test, and ship real-world software systems every semester. Progress from core
            programming foundations to production-grade cloud architecture.
          </motion.div>

          <div className="relative z-20 flex h-screen w-full flex-col">
            {/* Section Header Band */}
            <header className="relative z-30 shrink-0 px-5 pt-4 pb-3 lg:flex lg:items-end lg:justify-between lg:gap-8 lg:px-8 lg:pt-20 lg:pb-4 xl:px-10 xl:pt-22 xl:pb-5 2xl:px-12 2xl:pt-24 2xl:pb-6">
              <div>
                <div ref={eyebrowAnchorRef} className="mb-1 w-fit lg:mb-2">
                  <motion.div
                    style={{
                      x: eyebrowX,
                      y: eyebrowY,
                      scale: eyebrowScale,
                      transformOrigin: 'center center',
                    }}
                    className="flex w-fit max-w-full items-center gap-2 text-[10px] leading-snug font-semibold tracking-[0.18em] text-[#888888] uppercase sm:tracking-[0.2em] sm:whitespace-nowrap lg:text-xs"
                  >
                    <span
                      className="inline-block h-1.5 w-1.5 shrink-0 bg-[#C8FF00]"
                      aria-hidden="true"
                    />
                    <span>{programLabel} / 4-YEAR CURRICULUM</span>
                  </motion.div>
                </div>
                <div ref={headingAnchorRef} className="w-fit max-w-full">
                  <motion.h2
                    id="four-year-curriculum-heading"
                    style={{
                      x: headingX,
                      y: headingY,
                      scale: headingScale,
                      transformOrigin: 'center center',
                    }}
                    className="w-fit text-xl leading-tight font-extrabold tracking-tight text-white sm:text-2xl sm:whitespace-nowrap lg:text-3xl xl:text-4xl 2xl:text-[2.65rem]"
                  >
                    Four Years. <span className="text-[#C8FF00]">Structured to Ship.</span>
                  </motion.h2>
                </div>
              </div>
              <motion.div
                style={{ opacity: rightCaptionOpacity, y: rightCaptionY }}
                className="hidden max-w-md text-right text-sm text-zinc-400 lg:block xl:text-base"
              >
                Build, test, and ship real-world software systems every semester.
              </motion.div>
            </header>

            <motion.div
              aria-hidden="true"
              style={{ opacity: dividerOpacity, scaleX: dividerScaleX }}
              className="h-px w-full shrink-0 origin-center bg-white/10"
            />

            {/* Main 4-Column Curriculum Area */}
            <div
              className={`flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-12 ${
                canInteract ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {/* Mobile top year selector (lg switches to static left Column 1) */}
              <motion.nav
                style={{ opacity: col1Opacity, y: col1Y }}
                className="flex shrink-0 items-center justify-between border-b border-zinc-800/80 px-5 py-2.5 lg:hidden"
                aria-label="Curriculum years"
              >
              <span className="text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
                YEARS
              </span>
              <div className="flex items-center gap-2">
                {items.map((navItem, navIdx) => {
                  const isActive = navIdx === activeYear;
                  return (
                    <button
                      key={navItem.id}
                      type="button"
                      onClick={() => scrollToYear(navIdx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={
                        isActive
                          ? 'border-b-2 border-[#D9FF00] px-2 py-0.5 text-xs font-extrabold text-[#D9FF00] tabular-nums'
                          : 'px-2 py-0.5 text-xs font-semibold text-zinc-400 tabular-nums transition-colors hover:text-zinc-200'
                      }
                    >
                      {yearNumber(navIdx)}
                    </button>
                  );
                })}
              </div>
            </motion.nav>

              {/* Column 1: Active Year & 4-line Summary */}
              <motion.aside
                style={{ opacity: col1Opacity, y: col1Y }}
                className="hidden h-full flex-col justify-start border-r border-zinc-800/80 px-8 pt-5 pb-5 lg:col-span-3 lg:flex xl:px-10 xl:pt-6 xl:pb-6 2xl:px-12 2xl:pt-10 2xl:pb-12"
                aria-label="Active curriculum year summary"
              >
                <div className="shrink-0 lg:min-h-[152px] xl:min-h-[160px] 2xl:min-h-[196px]">
                  <div className="mb-2 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase xl:text-sm">
                    YEARS
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeItem.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="mb-2 text-[1.95rem] leading-[1.05] font-extrabold tracking-tight xl:text-[2.25rem] 2xl:text-[2.9rem]"
                    >
                      <span className="text-white">Year</span>{' '}
                      <span className="text-[#D9FF00] tabular-nums">{activeNum}</span>
                    </motion.div>
                  </AnimatePresence>
                  <div className="text-sm leading-relaxed text-zinc-400 2xl:text-base">
                    Progressive engineering track.
                  </div>
                </div>
                <div className="lg:mt-5 xl:mt-6 2xl:mt-10">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeItem.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                      className="relative"
                    >
                      <span
                        className="absolute top-0.5 bottom-0.5 -left-8 w-[3px] bg-[#D9FF00] xl:-left-10 xl:w-1 2xl:-left-12"
                        aria-hidden="true"
                      />
                      <div className="text-sm leading-relaxed text-zinc-400 xl:text-[15px] 2xl:text-base">
                        {formatYearSummary(activeItem)}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.aside>

              {/* Right-Side Dynamic Content Stage (Columns 2, 3, 4) */}
              <div className="min-h-0 flex-1 overflow-hidden lg:col-span-9 lg:h-full">
                <article
                  id={`program-year-${activeNum}`}
                  className="flex h-full flex-col justify-between overflow-y-auto px-5 py-3 sm:px-8 sm:py-6 lg:grid lg:grid-cols-9 lg:overflow-hidden lg:p-0"
                >
                  {/* Column 2: CLASS + Year Header at top, Semesters aligned straight across */}
                  <motion.div
                    style={{ opacity: col2Opacity, y: col2Y }}
                    className="flex flex-col justify-start lg:col-span-4 lg:h-full lg:border-r lg:border-zinc-800/80 lg:px-8 lg:pt-5 lg:pb-5 xl:px-10 xl:pt-6 xl:pb-6 2xl:px-12 2xl:pt-10 2xl:pb-12"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`col2-${activeItem.id}`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.24, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="shrink-0 lg:min-h-[152px] xl:min-h-[160px] 2xl:min-h-[196px]">
                          <div className="mb-1 text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase sm:mb-2 sm:text-xs xl:text-sm">
                            CLASS
                          </div>
                          <h3 className="mb-1.5 flex items-baseline gap-2.5 !text-2xl !leading-[1.05] !font-extrabold !tracking-tight sm:mb-2 sm:!text-4xl lg:!text-[1.95rem] xl:!text-[2.25rem] 2xl:!text-[2.9rem]">
                            <span
                              className="shrink-0 whitespace-nowrap text-[#D9FF00] tabular-nums"
                              aria-hidden="true"
                            >
                              {activeNum}
                            </span>
                            <span className="text-white">{activeItem.title}</span>
                          </h3>
                          <div className="mb-3 text-xs leading-relaxed text-zinc-400 sm:mb-4 lg:mb-0 lg:text-sm 2xl:text-base">
                            {activeItem.description}
                          </div>
                        </div>

                        <div className="space-y-3 sm:space-y-4 lg:mt-5 lg:space-y-4 xl:mt-6 xl:space-y-4 2xl:mt-10 2xl:space-y-7">
                          {activeItem.modules.map((mod) => (
                            <section key={mod.semester}>
                              <div className="mb-0.5 text-[10px] font-bold tracking-[0.16em] text-[#D9FF00] uppercase sm:mb-1 sm:text-xs xl:text-[13px] 2xl:text-sm">
                                {mod.semester}
                              </div>
                              <h4 className="mb-0.5 !text-sm !leading-snug !font-bold text-white sm:mb-1 sm:!text-xl xl:!text-[1.2rem] 2xl:!text-2xl">
                                {mod.title}
                              </h4>
                              <div className="mb-2 text-xs leading-snug text-zinc-400 sm:mb-2 lg:text-[13px] xl:text-[14px] 2xl:mb-3.5 2xl:leading-relaxed">
                                {mod.outcome}
                              </div>
                              <ul className="flex flex-wrap gap-1.5 sm:gap-1.5" aria-label="Topics">
                                {mod.tags.map((tag) => (
                                  <li
                                    key={tag}
                                    className="rounded-full border border-zinc-800 bg-[#121215] px-2.5 py-0.5 text-[10px] text-zinc-300 sm:px-3 sm:py-0.5 sm:text-xs xl:text-[13px] 2xl:px-3.5 2xl:py-1 2xl:text-sm"
                                  >
                                    {tag}
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}

                          <section className="hidden lg:block">
                            <div className="mb-0.5 text-[10px] font-bold tracking-[0.16em] text-[#D9FF00] uppercase lg:text-xs xl:text-[13px] 2xl:text-sm">
                              ENGINEERING WORKFLOW
                            </div>
                            <h4 className="mb-0.5 !text-sm !leading-snug !font-bold text-white lg:!text-[1.1rem] xl:!text-[1.2rem] 2xl:!text-2xl">
                              Studio &amp; Review Cadence
                            </h4>
                            <div className="text-xs leading-snug text-zinc-400 lg:text-[13px] xl:text-[14px] 2xl:leading-relaxed">
                              {activeItem.workflowNote ??
                                activeItem.coreOutcome ??
                                activeItem.description}
                            </div>
                          </section>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>

                  {/* Column 3: PRACTICAL Header at top, 4 Deliverables stretched vertically */}
                  <motion.div
                    style={{ opacity: col3Opacity, y: col3Y }}
                    className="mt-3 lg:col-span-3 lg:mt-0 lg:flex lg:h-full lg:flex-col lg:justify-start lg:border-r lg:border-zinc-800/80 lg:px-8 lg:pt-5 lg:pb-5 xl:px-10 xl:pt-6 xl:pb-6 2xl:px-12 2xl:pt-10 2xl:pb-12"
                  >
                    <div className="hidden shrink-0 lg:block lg:min-h-[152px] xl:min-h-[160px] 2xl:min-h-[196px]">
                      <div className="mb-2 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase xl:text-sm">
                        PRACTICAL
                      </div>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`col3-head-${activeItem.id}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22, delay: 0.11, ease: [0.22, 1, 0.36, 1] }}
                          className="mb-2 text-[1.95rem] leading-[1.05] font-extrabold tracking-tight xl:text-[2.25rem] 2xl:text-[2.9rem]"
                        >
                          <span className="text-[#D9FF00]">P</span>
                          <span className="text-white">ractical</span>
                        </motion.div>
                      </AnimatePresence>
                      <div className="max-w-[260px] text-sm leading-relaxed text-zinc-400 2xl:text-base">
                        Applied engineering &amp; production builds.
                      </div>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`col3-${activeItem.id}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.24, delay: 0.11, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-3 gap-3 lg:mt-5 lg:flex lg:flex-col lg:gap-0 lg:space-y-4 xl:mt-6 xl:space-y-5 2xl:mt-10 2xl:space-y-7"
                      >
                        {activeDeliverables.map((metric, metricIdx) => (
                          <div
                            key={metric.label}
                            className={metricIdx === 3 ? 'hidden lg:block' : undefined}
                          >
                            <div className="mb-0.5 min-h-[24px] text-[9px] leading-tight font-semibold tracking-[0.14em] text-zinc-500 uppercase sm:mb-1 sm:min-h-0 sm:text-xs sm:tracking-[0.18em] xl:text-sm">
                              {metric.label}
                            </div>
                            <div className="text-xs leading-snug font-bold text-white sm:text-base lg:text-lg xl:text-[1.12rem] 2xl:text-2xl">
                              {metric.value}
                            </div>
                            <div className="mt-0.5 hidden text-[13px] leading-snug text-zinc-400 lg:block xl:text-[14px] 2xl:text-[15px]">
                              {metric.subtitle}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>

                  {/* Column 4: TOOLS Header at top, Colored Tools & Stack staggered per column */}
                  <motion.div
                    style={{ opacity: col4Opacity, y: col4Y }}
                    className="mt-3 lg:col-span-2 lg:mt-0 lg:flex lg:h-full lg:flex-col lg:justify-start lg:px-5 lg:pt-5 lg:pb-5 xl:px-7 xl:pt-6 xl:pb-6 2xl:px-9 2xl:pt-10 2xl:pb-12"
                  >
                    <div className="hidden shrink-0 lg:block lg:min-h-[152px] xl:min-h-[160px] 2xl:min-h-[196px]">
                      <div className="mb-2 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase xl:text-sm">
                        TOOLS
                      </div>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`col4-head-${activeItem.id}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                          className="mb-2 text-[1.95rem] leading-[1.05] font-extrabold tracking-tight whitespace-nowrap xl:text-[2.25rem] 2xl:text-[2.85rem]"
                        >
                          <span className="text-[#D9FF00] tabular-nums">
                            {String(activeTools.length).padStart(2, '0')}
                          </span>{' '}
                          <span className="text-white">Tools</span>
                        </motion.div>
                      </AnimatePresence>
                      <div className="text-sm leading-relaxed text-zinc-400 2xl:text-base">
                        Core production stack.
                      </div>
                    </div>

                    <div className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase lg:hidden">
                      TOOLS &amp; STACK
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.ul
                        key={`col4-${activeItem.id}`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.24, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-3 gap-x-3 gap-y-2 lg:mt-5 lg:block lg:space-y-3 xl:mt-6 xl:space-y-3.5 2xl:mt-10 2xl:space-y-4.5"
                        aria-label="Tools and stack"
                      >
                        {activeTools.map((tool, toolIdx) => {
                          const meta = toolIconMap[tool.id];
                          const ToolIcon = meta.Icon;
                          return (
                            <motion.li
                              key={`${tool.id}-${toolIdx}`}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.18,
                                delay: 0.16 + toolIdx * 0.022,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`items-center gap-2 lg:gap-3 ${
                                toolIdx >= 6 ? 'hidden lg:flex' : 'flex min-w-0'
                              }`}
                            >
                              <span
                                className="flex h-6 w-6 shrink-0 items-center justify-center lg:h-7 lg:w-7 xl:h-8 xl:w-8"
                                style={{ color: meta.color }}
                                aria-hidden="true"
                              >
                                <ToolIcon size={25} focusable="false" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[11px] leading-tight font-bold text-white lg:text-[15px] xl:text-base 2xl:text-lg">
                                  {tool.name}
                                </span>
                                <span className="hidden text-[11px] text-zinc-400 lg:mt-0.5 lg:block xl:text-[13px]">
                                  {tool.role}
                                </span>
                              </span>
                            </motion.li>
                          );
                        })}
                      </motion.ul>
                    </AnimatePresence>
                  </motion.div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
