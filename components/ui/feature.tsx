"use client";
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

import Image from "next/image";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { campusVideos } from "@/lib/campus-videos";
import { sitePath } from "@/lib/site-path";
import { placementOffers } from "@/lib/placement-offers";
import { placementLogos } from "@/lib/placement-logos";
const benefits = [
  { title: "Learn through projects", description: "Turn classroom concepts into working prototypes and practical solutions." },
  { title: "Build with AI", description: "Explore modern AI tools through hands-on engineering challenges." },
  { title: "Learn from industry", description: "Develop your ideas with feedback and real-world context." },
];

function Feature({ showAverageOffer = true, logoPanel, className = "" }: { showAverageOffer?: boolean; logoPanel?: React.ReactNode; className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) video.pause();
    else {
      try { playSiteVideo(video); } catch { setIsPlaying(false); }
    }
  };
  return (
    <section id="placement-program" className={`w-full scroll-mt-24 bg-card px-[var(--mec-page-gutter)] mec-section text-foreground ${className}`} aria-labelledby="platform-feature-heading">
      <header className="placement-program-header mx-auto mb-8 max-w-4xl text-center md:mb-10">
        <p className="home-section-label">Placements</p>
        <h2 id="platform-feature-heading">
          Placement <span className="home-heading-highlight">Program</span>
        </h2>
        <p className="home-section-description">
          Build industry-ready skills through real projects, mentorship, and hands-on engineering work.
        </p>
      </header>
      <div className={`grid grid-cols-1 items-start gap-8 gap-y-12 md:gap-y-8 xl:grid-cols-[minmax(0,1fr)_var(--video-frame-width)_minmax(0,1fr)] ${showAverageOffer || logoPanel ? "" : "xl:items-end"}`}>
        <div className="flex flex-col gap-5">
          <p className="max-w-md text-left text-muted-foreground">
            MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
          </p>
          <ul className="grid grid-cols-1 items-start gap-6">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex flex-row items-start gap-6">
                <Check className="mt-2 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <p>{benefit.title}</p>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
          {showAverageOffer ? (
            <p className="mt-3 flex w-full flex-wrap items-baseline justify-center gap-x-2 rounded-2xl bg-card px-4 py-6 text-center text-muted-foreground">
              Average <strong className="text-foreground">{placementOffers.average}</strong> offer
            </p>
          ) : (
            <dl aria-label="Placement statistics" className="mt-2 grid grid-cols-2 gap-2 sm:gap-3">
              {[
                { label: "Companies hiring", value: "100+" },
                { label: "Average offer", value: placementOffers.average },
                { label: "Highest offer", value: placementOffers.highest },
                { label: "Placement rate", value: "92%" },
              ].map(({ label, value }) => (
                <div key={label} className="flex min-w-0 flex-col-reverse justify-end gap-2 rounded-2xl border border-border bg-card px-3 py-4 sm:px-4">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="tabular-nums text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div ref={frameRef} data-mec-video-surface="true" className="mec-video-frame relative mx-auto overflow-hidden rounded-3xl bg-black">
          {!hasStarted && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={campusVideos[0].poster}
              srcSet={`${sitePath('/images/campus-media/student-life-one-380.webp')} 380w, ${sitePath('/images/campus-media/student-life-one-420.webp')} 420w, ${campusVideos[0].poster} 608w`}
              sizes="(max-width: 767px) 224px, 320px"
              alt=""
              aria-hidden="true"
              width={414}
              height={736}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          )}
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            src={campusVideos[0].video}
            onPlay={() => {
              setHasStarted(true);
              setIsPlaying(true);
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            playsInline
            preload="none"
            aria-label="Student Life at MEC"
          >
            <track kind="captions" />
          </video>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause Student Life video" : "Play Student Life video"}
            className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {!isPlaying && (
              <VideoPlayGlyph />
            )}
          </button>
          {!isPlaying && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-6 pt-16">
              <div className="flex items-center gap-3">
                <Image
                  src={sitePath("/images/feature-avatar.webp")}
                  alt="Sample student profile"
                  width={48}
                  height={48}
                  unoptimized
                  loading="lazy"
                  className="size-12 shrink-0 rounded-full object-cover"
                />
                <div>
                  <p className="text-white">Arjun Kumar</p>
                  <p className="mt-1 text-white/75">Software Engineering Intern</p>
                </div>
              </div>
            </div>
          )}
          <VideoFullscreenControl containerRef={frameRef} videoRef={videoRef} playing={isPlaying} label="Student Life at MEC" />
        </div>
        <div className={logoPanel ? "min-w-0 lg:self-stretch" : "min-w-0"}>
        {logoPanel ?? <ul className="grid min-w-0 grid-cols-3 gap-px overflow-hidden rounded-2xl bg-secondary" aria-label="Placement program company logos">
          {placementLogos.slice(0, 21).map((logo, index) => (
            <li key={logo.src} className={`flex justify-center bg-white px-4 ${index < 3 ? "h-[4.125rem] items-start pb-5" : "h-24 items-center py-5"}`}>
              <Image src={logo.src} alt={logo.name} width={96} height={36} unoptimized loading="lazy" className="h-9 w-24 max-w-full object-contain" />
            </li>
          ))}
          <li className="col-span-3 flex h-24 items-center justify-center gap-2 bg-card text-muted-foreground">
            <span className="text-foreground">100+</span>
            <span className="">companies hiring</span>
          </li>
        </ul>}
        </div>
      </div>
    </section>
  );
}

export { Feature };
