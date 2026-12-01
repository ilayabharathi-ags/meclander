"use client";

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { campusVideos } from '@/lib/campus-videos';
type CareerPath = { type: string; label: string; title: string[]; description: string };

export default function CareerIntroVideo({ paths }: { paths: CareerPath[] }) {
  const track = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);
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
      <div ref={track} className="-mr-[var(--mec-page-gutter)] flex w-[calc(100%+var(--mec-page-gutter))] snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pr-[var(--mec-page-gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {paths.map((path, index) => {
          const item = campusVideos[index];
          const active = playing === index;
          return (
            <article key={item.id} className="relative aspect-[9/16] w-[250px] shrink-0 snap-start overflow-hidden rounded-3xl bg-black sm:w-[280px] md:h-[736px] md:w-[360px] md:aspect-auto lg:w-[400px]">
              <video ref={(video) => { refs.current[index] = video; }} src={item.video} poster={item.poster}
                className="absolute inset-0 h-full w-full object-cover" playsInline preload="none" aria-label={item.title}
                onPlay={() => setPlaying(index)} onPause={() => setPlaying((current) => current === index ? null : current)}
                onEnded={() => setPlaying(null)} onError={() => setFailed(index)} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
              <button type="button" onClick={() => void toggle(index)} aria-label={`${active ? 'Pause' : 'Play'} ${path.title.join(' ')}`}
                className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
                {!active && <span className="flex size-24 items-center justify-center rounded-full bg-white/90 text-black"><Play className="ml-1 size-8 fill-current" aria-hidden="true" /></span>}
              </button>
              {!active && <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-white">
                <p className="mb-3 flex justify-between gap-3 text-[10px] font-semibold uppercase tracking-widest text-white/80"><span>{path.label}</span><span>0{index + 1}</span></p>
                <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{path.title[0]}<br />{path.title[1]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">{path.description}</p>
              </div>}
              {failed === index && <p role="status" className="absolute inset-x-0 top-0 bg-black/80 p-3 text-center text-sm text-white">Video could not play. Please try again.</p>}
            </article>
          );
        })}
      </div>
    </div>
  );
}
