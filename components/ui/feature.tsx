"use client";

import { useRef, useState } from "react";
import { Check, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { campusVideos } from "@/lib/campus-videos";
import { placementLogos } from "@/lib/placement-logos";
const benefits = [
  { title: "Learn through projects", description: "Turn classroom concepts into working prototypes and practical solutions." },
  { title: "Build with AI", description: "Explore modern AI tools through hands-on engineering challenges." },
  { title: "Learn from industry", description: "Develop your ideas with feedback and real-world context." },
];

function Feature({ showAverageOffer = true, logoPanel }: { showAverageOffer?: boolean; logoPanel?: React.ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) video.pause();
    else {
      try { await video.play(); } catch { setIsPlaying(false); }
    }
  };
  return (
    <section id="placement-program" className="w-full scroll-mt-24 bg-card px-[var(--mec-page-gutter)] py-20 text-foreground lg:py-40" aria-labelledby="platform-feature-heading">
      <div className={`grid grid-cols-1 items-start gap-8 lg:grid-cols-3 ${showAverageOffer || logoPanel ? "" : "lg:items-end"}`}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4">
            <div><Badge variant="outline" className="h-auto px-3 py-1">Admissions 2026</Badge></div>
            <div className="flex flex-col gap-4">
              <h2 id="platform-feature-heading" className="max-w-lg text-left text-5xl font-normal tracking-tighter md:text-7xl">Placement<br /><span className="home-heading-highlight">Program</span></h2>
              <p className="max-w-md text-left text-xl leading-relaxed tracking-tight text-muted-foreground">
                MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-1 items-start gap-6">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex flex-row items-start gap-6">
                <Check className="mt-2 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <p>{benefit.title}</p>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
          {showAverageOffer ? (
            <p className="mt-3 flex w-full flex-wrap items-baseline justify-center gap-x-2 rounded-2xl bg-card px-4 py-6 text-center text-xl text-muted-foreground">
              Average <strong className="text-4xl font-semibold tracking-tight text-foreground">₹8 LPA*</strong> offer
            </p>
          ) : (
            <dl aria-label="Placement statistics" className="mt-2 grid grid-cols-2 gap-2 sm:gap-3">
              {[
                { label: "Companies hiring", value: "100+" },
                { label: "Average offer", value: "₹8 LPA*" },
                { label: "Highest offer", value: "₹24 LPA" },
                { label: "Placement rate", value: "92%" },
              ].map(({ label, value }) => (
                <div key={label} className="flex min-w-0 flex-col-reverse justify-end gap-2 rounded-2xl border border-border bg-card px-3 py-4 sm:px-4">
                  <dt className="text-sm leading-snug text-muted-foreground">{label}</dt>
                  <dd className="text-2xl font-semibold leading-tight tracking-tight tabular-nums text-primary sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className={`relative mx-auto w-full max-w-[414px] overflow-hidden rounded-3xl ${logoPanel ? "placement-video" : ""}`}>
          <video
            ref={videoRef}
            className="block aspect-[9/16] w-full bg-black object-contain"
            src={campusVideos[0].video}
            poster={campusVideos[0].poster}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            playsInline
            preload="none"
            aria-label="Student Life at MEC"
          />
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause Student Life video" : "Play Student Life video"}
            className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {!isPlaying && (
              <span className="flex size-24 items-center justify-center rounded-full bg-white/90 text-neutral-950 transition-transform hover:scale-105">
                <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
              </span>
            )}
          </button>
          {!isPlaying && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-6 pt-16">
              <div className="flex items-center gap-3">
                <img
                  src="https://cdn.21st.dev/assets/mirror/59/5926d7983d8b49d335297de31e17ff824d4ca1da7ccad81d69d05768cb9e8f36.jpg"
                  alt="Sample student profile"
                  className="size-12 shrink-0 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-lg font-semibold leading-tight text-white">Arjun Kumar</p>
                  <p className="mt-1 text-sm text-white/75">Software Engineering Intern</p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className={logoPanel ? "min-w-0 lg:self-stretch" : "min-w-0"}>
        {logoPanel ?? <ul className="grid min-w-0 grid-cols-3 gap-px overflow-hidden rounded-2xl bg-secondary" aria-label="Placement program company logos">
          {placementLogos.slice(0, 21).map((logo, index) => (
            <li key={logo.src} className={`flex justify-center bg-white px-4 ${index < 3 ? "h-[66px] items-start pb-5" : "h-24 items-center py-5"}`}>
              <img src={logo.src} alt={logo.name} loading="lazy" className="h-9 w-24 max-w-full object-contain" />
            </li>
          ))}
          <li className="col-span-3 flex h-24 items-center justify-center gap-2 bg-card text-muted-foreground">
            <span className="text-2xl font-semibold tracking-tight text-foreground">100+</span>
            <span className="text-sm">companies hiring</span>
          </li>
        </ul>}
        </div>
      </div>
    </section>
  );
}

export { Feature };
