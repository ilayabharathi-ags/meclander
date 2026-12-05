"use client";
import { VideoPlayButton } from '@/components/ui/video-play-button';

import { useRef, useState } from "react";

import { motion, useReducedMotion } from "framer-motion";

export default function VideoPlayer({ src, captionsSrc }: { src: string; captionsSrc?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");
  const reducedMotion = useReducedMotion();

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) { video.pause(); return; }
    try { setError(""); await video.play(); }
    catch { setError("The video couldn’t play. Please try again."); }
  };

  return (
    <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.5 }}
      className="mec-video-frame group relative mx-auto overflow-hidden rounded-xl bg-neutral-950 shadow-[0_0_20px_rgba(0,0,0,0.2)]">
      <video ref={videoRef} src={src} muted playsInline preload="metadata" aria-label="Featured video"
        className="absolute inset-0 size-full object-contain"
        onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)}
        onError={() => setError("This video is unavailable. Please try again later.")}
      >
        <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />
      </video>
      <VideoPlayButton playing={isPlaying} onClick={() => void togglePlay()} />
      {error && <p role="alert" className="absolute inset-x-4 top-4 rounded-lg bg-black/80 p-3 text-center text-white">{error}</p>}
    </motion.div>
  );
}
