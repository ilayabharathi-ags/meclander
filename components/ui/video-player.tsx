"use client";
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayButton } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

import Image from "next/image";
import { useRef, useState } from "react";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type VideoPlayerProps = {
  src: string;
  poster?: string;
  captionsSrc?: string;
  title?: string;
  className?: string;
};

export default function VideoPlayer({ src, poster, captionsSrc, title = "Featured video", className }: VideoPlayerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [error, setError] = useState("");
  const reducedMotion = useReducedMotion();

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) { video.pause(); return; }
    try { setError(""); playSiteVideo(video); }
    catch { setError("The video couldn’t play. Please try again."); }
  };

  return (
    <motion.div
      ref={frameRef}
      data-mec-video-surface="true"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.5 }}
      className={cn(
        "mec-video-frame group relative mx-auto overflow-hidden rounded-2xl border border-[var(--mec-border)] bg-[#0b0e09] shadow-[0_0_24px_rgba(0,0,0,0.35)]",
        className,
      )}
    >
      {poster && !hasStarted ? (
        <Image
          src={poster}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          loading="lazy"
          sizes="(max-width: 767px) 92vw, 1024px"
          className="object-cover"
        />
      ) : null}
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        preload="none"
        aria-label={title}
        className="absolute inset-0 size-full object-cover"
        onPlay={() => {
          setHasStarted(true);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setError("This video is unavailable. Please try again later.")}
      >
        {captionsSrc ? <track kind="captions" src={captionsSrc} srcLang="en" label="English" default /> : null}
      </video>
      <VideoPlayButton playing={isPlaying} label={title} onClick={() => void togglePlay()} />
      <VideoFullscreenControl containerRef={frameRef} videoRef={videoRef} playing={isPlaying} label={title} />
      {error && (
        <p role="alert" className="absolute inset-x-4 top-4 rounded-lg bg-black/85 p-3 text-center text-white">
          {error}
        </p>
      )}
    </motion.div>
  );
}
