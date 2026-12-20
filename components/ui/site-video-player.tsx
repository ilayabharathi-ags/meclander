'use client';

import { useState } from 'react';
import './site-video-player.css';

export function playSiteVideo(source: string | HTMLVideoElement, title?: string, captions?: string) {
  const dialog = document.querySelector<HTMLDialogElement>('#mec-site-video-player');
  const player = dialog?.querySelector('video');
  const track = player?.querySelector('track');
  if (!dialog || !player || !track || dialog.open) return;

  const original = typeof source === 'string' ? null : source;
  const url = typeof source === 'string'
    ? source
    : source.currentSrc || source.getAttribute('src') || source.querySelector<HTMLSourceElement>('source[src]')?.src;
  if (!url) return;

  original?.pause();
  dialog.setAttribute('aria-label', title || original?.getAttribute('aria-label') || 'Video');
  const captionsUrl = captions || original?.querySelector('track[src]')?.getAttribute('src');
  if (captionsUrl) track.src = captionsUrl;
  else track.removeAttribute('src');

  player.src = url;
  dialog.showModal();
  void player.play().catch(() => {
    // Native controls let the viewer start playback when autoplay is restricted.
  });
}

export default function SiteVideoPlayer() {
  const [failed, setFailed] = useState(false);

  return (
    <dialog
      id="mec-site-video-player"
      className="mec-site-video-player"
      aria-label="Video"
      onClose={(event) => {
        const player = event.currentTarget.querySelector('video');
        player?.pause();
        player?.removeAttribute('src');
        player?.load();
        setFailed(false);
      }}
    >
      <video preload="none" controls playsInline onError={() => setFailed(true)}>
        <track kind="captions" srcLang="en" label="English" default />
      </video>
      {failed && <p className="absolute inset-x-0 top-1/2 text-center" role="alert">This video couldn’t play.</p>}
      <button type="button" onClick={(event) => event.currentTarget.closest('dialog')?.close()}>Back</button>
    </dialog>
  );
}
