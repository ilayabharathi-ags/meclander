"use client";
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'motion/react';

import { campusVideos } from '@/lib/campus-videos';

type CareerPath = { type: string; label: string; title: string[]; description: string };

const PHONE_DECK_INPUT = [0, 0.14, 0.44, 0.56, 0.86, 1];
const PHONE_DECK_KEYFRAMES: {
  y: string[];
  scale: number[];
  opacity: number[];
  zIndex: number;
}[] = [
  {
    y: ['0px', '0px', '-14px', '-14px', '-22px', '-22px'],
    scale: [1, 1, 0.94, 0.94, 0.88, 0.88],
    opacity: [1, 1, 0.45, 0.45, 0, 0],
    zIndex: 1,
  },
  {
    y: ['104%', '104%', '0%', '0%', '-14px', '-14px'],
    scale: [0.96, 0.96, 1, 1, 0.94, 0.94],
    opacity: [1, 1, 1, 1, 0.45, 0.45],
    zIndex: 2,
  },
  {
    y: ['104%', '104%', '104%', '104%', '0%', '0%'],
    scale: [0.96, 0.96, 0.96, 0.96, 1, 1],
    opacity: [1, 1, 1, 1, 1, 1],
    zIndex: 3,
  },
];

function PhoneDeckCardWrapper({
  index,
  isActive,
  scrollProgress,
  children,
}: {
  index: number;
  isActive: boolean;
  scrollProgress: MotionValue<number>;
  children: React.ReactNode;
}) {
  const frames = PHONE_DECK_KEYFRAMES[index] ?? PHONE_DECK_KEYFRAMES[2];
  const y = useTransform(scrollProgress, PHONE_DECK_INPUT, frames.y);
  const scale = useTransform(scrollProgress, PHONE_DECK_INPUT, frames.scale);
  const opacity = useTransform(scrollProgress, PHONE_DECK_INPUT, frames.opacity);

  return (
    <motion.div
      className="mec-career-outcome-deck-slot"
      data-active={isActive ? 'true' : undefined}
      style={{
        y,
        scale,
        opacity,
        zIndex: frames.zIndex,
        transformOrigin: 'top center',
      }}
      inert={!isActive || undefined}
      aria-hidden={!isActive || undefined}
    >
      {children}
    </motion.div>
  );
}

