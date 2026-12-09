"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { sitePath } from "@/lib/site-path";

const SECTIONS = [
  { num: "01", id: "about-institution", label: "Institution" },
  { num: "02", id: "vision-mission", label: "Vision & Mission" },
  { num: "03", id: "leadership-management", label: "Leadership" },
  { num: "04", id: "history-milestones", label: "History" },
  { num: "05", id: "infrastructure-facilities", label: "Infrastructure" },
  { num: "06", id: "academic-excellence", label: "Academics" },
  { num: "07", id: "achievements-accreditations", label: "Accreditations" },
  { num: "08", id: "campus-life", label: "Campus Life" },
];

const CREDENTIALS = [
  { label: "TNEA Counselling", value: "Code 1203" },
  { label: "Academic Affiliation", value: "Anna University" },
  { label: "Regulatory Approval", value: "AICTE Approved" },
  { label: "Location", value: "Tambaram Road, Chennai 602105" },
];

/**
 * Section 01 · About the Institution: full-bleed kinetic hero with scroll parallax and 01–08 jump index.
 */
export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowVideo(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 0.9], [0.58, 0.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={heroRef}
      id="about-institution"
      aria-labelledby="about-title"
      className="ab-hero-stage relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-black px-[var(--mec-page-gutter)] text-[#f5f5f2]"
    >
      {/* Parallax Background Film + Poster Fallback */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
        style={reducedMotion ? undefined : { scale: mediaScale, opacity: mediaOpacity }}
      >
        <Image
          unoptimized
          src={sitePath("/hero-poster.webp")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
        {allowVideo ? (
          <video
            src={sitePath("/hero-background.webm")}
            poster={sitePath("/hero-poster.webp")}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 size-full object-cover object-center opacity-75"
          />
        ) : null}
      </motion.div>

      {/* Atmospheric Dark Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 62% at 50% 42%, rgb(0 0 0 / 28%) 0%, rgb(0 0 0 / 58%) 62%, #000 100%), linear-gradient(180deg, rgb(0 0 0 / 55%) 0%, rgb(0 0 0 / 24%) 38%, rgb(0 0 0 / 82%) 78%, #000 100%)",
        }}
      />

      {/* Main Kinetic Editorial Copy */}
      <motion.div
        style={reducedMotion ? undefined : { y: contentY }}
        className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center pt-16 pb-10 md:pt-24"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[rgb(198_255_53/32%)] bg-[#10150d]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--lime)]">
            <span className="size-2 rounded-full bg-[var(--lime)]" aria-hidden="true" />
            01 · About The Institution
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#cbd2c4]">
            <ShieldCheck className="size-4 text-[var(--lime)]" aria-hidden="true" />
            TNEA Code 1203
          </span>
        </motion.div>

        <motion.h1
          id="about-title"
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: reducedMotion ? 0 : 0.08, ease }}
          className="max-w-5xl text-balance text-white"
        >
          Engineering education{" "}
          <span className="text-[var(--lime)]">built around making.</span>
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.16, ease }}
          className="mt-6 max-w-[58ch] text-left text-lg leading-relaxed text-[#d7ddd1] text-pretty md:text-xl"
        >
          Located on Tambaram Road in Vellarai, Chennai, Madras Engineering College is an Anna University affiliated and AICTE approved institution where students connect computing theory with studio builds, AI tooling, and industry mentorship from semester one.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.24, ease }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/programs"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--lime)] px-7 py-3 text-[15px] font-semibold !text-[#10120d] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lime)]"
          >
            Explore 06 Degree Tracks
            <ArrowUpRight className="size-4 !text-[#10120d]" aria-hidden="true" />
          </Link>
          <a
            href="#vision-mission"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#3a4234] bg-[#0d110a]/80 px-6 py-3 text-[15px] font-semibold text-[#f5f5f2] transition-colors duration-150 hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lime)]"
          >
            Scroll our story
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.dl
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.32, ease }}
          className="mt-12 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/15 pt-7 sm:grid-cols-4"
        >
          {CREDENTIALS.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a7b09f]">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-white tabular-nums md:text-lg">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Bottom Chapter Anchor Navigator (01 – 08) */}
      <nav
        aria-label="About page sections"
        className="mx-auto w-full max-w-[1440px] border-t border-white/12 py-4"
      >
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#b4bdb0] transition-colors duration-150 hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)]"
              >
                <span className="text-[var(--lime)] tabular-nums">{s.num}</span>
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
