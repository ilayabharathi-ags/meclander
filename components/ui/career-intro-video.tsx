"use client";
import { VideoPlayGlyph } from '@/components/ui/video-play-button';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { campusVideos } from '@/lib/campus-videos';

type CareerPath = { type: string; label: string; title: string[]; description: string };

export default function CareerIntroVideo({ paths, outcomeLayout = false }: { paths: CareerPath[]; outcomeLayout?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);
  const [started, setStarted] = useState<Record<number, boolean>>({});
  const [failed, setFailed] = useState<number | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (!entry.isIntersecting) (entry.target as HTMLVideoElement).pause(); });
    }, { threshold: 0.5 });
    refs.current.forEach((video) => { if (video) observer.observe(video); });
    return () => observer.disconnect();
  }, []);
  async function toggle(index: number) {
    const video = refs.current[index];
    if (!video) return;
    if (!video.paused) video.pause();
    else {
      refs.current.forEach((other) => { if (other !== video) other?.pause(); });
      try { await video.play(); setFailed(null); }
      catch { setFailed(index); }
    }
  }
  return (
    <div id="career-options" className="min-w-0 w-full scroll-mt-24" aria-label="Career path videos">
      <div ref={track} className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${outcomeLayout ? "mec-career-outcome-track" : "-mr-[var(--mec-page-gutter)] w-[calc(100%+var(--mec-page-gutter))] pr-[var(--mec-page-gutter)]"}`}>
        {paths.map((path, index) => {
          const item = campusVideos[index];
          const active = playing === index;
          return (
            <article key={item.id} className={`mec-video-frame relative snap-start overflow-hidden bg-black ${outcomeLayout ? "mec-career-outcome-card" : "rounded-3xl"}`}>
              {!started[index] && (
                <Image
                  src={item.poster}
                  alt=""
                  aria-hidden="true"
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 767px) 92vw, 414px"
                  className="object-cover"
                />
              )}
              <video ref={(video) => { refs.current[index] = video; }} src={item.video}
                className="absolute inset-0 h-full w-full object-cover" playsInline preload="none" aria-label={item.title}
                onPlay={() => {
                  setStarted((current) => current[index] ? current : { ...current, [index]: true });
                  setPlaying(index);
                }} onPause={() => setPlaying((current) => current === index ? null : current)}
                onEnded={() => setPlaying(null)} onError={() => setFailed(index)}>
                <track kind="captions" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
              {!outcomeLayout && <button type="button" onClick={() => void toggle(index)} aria-label={`${active ? 'Pause' : 'Play'} ${path.title.join(' ')}`}
                className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
                {!active && <VideoPlayGlyph />}
              </button>}
              {!outcomeLayout && !active && <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-white">
                <p className="mb-3 flex justify-between gap-3 uppercase text-white/80"><span>{path.label}</span><span>0{index + 1}</span></p>
                <h3 className="">{path.title[0]}<br />{path.title[1]}</h3>
                <p className="mt-3 text-white/90">{path.description}</p>
              </div>}
              {failed === index && <output className="absolute inset-x-0 top-0 bg-black/80 p-3 text-center text-white">Video could not play. Please try again.</output>}
              {outcomeLayout && (
                  <button className="mec-career-outcome-control" type="button" onClick={() => void toggle(index)} aria-label={`${active ? "Pause" : "Play"} ${path.title.join(" ")}`}>
                    <VideoPlayGlyph playing={active} />
                  </button>
              )}
              {outcomeLayout && (
                <div className="mec-career-outcome-copy">
                  <p className="mec-career-outcome-label">{path.label}</p>
                  <h3>{path.title.join(" ")}</h3>
                  <p className="mec-career-outcome-description">{path.description}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