function CareerVideoCard({
  item,
  path,
  index,
  active,
  started,
  failed,
  outcomeLayout,
  onRegisterVideo,
  onStarted,
  onPlaying,
  onPaused,
  onFailed,
  onToggle,
}: {
  item: (typeof campusVideos)[number];
  path: CareerPath;
  index: number;
  active: boolean;
  started: boolean;
  failed: boolean;
  outcomeLayout: boolean;
  onRegisterVideo: (node: HTMLVideoElement | null) => void;
  onStarted: () => void;
  onPlaying: () => void;
  onPaused: () => void;
  onFailed: () => void;
  onToggle: () => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <article
      ref={cardRef}
      data-mec-video-surface="true"
      className={`mec-video-frame relative snap-start overflow-hidden bg-black ${outcomeLayout ? "mec-career-outcome-card" : "rounded-3xl"}`}
    >
      {!started && (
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
      <video
        ref={(video) => {
          localVideoRef.current = video;
          onRegisterVideo(video);
        }}
        src={item.video}
        className="absolute inset-0 h-full w-full object-cover"
        playsInline
        preload="none"
        aria-label={item.title}
        onPlay={() => {
          onStarted();
          onPlaying();
        }}
        onPause={onPaused}
        onEnded={onPaused}
        onError={onFailed}
      >
        <track kind="captions" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
      {!outcomeLayout && (
        <button
          type="button"
          onClick={onToggle}
          aria-label={`${active ? 'Pause' : 'Play'} ${path.title.join(' ')}`}
          className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          {!active && <VideoPlayGlyph />}
        </button>
      )}
      {!outcomeLayout && !active && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-white">
          <p className="mb-3 flex justify-between gap-3 uppercase text-white/80"><span>{path.label}</span><span>0{index + 1}</span></p>
          <h3 className="">{path.title[0]}<br />{path.title[1]}</h3>
          <p className="mt-3 text-white/90">{path.description}</p>
        </div>
      )}
      {failed && <output className="absolute inset-x-0 top-0 bg-black/80 p-3 text-center text-white">Video could not play. Please try again.</output>}
      {outcomeLayout && (
        <button
          className="mec-career-outcome-control"
          type="button"
          onClick={onToggle}
          aria-label={`${active ? "Pause" : "Play"} ${path.title.join(" ")}`}
        >
          {!active && <VideoPlayGlyph />}
        </button>
      )}
      {outcomeLayout && !active && (
        <div className="mec-career-outcome-copy">
          <p className="mec-career-outcome-label">{path.label}</p>
          <h3>{path.title.join(" ")}</h3>
          <p className="mec-career-outcome-description">{path.description}</p>
        </div>
      )}
      <VideoFullscreenControl containerRef={cardRef} videoRef={localVideoRef} playing={active} label={path.title.join(' ')} />
    </article>
  );
}

export default function CareerIntroVideo({
  paths,
  outcomeLayout = false,
  phoneScroll = false,
  scrollProgress,
}: {
  paths: CareerPath[];
  outcomeLayout?: boolean;
  phoneScroll?: boolean;
  scrollProgress?: MotionValue<number>;
}) {
  const track = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);
  const [started, setStarted] = useState<Record<number, boolean>>({});
  const [failed, setFailed] = useState<number | null>(null);
  const [activePhoneIndex, setActivePhoneIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (!entry.isIntersecting) (entry.target as HTMLVideoElement).pause(); });
    }, { threshold: 0.5 });
    refs.current.forEach((video) => { if (video) observer.observe(video); });
    return () => observer.disconnect();
  }, [phoneScroll]);

  useMotionValueEvent(scrollProgress as MotionValue<number>, 'change', (value) => {
    if (!phoneScroll) return;
    const next = value < 0.29 ? 0 : value < 0.71 ? 1 : 2;
    setActivePhoneIndex((prev) => {
      if (prev !== next) {
        refs.current.forEach((video, idx) => {
          if (idx !== next && video && !video.paused) video.pause();
        });
      }
      return next;
    });
  });

  async function toggle(index: number) {
    const video = refs.current[index];
    if (!video) return;
    if (!video.paused) video.pause();
    else {
      refs.current.forEach((other) => { if (other !== video) other?.pause(); });
      try { playSiteVideo(video); setFailed(null); }
      catch { setFailed(index); }
    }
  }

  const renderCard = (path: CareerPath, index: number) => {
    const item = campusVideos[index];
    return (
      <CareerVideoCard
        key={item.id}
        item={item}
        path={path}
        index={index}
        active={playing === index}
        started={Boolean(started[index])}
        failed={failed === index}
        outcomeLayout={outcomeLayout}
        onRegisterVideo={(video) => { refs.current[index] = video; }}
        onStarted={() => setStarted((current) => current[index] ? current : { ...current, [index]: true })}
        onPlaying={() => setPlaying(index)}
        onPaused={() => setPlaying((current) => current === index ? null : current)}
        onFailed={() => setFailed(index)}
        onToggle={() => void toggle(index)}
      />
    );
  };

  if (outcomeLayout && phoneScroll && scrollProgress) {
    return (
      <div id="career-options" className="mec-career-outcome-phone-stage scroll-mt-24" aria-label="Career path videos">
        <div className="mec-career-outcome-deck">
          {paths.map((path, index) => (
            <PhoneDeckCardWrapper
              key={campusVideos[index].id}
              index={index}
              isActive={activePhoneIndex === index}
              scrollProgress={scrollProgress}
            >
              {renderCard(path, index)}
            </PhoneDeckCardWrapper>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="career-options" className="min-w-0 w-full scroll-mt-24" aria-label="Career path videos">
      <div ref={track} className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${outcomeLayout ? "mec-career-outcome-track" : "-mr-[var(--mec-page-gutter)] w-[calc(100%+var(--mec-page-gutter))] pr-[var(--mec-page-gutter)]"}`}>
        {paths.map((path, index) => renderCard(path, index))}
      </div>
    </div>
  );
}
