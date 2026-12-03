"use client";
import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LOGOS } from "@/components/ui/logo-clouds-utils/logos";

export type LogoEntry = {
  icon: React.ReactNode;
  name?: string;
  id?: string;
};

export type LogoCloudSwapProps = {
  logos?: LogoEntry[];
  title?: string;
  subtitle?: string;
  className?: string;
};

const DEFAULT_LOGOS: LogoEntry[] = LOGOS.map((l) => ({
  icon: (
    <l.Icon className="h-8 w-8" style={{ color: l.color }} aria-hidden="true" />
  ),
  name: l.name,
  id: l.name,
}));

const WIPE_DURATION = 0.92;
const WIPE_STAGGER = 0.11;
const WIPE_TIMES = [0, 0.4, 1];

export function SkillLogoGrid({ logos }: { logos: LogoEntry[] }) {
  const reduceMotion = useReducedMotion();
  const repeatDelay = 3.2 + Math.max(0, logos.length - 1) * WIPE_STAGGER;

  return (
    <ul className="mx-auto flex w-full max-w-[90rem] list-none flex-wrap justify-center gap-y-6 p-0 md:gap-y-8" aria-label="Technical skills">
      {logos.map(({ icon, name, id }, index) => (
        <li key={id ?? name} className="min-w-0 basis-1/3 px-2 text-center text-xs font-medium leading-snug text-neutral-600 sm:basis-1/6 sm:text-sm lg:basis-1/8">
          <motion.div
            className="flex min-w-0 flex-col items-center gap-2"
            animate={reduceMotion ? undefined : {
              clipPath: ["inset(0 0% 0 0)", "inset(0 100% 0 0)", "inset(0 0% 0 0)"],
              filter: ["blur(0px)", "blur(8px)", "blur(0px)"],
              opacity: [1, 0.2, 1],
            }}
            transition={{
              delay: 3.2 + index * WIPE_STAGGER,
              duration: WIPE_DURATION,
              times: WIPE_TIMES,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay,
            }}
            whileHover={reduceMotion ? undefined : { scale: 1.07, transition: { duration: 0.2 } }}
          >
            {icon}
            <span>{name}</span>
          </motion.div>
        </li>
      ))}
    </ul>
  );
}

function LogoItem({ logo }: { logo: LogoEntry }) {
  return (
    <div
      className="flex w-18 shrink-0 cursor-default flex-col items-center gap-2 sm:w-22.5"
    >
      <span className="flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10">
        {logo.icon}
      </span>
      {logo.name && (
        <span className="select-none whitespace-nowrap text-[10px] font-medium tracking-wide text-muted-foreground sm:text-[11px]">
          {logo.name}
        </span>
      )}
    </div>
  );
}

export default function LogoCloudSwap({
  logos = DEFAULT_LOGOS,
  title = "Trusted by the best companies",
  subtitle = "The world's most ambitious teams build with our platform.",
  className,
}: LogoCloudSwapProps) {
  return (
    <section
      className={cn("w-full bg-background px-4 py-12 sm:py-16", className)}
    >
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-neutral-950 md:text-6xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">{subtitle}</p>
        )}
      </header>

      <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-3 items-start justify-items-center gap-x-4 gap-y-8 md:grid-cols-6 md:gap-8">
          {logos.map((logo, i) => (
            <LogoItem
              key={logo.id ?? i}
              logo={logo}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
