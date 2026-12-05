'use client';

import type { ButtonHTMLAttributes } from 'react';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import './video-play-button.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { playing?: boolean; label?: string };

/** Shared glyph for controls already wrapped in a semantic button. */
export function VideoPlayGlyph({ playing = false }: { playing?: boolean }) {
  const Icon = playing ? Pause : Play;
  return <span className="mec-video-play-disc" aria-hidden="true"><Icon className="mec-video-play-icon" fill="currentColor" strokeWidth={0} /></span>;
}

export function VideoPlayButton({ playing = false, label = 'video', className, ...props }: Props) {
  return <button type="button" className={cn('mec-video-play-button', className)} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`} {...props}><VideoPlayGlyph playing={playing} /></button>;
}
