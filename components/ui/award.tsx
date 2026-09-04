"use client";

import type React from "react";
import { Award, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AwardsComponentProps {
  variant?: "stamp" | "award" | "certificate" | "badge" | "sticker" | "id-card";
  title: string;
  subtitle?: string;
  description?: string;
  date?: string;
  recipient?: string;
  level?: "bronze" | "silver" | "gold" | "platinum";
  className?: string;
  showIcon?: boolean;
  customIcon?: React.ReactNode;
}

const levelColors = {
  bronze: "from-amber-600 to-amber-800",
  silver: "from-gray-400 to-gray-600",
  gold: "from-yellow-400 to-yellow-600",
  platinum: "from-slate-300 to-slate-500",
};

export function Awards({ variant = "award", title, subtitle, description, date, recipient, level = "gold", className, showIcon = true, customIcon }: AwardsComponentProps) {
  if (variant === "stamp") {
    const radius = 96;
    const teeth = 40;
    let serratedPath = "";

    for (let index = 0; index < teeth; index += 1) {
      const angle = (index / teeth) * 2 * Math.PI;
      const pointRadius = index % 2 === 0 ? radius : radius - 8;
      const x = Math.cos(angle) * pointRadius + radius;
      const y = Math.sin(angle) * pointRadius + radius;
      serratedPath += `${index === 0 ? "M" : " L"} ${x} ${y}`;
    }

    return (
      <div className={cn("relative mx-auto flex h-48 w-48 items-center justify-center", className)}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 192 192" aria-hidden="true">
          <defs>
            <path id="stamp-top-curve" d="M 41 96 A 55 55 0 0 1 151 96" fill="none" />
            <path id="stamp-bottom-curve" d="M 36 96 A 60 60 0 0 1 156 96" fill="none" transform="rotate(180 96 96)" />
          </defs>
          <path d={`${serratedPath} Z`} className="fill-white stroke-black" strokeWidth="0.8" />
          <circle cx="96" cy="96" r="78" className="fill-white stroke-black" strokeWidth="0.8" />
          <text className="fill-black text-xl font-bold">
            <textPath href="#stamp-top-curve" startOffset="50%" textAnchor="middle">{title}</textPath>
          </text>
          <text className="fill-black text-[10px] tracking-wider">
            <textPath href="#stamp-bottom-curve" startOffset="50%" textAnchor="middle">{subtitle}</textPath>
          </text>
        </svg>
        <div className="relative z-10 text-center">
          {showIcon && (customIcon ?? <Star className="mx-auto h-7 w-7 fill-[var(--lime)] text-[var(--lime)]" />)}
          {recipient && <div className="mt-2 text-sm font-medium">{recipient}</div>}
          {date && <div className="text-[10px] italic">{date}</div>}
        </div>
      </div>
    );
  }

  if (variant === "award") {
    const LaurelBranch = ({ mirrored = false }: { mirrored?: boolean }) => (
      <svg className={cn("h-[390px] w-[170px] text-black sm:h-[480px] sm:w-[210px]", mirrored && "-scale-x-100")} viewBox="0 0 210 500" fill="currentColor" aria-hidden="true">
        <path d="M175 470C92 430 43 346 48 244C51 164 91 91 151 38" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="151" cy="52" rx="16" ry="37" transform="rotate(30 151 52)" />
        <ellipse cx="119" cy="78" rx="16" ry="38" transform="rotate(-12 119 78)" />
        <ellipse cx="153" cy="104" rx="16" ry="39" transform="rotate(58 153 104)" />
        <ellipse cx="91" cy="126" rx="17" ry="39" transform="rotate(-8 91 126)" />
        <ellipse cx="129" cy="150" rx="17" ry="40" transform="rotate(58 129 150)" />
        <ellipse cx="68" cy="181" rx="17" ry="40" transform="rotate(-3 68 181)" />
        <ellipse cx="108" cy="204" rx="17" ry="40" transform="rotate(52 108 204)" />
        <ellipse cx="53" cy="245" rx="17" ry="41" transform="rotate(-8 53 245)" />
        <ellipse cx="91" cy="265" rx="17" ry="41" transform="rotate(39 91 265)" />
        <ellipse cx="59" cy="323" rx="18" ry="42" transform="rotate(-28 59 323)" />
        <ellipse cx="98" cy="329" rx="18" ry="42" transform="rotate(25 98 329)" />
        <ellipse cx="86" cy="391" rx="18" ry="44" transform="rotate(-48 86 391)" />
        <ellipse cx="127" cy="391" rx="18" ry="43" transform="rotate(15 127 391)" />
        <ellipse cx="133" cy="449" rx="18" ry="45" transform="rotate(-68 133 449)" />
      </svg>
    );
    return (
      <div className={cn("mx-auto grid w-full max-w-[820px] grid-cols-[110px_minmax(0,1fr)_110px] items-center justify-center sm:grid-cols-[190px_minmax(280px,360px)_190px]", className)}>
        <div className="flex justify-end overflow-hidden"><LaurelBranch /></div>
        <div className="z-10 px-2 text-center">
          <div className={cn("mb-5 inline-block rounded-xl bg-gradient-to-r px-7 py-2 text-xl font-normal text-white sm:text-2xl", levelColors[level])}>{level.toUpperCase()}</div>
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">{title}</h2>
          <div className="mx-auto my-5 h-[2px] w-full max-w-[320px] bg-black" />
          {subtitle && <p className="mx-auto max-w-[320px] text-xl font-normal leading-snug sm:text-2xl">{subtitle}</p>}
          {recipient && <p className="mt-9 text-lg italic text-neutral-500 sm:text-xl">{recipient}</p>}
          {date && <p className="mt-2 text-2xl font-bold sm:text-3xl">{date}</p>}
          {description && <p className="mt-4 text-sm text-neutral-500">{description}</p>}
        </div>
        <div className="flex justify-start overflow-hidden"><LaurelBranch mirrored /></div>
      </div>
    );
  }

  return (
    <div className={cn("mx-auto flex max-w-md items-center gap-5 rounded-xl border bg-white p-6", className)}>
      {showIcon && (customIcon ?? <Star className="h-12 w-12 fill-[var(--lime)] text-[var(--lime)]" />)}
      <div><h2 className="text-2xl font-bold">{title}</h2>{subtitle && <p className="text-neutral-500">{subtitle}</p>}{recipient && <p className="mt-2 text-sm">{recipient}</p>}{date && <p className="text-sm font-semibold">{date}</p>}</div>
    </div>
  );
}

export default function AwardDemo() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-white px-3 py-16 sm:px-[var(--mec-page-gutter)]">
      <Awards variant="award" title="WINNER" subtitle="A Design Award & Competition" recipient="Ali Imam" date="June 2025" level="gold" />
    </section>
  );
}
