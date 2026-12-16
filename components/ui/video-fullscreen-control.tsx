'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import { VideoPlayButton } from '@/components/ui/video-play-button';
import { cn } from '@/lib/utils';

type WebKitFullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type WebKitFullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FallbackSnapshot = {
  src: string;
  poster?: string;
  currentTime: number;
  muted: boolean;
  loop: boolean;
  wasPlaying: boolean;
};

/** Fullscreen modal fallback used when native Element.requestFullscreen is blocked or unsupported. */
export function FallbackVideoFullscreenPortal({
  snapshot,
  label,
  onClose,
}: {
  snapshot: FallbackSnapshot;
  label: string;
  onClose: (currentTime: number, isPlaying: boolean) => void;
}) {
  const portalVideoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(snapshot.wasPlaying);
  const playingRef = useRef(snapshot.wasPlaying);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = portalVideoRef.current;
    if (video) {
      try {
        video.currentTime = snapshot.currentTime;
      } catch {
        // Ignore seek errors before metadata is ready
      }
      video.muted = snapshot.muted;
      if (snapshot.wasPlaying) {
        void video.play().catch(() => {
          playingRef.current = false;
          setPlaying(false);
        });
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        const currentVideo = portalVideoRef.current;
        onCloseRef.current(
          currentVideo?.currentTime ?? snapshot.currentTime,
          currentVideo ? !currentVideo.paused : playingRef.current,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [snapshot]);

  const togglePlay = async () => {
    const video = portalVideoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      playingRef.current = false;
      setPlaying(false);
    }
  };

  const handleClose = () => {
    const video = portalVideoRef.current;
    onCloseRef.current(
      video?.currentTime ?? snapshot.currentTime,
      video ? !video.paused : playingRef.current,
    );
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${label} full screen`}
      data-mec-fallback-fs="true"
      className="mec-video-fallback-fs"
    >
      <video
        ref={portalVideoRef}
        src={snapshot.src}
        poster={snapshot.poster}
        muted={snapshot.muted}
        loop={snapshot.loop}
        playsInline
        preload="auto"
        aria-label={label}
        className="mec-video-fallback-fs-video"
        onPlay={() => {
          playingRef.current = true;
          setPlaying(true);
        }}
        onPause={() => {
          playingRef.current = false;
          setPlaying(false);
        }}
        onEnded={() => {
          playingRef.current = false;
          setPlaying(false);
        }}
      >
        <track kind="captions" />
      </video>

      <VideoPlayButton
        playing={playing}
        label={label}
        onClick={() => void togglePlay()}
      />

      <button
        type="button"
        onClick={handleClose}
        aria-label={`Get back from full screen ${label}`}
        className="mec-video-fs-btn mec-video-back-btn"
      >
        <ArrowLeft data-icon-size="small" aria-hidden="true" />
        <span>Back</span>
      </button>
    </div>,
    document.body,
  );
}

/** Hook managing native Fullscreen API with an automatic viewport modal fallback. */
export function useVideoFullscreen({
  containerRef,
  videoRef,
  onFullscreenChange,
}: {
  containerRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  onFullscreenChange?: (fullscreen: boolean) => void;
}) {
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [fallback, setFallback] = useState<FallbackSnapshot | null>(null);
  const isFullscreen = nativeFullscreen || fallback !== null;
  const onChangeRef = useRef(onFullscreenChange);
  onChangeRef.current = onFullscreenChange;

  useEffect(() => {
    onChangeRef.current?.(isFullscreen);
  }, [isFullscreen]);

  useEffect(() => {
    const doc = document as WebKitFullscreenDocument;
    const sync = () => {
      const container = containerRef.current;
      const active = Boolean(container) && (
        doc.fullscreenElement === container ||
        doc.webkitFullscreenElement === container
      );
      setNativeFullscreen(active);
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, [containerRef]);

  const enterFullscreen = useCallback(async () => {
    const container = containerRef.current as WebKitFullscreenElement | null;
    const video = videoRef.current;
    if (!container) return;

    if (typeof container.requestFullscreen === 'function') {
      try {
        await container.requestFullscreen();
        setNativeFullscreen(true);
        return;
      } catch {
        // Fall through to viewport portal fallback when blocked/unsupported
      }
    } else if (typeof container.webkitRequestFullscreen === 'function') {
      try {
        await container.webkitRequestFullscreen();
        setNativeFullscreen(true);
        return;
      } catch {
        // Fall through to viewport portal fallback
      }
    }

    if (video) {
      const src = video.currentSrc || video.getAttribute('src') || video.src;
      if (src) {
        const snapshot: FallbackSnapshot = {
          src,
          poster: video.getAttribute('poster') || undefined,
          currentTime: video.currentTime || 0,
          muted: video.muted,
          loop: video.loop,
          wasPlaying: !video.paused,
        };
        if (!video.paused) video.pause();
        setFallback(snapshot);
      }
    }
  }, [containerRef, videoRef]);

  const exitFullscreen = useCallback(async () => {
    const doc = document as WebKitFullscreenDocument;
    if (doc.fullscreenElement && typeof document.exitFullscreen === 'function') {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore exit errors if already closed
      }
      setNativeFullscreen(false);
      return;
    }
    if (doc.webkitFullscreenElement && typeof doc.webkitExitFullscreen === 'function') {
      try {
        await doc.webkitExitFullscreen();
      } catch {
        // Ignore
      }
      setNativeFullscreen(false);
    }
  }, []);

  const closeFallback = useCallback(
    (exitTime: number, resumePlaying: boolean) => {
      setFallback(null);
      const video = videoRef.current;
      if (!video) return;
      try {
        video.currentTime = exitTime;
      } catch {
        // Ignore seek failures before metadata is ready
      }
      if (resumePlaying) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    },
    [videoRef],
  );

  return {
    isFullscreen,
    nativeFullscreen,
    enterFullscreen,
    exitFullscreen,
    fallbackSnapshot: fallback,
    closeFallback,
  };
}

export function VideoBackButton({
  label = 'video',
  onBack,
  className,
}: {
  label?: string;
  onBack: () => void | Promise<void>;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        void onBack();
      }}
      onKeyDown={(event) => event.stopPropagation()}
      aria-label={`Get back from full screen ${label}`}
      className={cn('mec-video-fs-btn mec-video-back-btn', className)}
    >
      <ArrowLeft data-icon-size="small" aria-hidden="true" />
      <span>Back</span>
    </button>
  );
}

/** Renders the compact bottom Full screen button when playing and Back button when fullscreen. */
export function VideoFullscreenControl({
  containerRef,
  videoRef,
  playing,
  label = 'video',
  showWhenPaused = false,
  compactInline = false,
  inlineClassName,
  onFullscreenChange,
}: {
  containerRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  playing: boolean;
  label?: string;
  showWhenPaused?: boolean;
  compactInline?: boolean;
  inlineClassName?: string;
  onFullscreenChange?: (fullscreen: boolean) => void;
}) {
  const {
    isFullscreen,
    nativeFullscreen,
    enterFullscreen,
    exitFullscreen,
    fallbackSnapshot,
    closeFallback,
  } = useVideoFullscreen({ containerRef, videoRef, onFullscreenChange });

  return (
    <>
      {nativeFullscreen ? (
        <VideoBackButton label={label} onBack={exitFullscreen} />
      ) : (playing || showWhenPaused) && !isFullscreen ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            void enterFullscreen();
          }}
          onKeyDown={(event) => event.stopPropagation()}
          aria-label={`Full screen ${label}`}
          title="Full screen"
          className={cn(
            'mec-video-fs-btn mec-video-expand-btn',
            compactInline && 'mec-video-fs-btn--compact',
            inlineClassName,
          )}
        >
          <Maximize2 data-icon-size="small" aria-hidden="true" />
          {!compactInline && <span>Full screen</span>}
        </button>
      ) : null}

      {fallbackSnapshot && (
        <FallbackVideoFullscreenPortal
          snapshot={fallbackSnapshot}
          label={label}
          onClose={closeFallback}
        />
      )}
    </>
  );
}
