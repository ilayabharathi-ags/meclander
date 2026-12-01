"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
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
      className="group relative mx-auto w-full max-w-none overflow-hidden rounded-xl bg-neutral-950 shadow-[0_0_20px_rgba(0,0,0,0.2)]">
      <video ref={videoRef} src={src} muted playsInline preload="metadata" aria-label="Featured video"
        className="aspect-video w-full object-contain"
        onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)}
        onError={() => setError("This video is unavailable. Please try again later.")}
      >
        <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />
      </video>
      <button type="button" onClick={() => void togglePlay()} aria-label={isPlaying ? "Pause video" : "Play video"}
        className="absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
        {!isPlaying && <span className="flex size-16 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm"><Play className="ml-1 size-7" aria-hidden="true" /></span>}
      </button>
      {error && <p role="alert" className="absolute inset-x-4 top-4 rounded-lg bg-black/80 p-3 text-center text-sm text-white">{error}</p>}
    </motion.div>
  );
}
