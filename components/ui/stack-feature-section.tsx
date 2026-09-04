"use client";

import { ArrowRight, Bot } from "lucide-react";
import {
  FaAws,
  FaDocker,
  FaGithub,
  FaJava,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiFastapi,
  SiGit,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiPytorch,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";

const iconConfigs = [
  { Icon: FaReact, color: "#61DAFB", label: "React" },
  { Icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
  { Icon: SiNextdotjs, color: "#111111", label: "Next.js" },
  { Icon: FaNodeJs, color: "#339933", label: "Node.js" },
  { Icon: FaPython, color: "#3776AB", label: "Python" },
  { Icon: FaJava, color: "#E76F00", label: "Java" },
  { Icon: SiFastapi, color: "#009688", label: "FastAPI" },
  { Icon: SiPostgresql, color: "#4169E1", label: "PostgreSQL" },
  { Icon: SiMongodb, color: "#47A248", label: "MongoDB" },
  { Icon: FaAws, color: "#FF9900", label: "AWS" },
  { Icon: FaDocker, color: "#2496ED", label: "Docker" },
  { Icon: FaGithub, color: "#181717", label: "GitHub" },
  { Icon: SiGit, color: "#F05032", label: "Git" },
  { Icon: SiTensorflow, color: "#FF6F00", label: "TensorFlow" },
  { Icon: SiPytorch, color: "#EE4C2C", label: "PyTorch" },
];

export default function StackFeatureSection() {
  const orbitCount = 3;
  const iconsPerOrbit = Math.ceil(iconConfigs.length / orbitCount);

  return (
    <section className="bg-white px-[var(--mec-page-gutter)] pb-24 font-sans">
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
        <div className="relative z-20 w-full px-8 py-16 md:w-[52%] md:px-14 lg:px-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">AI-native engineering stack</p>
          <h2 className="max-w-2xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-neutral-950 md:text-6xl">Build your idea with tools that ship.</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">Learn the modern web, cloud, data and AI technologies used to turn an ambitious idea into a production-ready product.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#apply" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800">Apply now <ArrowRight className="size-4" /></a>
            <a href="#brochure" className="inline-flex min-h-12 items-center rounded-lg border border-neutral-300 bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100">View curriculum</a>
          </div>
        </div>

        <div className="absolute inset-y-0 right-0 hidden w-[52%] items-center overflow-hidden md:flex">
          <div className="relative flex size-[48rem] translate-x-[36%] items-center justify-center">
            <div className="relative z-10 grid size-24 place-items-center rounded-full border border-neutral-200 bg-white shadow-xl">
              <Bot className="size-12 text-violet-600" />
            </div>

            {Array.from({ length: orbitCount }).map((_, orbitIndex) => {
              const size = 19 + orbitIndex * 10;
              const orbitIcons = iconConfigs.slice(orbitIndex * iconsPerOrbit, orbitIndex * iconsPerOrbit + iconsPerOrbit);
              return (
                <div
                  key={orbitIndex}
                  className="absolute animate-spin rounded-full border-2 border-dotted border-neutral-300"
                  style={{ width: `${size}rem`, height: `${size}rem`, animationDuration: `${18 + orbitIndex * 9}s` }}
                >
                  {orbitIcons.map(({ Icon, color, label }, iconIndex) => {
                    const angle = (iconIndex * 2 * Math.PI) / orbitIcons.length;
                    const x = 50 + 50 * Math.cos(angle);
                    const y = 50 + 50 * Math.sin(angle);
                    return (
                      <div key={label} title={label} className="absolute grid size-12 place-items-center rounded-full border border-neutral-200 bg-white shadow-md" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}>
                        <Icon className="size-7" style={{ color }} aria-label={label} />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-[45%] hidden w-44 bg-gradient-to-r from-neutral-50 to-transparent md:block" />
      </div>
    </section>
  );
}
