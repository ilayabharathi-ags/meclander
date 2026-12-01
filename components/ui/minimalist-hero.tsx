"use client";

import { sitePath } from '@/lib/site-path';
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { cn } from "@/lib/utils";
import "./minimalist-hero.css";

interface MinimalistHeroProps {
  mainText: string;
  readMoreLink: string;
  imageSrc: string;
  imageAlt: string;
  overlayText: { part1: string; part2: string };
  className?: string;
}

export function MinimalistHero({ mainText, readMoreLink, imageSrc, imageAlt, overlayText, className }: MinimalistHeroProps) {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  return (
    <section className={cn("minimalist-campus-hero", className)} aria-labelledby="minimalist-campus-title">
      <div className="minimalist-campus-grid">
        <motion.div className="minimalist-campus-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
          <h2 id="minimalist-campus-title">{overlayText.part1}<br /><span>{overlayText.part2}</span><Asterisk aria-hidden="true" /></h2>
          <p>{mainText}</p>
          <a className="mec-hero-apply" href={sitePath(readMoreLink)}>Explore MEC <ArrowUpRight aria-hidden="true" /></a>
        </motion.div>
        <motion.div className="minimalist-campus-art" initial={reduced ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .1 }}>
          <div className="minimalist-campus-circle" aria-hidden="true" />
          <span className="minimalist-campus-orbit" aria-hidden="true" />
          <div className="minimalist-campus-portrait">
            <Image unoptimized priority src={failed ? sitePath("/hero-poster.webp") : imageSrc} alt={imageAlt} fill style={{ objectFit: failed ? "cover" : "contain", objectPosition: "center bottom" }} sizes="(min-width: 768px) 45vw, 80vw" onError={() => setFailed(true)} />
          </div>
          <span className="minimalist-campus-sticker">Room to<br /><em>be you.</em></span>
        </motion.div>
      </div>
    </section>
  );
}
