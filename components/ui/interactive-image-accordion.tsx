"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { routePath, sitePath } from "@/lib/site-path";

export type ImageAccordionItem = {
  id: number | string;
  number?: string;
  title: string;
  description?: string;
  imageUrl: string;
  alt?: string;
};

const defaultAccordionItems: ImageAccordionItem[] = [
  {
    id: 1,
    number: "01",
    title: "Industry Immersion",
    description:
      "Experience real companies, engineering teams and industry practices.",
    imageUrl: sitePath("/hero-poster.webp"),
  },
  {
    id: 2,
    number: "02",
    title: "Startup Immersion",
    description:
      "Interact with founders, explore business models and understand how startups are built.",
    imageUrl: sitePath("/images/learning-journey/year-2.jpg"),
  },
  {
    id: 3,
    number: "03",
    title: "Technology Immersion",
    description:
      "Explore emerging technologies through workshops, experiments and hands-on challenges.",
    imageUrl: sitePath("/images/learning-journey/year-1.jpg"),
  },
  {
    id: 4,
    number: "04",
    title: "Global Immersion",
    description:
      "Discover international academic environments and global perspectives.",
    imageUrl: sitePath("/images/learning-journey/year-3.jpg"),
  },
];

type AccordionStripProps = {
  item: ImageAccordionItem;
  isActive: boolean;
  onActivate: () => void;
};

function AccordionStrip({ item, isActive, onActivate }: AccordionStripProps) {
  return (
    <button
      type="button"
      aria-expanded={isActive}
      aria-label={`${item.number ? `${item.number} ` : ""}${item.title}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      className={`group relative h-[400px] shrink-0 overflow-hidden rounded-2xl border-0 text-left cursor-pointer transition-[width] duration-300 ease-in-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C8FF00] sm:h-[520px] lg:h-[600px] xl:h-[640px] ${
        isActive
          ? "w-[196px] sm:w-[380px] lg:w-[460px] xl:w-[510px]"
          : "w-[44px] sm:w-[64px] lg:w-[74px] xl:w-[82px]"
      }`}
    >
      <Image
        unoptimized
        fill
        sizes="(min-width: 1024px) 420px, 260px"
        src={item.imageUrl}
        alt={item.alt ?? item.title}
        className="object-cover object-center"
      />

      {/* Contrast Scrim */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${
          isActive
            ? "bg-gradient-to-t from-black/85 via-black/30 to-black/15"
            : "bg-black/55 group-hover:bg-black/40"
        }`}
      />

      {/* Caption */}
      <span
        className={`pointer-events-none absolute font-semibold whitespace-nowrap transition-[transform,opacity,bottom,left] duration-300 ease-in-out motion-reduce:transition-none ${
          isActive
            ? "bottom-4 left-3 right-3 flex items-center gap-2 text-xs text-white sm:bottom-6 sm:left-5 sm:right-5 sm:gap-2.5 sm:text-lg"
            : "bottom-20 left-1/2 -translate-x-1/2 -rotate-90 origin-center text-xs tracking-wide text-white/90 sm:bottom-24 sm:text-sm"
        }`}
      >
        {item.number ? (
          <span className="text-xs font-bold tracking-[0.14em] text-[#C8FF00] tabular-nums">
            {item.number}
          </span>
        ) : null}
        <span className="truncate">{item.title}</span>
      </span>
    </button>
  );
}

export type InteractiveImageAccordionProps = {
  id?: string;
  eyebrow?: string;
  heading?: React.ReactNode;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: ImageAccordionItem[];
  initialIndex?: number;
};

export function LandingAccordionItem({
  id = "mec-immersions",
  eyebrow = "IMMERSIONS AT MEC",
  heading = "Learning Beyond the Classroom.",
  description = "Experience the world of technology, entrepreneurship and innovation beyond textbooks and traditional classrooms.",
  ctaLabel,
  ctaHref,
  items = defaultAccordionItems,
  initialIndex = 0,
}: InteractiveImageAccordionProps) {
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(initialIndex, 0), items.length - 1),
  );

  const activeItem = items[activeIndex] ?? items[0];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mec-immersions w-full bg-black text-[#F5F5F2]"
    >
      <div className="mx-auto flex w-full max-w-[1560px] flex-col items-center justify-between gap-12 lg:flex-row lg:gap-14">
        {/* Left Side: Editorial Copy + Active Immersion Spotlight */}
        <div className="w-full text-left lg:w-[40%]">
          {eyebrow ? (
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-[#C8FF00] uppercase">
              {eyebrow}
            </p>
          ) : null}

          <h2 id={`${id}-heading`} className="mec-immersions-heading text-white text-balance">
            {heading}
          </h2>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#A1A1AA] text-pretty md:text-lg">
            {description}
          </p>

          {activeItem?.description ? (
            <div className="mt-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C8FF00] uppercase tabular-nums">
                {activeItem.number ? `${activeItem.number} — ` : ""}
                {activeItem.title}
              </p>
              <p className="mt-2.5 max-w-[44ch] text-base leading-relaxed text-[#E4E4E7] text-pretty md:text-lg">
                {activeItem.description}
              </p>
            </div>
          ) : null}

          {ctaLabel && ctaHref ? (
            <div className="mt-8">
              <Link
                href={routePath(ctaHref)}
                className="inline-flex min-h-11 items-center rounded-full bg-[#C8FF00] px-6 py-2.5 text-sm font-semibold !text-[#10120D] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C8FF00]"
              >
                {ctaLabel}
              </Link>
            </div>
          ) : null}
        </div>

        {/* Right Side: Interactive Horizontal Image Accordion */}
        <div className="flex w-full items-center justify-center lg:w-[60%] lg:justify-end">
          <div className="flex w-full max-w-full flex-row items-center justify-center gap-1.5 sm:gap-3 lg:justify-end">
            {items.map((item, index) => (
              <AccordionStrip
                key={item.id}
                item={item}
                isActive={index === activeIndex}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandingAccordionItem;
