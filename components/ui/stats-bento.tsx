"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

const campusVideos = [
  { id: "student-life", title: "Student Life", video: "https://www.madrascollege.ac.in/bucket/popup-videos/student-life.mp4", poster: "https://www.madrascollege.ac.in/bucket/student-life-one.png" },
  { id: "campus-tour", title: "Campus Tour", video: "https://www.madrascollege.ac.in/bucket/popup-videos/campus-tour.mp4", poster: "https://www.madrascollege.ac.in/bucket/our-student.jpeg" },
  { id: "slice", title: "Slice of Life", video: "https://www.madrascollege.ac.in/bucket/slice.mp4", poster: "https://www.madrascollege.ac.in/bucket/slice-of-life.png" },
  { id: "football", title: "Football at MEC", video: "https://www.madrascollege.ac.in/bucket/popup-videos/football.mp4", poster: "https://www.madrascollege.ac.in/bucket/football.jpeg" },
  { id: "pongal", title: "Pongal at MEC", video: "https://www.madrascollege.ac.in/bucket/popup-videos/pongal.mp4", poster: "https://www.madrascollege.ac.in/bucket/pongal.jpeg" },
  { id: "madrascals", title: "Mad Rascals", video: "https://www.madrascollege.ac.in/bucket/popup-videos/madrascals.mp4", poster: "https://www.madrascollege.ac.in/bucket/madrascals.jpeg" },
  { id: "roadies", title: "MEC Roadies", video: "https://www.madrascollege.ac.in/bucket/popup-videos/roadies.mp4", poster: "https://www.madrascollege.ac.in/bucket/roadies.jpeg" },
  { id: "bootcamp", title: "Boot Camp", video: "https://www.madrascollege.ac.in/bucket/bootcamp.mp4", poster: "https://www.madrascollege.ac.in/bucket/boot-camp.jpeg" },
];

export const StatsBento = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const toggleVideo = async (id: string) => {
    const selectedVideo = videoRefs.current[id];
    if (!selectedVideo) return;

    Object.entries(videoRefs.current).forEach(([videoId, video]) => {
      if (videoId !== id) video?.pause();
    });

    if (selectedVideo.paused) {
      await selectedVideo.play();
      setPlayingId(id);
    } else {
      selectedVideo.pause();
      setPlayingId(null);
    }
  };

  return (
    <section className="flex min-h-screen flex-col justify-center bg-white px-[var(--mec-page-gutter)] py-24 text-neutral-950">
      <div className="mb-10 flex w-full flex-col items-center text-center md:mb-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          Internship Outcome
        </p>
        <h2 className="max-w-5xl text-4xl font-semibold tracking-[-0.04em] text-neutral-950 md:text-6xl">
          More than a degree.<br />A launchpad
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg">
          Learn through industry-led programs, ambitious projects and a campus experience designed to turn potential into real-world impact.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-[400px_minmax(0,1fr)]">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-6 md:w-[400px]">
        <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl border border-neutral-300 bg-white p-8 sm:col-span-6 md:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,#808080_0px_1px,transparent_1px_10px)] opacity-30 mask-[radial-gradient(ellipse_80%_50%_at_100%_0%,#000_70%,transparent_110%)]" />
          <div className="relative">
            <span className="mb-6 inline-block rounded-full bg-neutral-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-600">
              Project-Based Learning
            </span>
            <h3 className="text-6xl font-medium tracking-tighter text-neutral-950">64+</h3>
          </div>
          <p className="relative max-w-xs text-sm text-neutral-600">
            Industry-aligned projects that help students build, test and ship ideas from their first year.
          </p>
        </div>

        <div className="flex min-h-48 items-center justify-between rounded-3xl border border-neutral-300 bg-white p-8 sm:col-span-6">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-neutral-600">Placement Growth</p>
            <p className="text-3xl font-medium text-neutral-950">+240%</p>
          </div>
          <div className="flex h-8 items-end gap-1">
            {[10, 20, 40, 30, 60, 50, 80, 70, 90, 100, 110].map((height, index) => (
              <div key={index} className="w-1.5 rounded-full bg-neutral-950" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>

        <div className="flex min-h-48 flex-col justify-center rounded-3xl border border-neutral-300 bg-white p-6 text-center sm:col-span-2">
          <p className="text-2xl font-medium text-neutral-950">12</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-600">Industry Awards</p>
        </div>

        <div className="flex min-h-48 items-center gap-4 rounded-3xl border border-neutral-300 bg-white p-6 sm:col-span-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-2xl font-semibold text-neutral-950 shadow-sm">★</div>
          <div>
            <p className="text-sm leading-none text-neutral-950">4.9 / 5.0</p>
            <p className="mt-1 text-xs font-semibold text-neutral-600">Student Experience</p>
          </div>
        </div>
        </div>

        <div
          className="min-w-0 w-[calc(100%+var(--mec-page-gutter))] -mr-[var(--mec-page-gutter)]"
          aria-label="Life at MEC videos"
        >
          <div className="flex h-full snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain pr-[var(--mec-page-gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {campusVideos.map((item) => {
              const isPlaying = playingId === item.id;

              return (
                <article
                  key={item.id}
                  className="group relative aspect-[9/16] min-w-[250px] snap-start overflow-hidden rounded-3xl bg-neutral-900 sm:min-w-[280px] md:h-full md:min-w-[360px] md:aspect-auto lg:min-w-[400px]"
                >
                  <video
                    ref={(node) => { videoRefs.current[item.id] = node; }}
                    src={item.video}
                    poster={item.poster}
                    className="size-full object-cover"
                    playsInline
                    preload="metadata"
                    onEnded={() => setPlayingId(null)}
                    onPause={() => setPlayingId((current) => current === item.id ? null : current)}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
                  <button
                    type="button"
                    onClick={() => void toggleVideo(item.id)}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label={`${isPlaying ? "Pause" : "Play"} ${item.title}`}
                  >
                    <span className="flex size-20 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-lg transition-transform group-hover:scale-105 md:size-24">
                      {isPlaying ? <Pause className="size-8 fill-current" /> : <Play className="ml-1 size-8 fill-current" />}
                    </span>
                  </button>
                  <h3 className="pointer-events-none absolute inset-x-6 bottom-6 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsBento;
