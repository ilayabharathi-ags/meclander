"use client";
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayButton, VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

/* oxlint-disable jsx-a11y/media-has-caption -- Existing campus videos have no supplied caption tracks. */

import Image from "next/image";
import { ChevronLeft as ArrowLeft, ChevronRight as ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { campusVideos } from "@/lib/campus-videos";

const metrics = [
  { value: "64+", label: "Industry-aligned projects" },
  { value: "+240%", label: "Placement growth" },
  { value: "12", label: "Industry awards" },
  { value: "4.9 / 5", label: "Student experience" },
];

export default function StartupSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [startedIds, setStartedIds] = useState<Record<string, boolean>>({});
  const frameRef = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const selectors = useRef<(HTMLButtonElement | null)[]>([]);
  const item = campusVideos[active];
  const select = (index: number) => {
    if (index === active) return;
    player.current?.pause();
    setPlaying(false);
    setActive(index);
    selectors.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  };

  return (
    <section className="bg-white px-[var(--mec-page-gutter)] py-20 text-neutral-950 md:py-28" aria-labelledby="startup-heading">
      <div className="mx-auto grid max-w-[1480px] gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-16">
        <div className="flex flex-col justify-between">
          <div>
            <p className="mb-7 flex items-center gap-3 uppercase text-neutral-500"><span className="h-px w-8 bg-neutral-950" aria-hidden="true" />Startup Section</p>
            <h2 id="startup-heading" className="">More than<br />a degree.<br /><span className="text-neutral-400">A launchpad.</span></h2>
            <p className="mt-6 max-w-lg text-neutral-600">Learn through industry-led programs, ambitious projects and a campus experience designed to turn potential into real-world impact.</p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-neutral-200 pt-7">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-2">
                <dt className="order-2 text-neutral-500">{metric.label}</dt>
                <dd className="">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 overflow-hidden rounded-3xl bg-[#141414] p-3 text-white sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-4 px-2 pt-2">
            <h3 className="" aria-live="polite">{item.title}</h3>
            <span className="tabular-nums text-white/45">{String(active + 1).padStart(2, "0")} / {String(campusVideos.length).padStart(2, "0")}</span>
          </div>
          <div ref={frameRef} data-mec-video-surface="true" className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black">
            {!startedIds[item.id] && (
              <Image
                src={item.poster}
                alt=""
                aria-hidden="true"
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 1279px) 95vw, 900px"
                className="object-contain"
              />
            )}
            <video
              key={item.id}
              ref={player}
              src={item.video}
              playsInline
              preload="none"
              aria-label={item.title}
              onPlay={() => {
                setStartedIds((current) => current[item.id] ? current : { ...current, [item.id]: true });
                setPlaying(true);
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              className="relative block size-full object-contain"
            />
            <VideoPlayButton
              playing={playing}
              label={item.title}
              onClick={() => {
                const video = player.current;
                if (!video) return;
                if (!video.paused) video.pause();
                else playSiteVideo(video);
              }}
            />
            <VideoFullscreenControl
              containerRef={frameRef}
              videoRef={player}
              playing={playing}
              label={item.title}
            />
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 px-2">
            <p className="uppercase text-white/50">Life at MEC</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => select(active - 1)} disabled={active === 0} aria-label="Previous video" className="grid size-11 place-items-center rounded-full border border-white/20 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-25"><ArrowLeft className="size-4" /></button>
              <button type="button" onClick={() => select(active + 1)} disabled={active === campusVideos.length - 1} aria-label="Next video" className="grid size-11 place-items-center rounded-full bg-[var(--lime)] text-neutral-950 transition hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-25"><ArrowRight className="size-4" /></button>
            </div>
          </div>
          <div className="mt-4 flex gap-3 overflow-x-auto p-1 pb-3 [scrollbar-width:thin] [scrollbar-color:#555_transparent]" aria-label="Choose a video">
            {campusVideos.map((video, index) => (
              <button
                key={video.id}
                ref={(node) => { selectors.current[index] = node; }}
                type="button"
                onClick={() => select(index)}
                aria-pressed={active === index}
                aria-label={`Watch ${video.title}`}
                className={`group w-28 shrink-0 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-32 ${active === index ? "text-[var(--lime)]" : "text-white/60 hover:text-white"}`}
              >
                <div className={`relative overflow-hidden rounded-lg border-2 ${active === index ? "border-[var(--lime)]" : "border-transparent"}`}>
                  <Image src={video.poster} alt="" width={160} height={100} unoptimized className="aspect-[8/5] w-full object-cover" />
                  <span className="absolute inset-0 grid place-items-center"><VideoPlayGlyph /></span>
                </div>
                <span className="mt-2 block truncate px-1">{video.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
