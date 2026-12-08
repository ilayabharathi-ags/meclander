'use client';

import * as React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { clamp, mod, offset, readable, shade, useDrag } from '@/components/ui/matchbox-carousel';

export type BookCurriculumItem = {
  id: string;
  numeral: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  src: string;
  alt: string;
  tint: string;
};

export type BookCarouselProps = {
  items: BookCurriculumItem[];
  defaultIndex?: number;
  defaultOpen?: boolean;
  autoplay?: boolean;
  interval?: number;
  label?: string;
  syllabusHref?: string;
};

const SHIFT_MS = 640;
const FLIP_MS = 780;
const EASE = 'cubic-bezier(.22, 1, .36, 1)';
const BOOK_OPEN_EASE = 'cubic-bezier(.19, 1, .22, 1)';
const useIso = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

/**
 * Interactive 3D hardcover book carousel for the 4-year curriculum overview.
 */
export default function BookCarousel({
  items,
  defaultIndex = 0,
  defaultOpen = true,
  autoplay = false,
  interval = 5,
  label = 'Four-year curriculum books',
  syllabusHref = '#program-year-title',
}: BookCarouselProps) {
  const n = items.length;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [box, setBox] = React.useState({ w: 1200, h: 460, vh: 844 });
  const [calm, setCalm] = React.useState(false);
  const initialIndex = mod(defaultIndex, Math.max(1, n));
  const [index, setIndex] = React.useState(initialIndex);
  const [prevIndex, setPrevIndex] = React.useState(initialIndex);
  const [flippedIndex, setFlippedIndex] = React.useState<number | null>(() =>
    defaultOpen && n > 0 ? initialIndex : null,
  );
  const [seq, setSeq] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const indexRef = React.useRef(index);

  useIso(() => {
    const el = rootRef.current;
    if (!el) return;
    const read = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const vh = window.innerHeight || 844;
      if (w > 0 && h > 0) {
        setBox((b) => (b.w === w && b.h === h && b.vh === vh ? b : { w, h, vh }));
      }
    };
    read();
    window.addEventListener('resize', read);
    if (typeof ResizeObserver === 'undefined') {
      return () => window.removeEventListener('resize', read);
    }
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', read);
    };
  }, []);

  React.useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setCalm(q.matches);
    read();
    q.addEventListener('change', read);
    return () => q.removeEventListener('change', read);
  }, []);

  const go = React.useCallback(
    (dir: number, to?: number) => {
      if (n < 2) return;
      const nextIdx = mod(to ?? indexRef.current + dir, n);
      if (nextIdx === indexRef.current) return;
      setFlippedIndex((curr) => (curr !== null ? nextIdx : null));
      setPrevIndex(indexRef.current);
      indexRef.current = nextIdx;
      setIndex(nextIdx);
      setSeq((s) => s + 1);
    },
    [n],
  );

  const next = React.useCallback(() => go(1), [go]);
  const prev = React.useCallback(() => go(-1), [go]);

  React.useEffect(() => {
    if (!autoplay) return;
    const el = rootRef.current;
    let io: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([e]) => setSeen(e.isIntersecting && e.intersectionRatio > 0.35),
        { threshold: [0, 0.35, 0.6] },
      );
      io.observe(el);
    } else {
      setSeen(true);
    }
    const vis = () => setHidden(document.visibilityState === 'hidden');
    vis();
    document.addEventListener('visibilitychange', vis);
    return () => {
      io?.disconnect();
      document.removeEventListener('visibilitychange', vis);
    };
  }, [autoplay]);

  React.useEffect(() => {
    if (!autoplay || held || !seen || hidden || flippedIndex !== null || n < 2) return;
    const t = setTimeout(next, clamp(interval, 2, 20) * 1000);
    return () => clearTimeout(t);
  }, [autoplay, interval, held, seen, hidden, flippedIndex, seq, n, next]);

  const g = computeBookGeometry(box.w, box.vh);
  const drag = useDrag({ onNext: next, onPrev: prev, reach: g.step, enabled: n > 1 });
  const half = Math.floor((n - 1) / 2);
  const current = items[index];

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      }
    };
    el.addEventListener('keydown', handleKey);
    return () => el.removeEventListener('keydown', handleKey);
  }, [prev, next]);

  return (
    <div
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={label}
      className="bcur"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
      {...drag.bind}
    >
      <div className="bcur__ambient" aria-hidden="true" />

      <div className="bcur__stage" style={{ height: g.stageH, perspective: g.persp }}>
        {items.map((book, i) => {
          const k = offset(i, index, n, half);
          const jump = Math.abs(offset(i, prevIndex, n, half) - k) >= n - 1;
          const active = k === 0;
          const anyOpen = flippedIndex !== null;
          const flipped = active && flippedIndex === i;
          const far = Math.abs(k) > 2;
          const baseScale = active ? (g.isMobile ? 1.18 : 1) : Math.abs(k) === 1 ? g.sideScale : g.farScale;
          const scale = flipped ? 1 : baseScale;
          const openOffset = flipped
            ? Math.round(g.bw * 0.5)
            : anyOpen
              ? g.isMobile
                ? k < 0
                  ? -Math.round(g.bw * 0.34)
                  : Math.round(g.bw * 0.34)
                : Math.abs(k) === 1
                  ? k < 0
                    ? -Math.round(g.bw * 0.46)
                    : Math.round(g.bw * 0.46)
                  : k < 0
                    ? -Math.round(g.bw * 0.32)
                    : Math.round(g.bw * 0.32)
              : 0;
          const xCenter = g.centerX + k * g.step + openOffset + drag.offset;
          const yLift = flipped ? 0 : active ? -4 : Math.abs(k) === 1 ? 8 : 14;
          const tiltY = flipped ? 0 : active ? -2 : k < 0 ? 4 : -4;
          const tiltX = flipped ? 2 : g.tiltX;
          const zIndex = active ? 5 : Math.abs(k) === 1 ? 3 : 2;
          const slotOpacity = far ? 0 : anyOpen && !active ? (g.isMobile ? 0.88 : 0.94) : Math.abs(k) === 2 ? 0.9 : 1;
          const ink = readable(book.tint);
          const edgeColor = shade(book.tint, -0.28);

          const coverContent = (
            <>
              <div className="bcur__cloth" aria-hidden="true" />
              <div className="bcur__sheen" aria-hidden="true" />
              <div className="bcur__spine" aria-hidden="true" />
              <div
                className="bcur__frame"
                style={{ borderColor: ink === '#1E1B18' ? 'rgba(30,27,24,0.34)' : 'rgba(255,255,255,0.28)' }}
              >
                <div className="bcur__cover-top">
                  <span className="bcur__cover-kicker">{book.kicker}</span>
                  <span className="bcur__cover-badge">{book.numeral}</span>
                </div>

                <h3
                  className="bcur__cover-title"
                  style={{ fontSize: fitBookTitleSize(book.title, g.titleSize) }}
                >
                  {book.title}
                </h3>

                <div className="bcur__cover-foot">
                  <span>{book.subtitle}</span>
                </div>
              </div>
            </>
          );

          const coverStyle: React.CSSProperties = {
            color: ink,
            background: `linear-gradient(156deg, ${shade(book.tint, 0.1)}, ${book.tint} 48%, ${shade(book.tint, -0.14)})`,
          };

          const openAngle = -180;

          return (
            <div
              key={book.id}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${book.kicker} ${book.title}`}
              className={`bcur__slot ${active ? 'is-active' : 'is-neighbor'}${flipped ? ' is-open' : ''}`}
              style={{
                width: g.bw,
                height: g.bh,
                zIndex,
                opacity: slotOpacity,
                pointerEvents: far ? 'none' : 'auto',
                transform: `translate3d(${xCenter - g.bw / 2}px, ${g.topY + yLift}px, 0) scale(${scale})`,
                transition:
                  calm || jump || drag.offset
                    ? 'none'
                    : `transform ${SHIFT_MS}ms ${EASE}, opacity 420ms ease`,
              }}
            >
              {!active && !far ? (
                <button
                  type="button"
                  className="bcur__neighbor-trigger"
                  aria-label={`Focus ${book.kicker}: ${book.title}`}
                  onClick={() => {
                    if (drag.wasDrag()) return;
                    go(k > 0 ? 1 : -1, i);
                  }}
                />
              ) : null}

              <div
                className="bcur__book"
                style={
                  {
                    transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
                    transition: calm ? 'none' : `transform ${FLIP_MS}ms ${BOOK_OPEN_EASE}`,
                    '--book-rim': shade(book.tint, -0.06),
                  } as React.CSSProperties
                }
              >
                {/* Physical rear hardcover board, rounded spine heel & cream page stack */}
                <div
                  className="bcur__back-lip"
                  aria-hidden="true"
                  style={{ background: edgeColor }}
                />
                <div
                  className="bcur__spine-heel"
                  aria-hidden="true"
                  style={{ background: shade(book.tint, -0.26) }}
                />
                <div className="bcur__pages-bottom" aria-hidden="true" />
                <div className="bcur__pages-right" aria-hidden="true" />

                {/* Right-hand archival paper syllabus page revealed as cover swings open */}
                <div className="bcur__inside" aria-hidden={!flipped}>
                  <div className="bcur__inside-gutter" aria-hidden="true" />
                  <div className="bcur__inside-media">
                    <Image
                      unoptimized
                      src={book.src}
                      alt={book.alt}
                      fill
                      sizes="360px"
                      draggable={false}
                      className="bcur__inside-img"
                    />
                  </div>
                  <div className="bcur__inside-body">
                    <div className="bcur__inside-head">
                      <span className="bcur__inside-kicker">{book.kicker}</span>
                      <button
                        type="button"
                        className="bcur__flip-back"
                        aria-label="Close book"
                        tabIndex={flipped ? 0 : -1}
                        onClick={() => setFlippedIndex(null)}
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <h4 className="bcur__inside-title">{book.title}</h4>
                    <p className="bcur__inside-desc">{book.description}</p>
                    <div className="bcur__inside-tags">
                      {book.tags.map((tag) => (
                        <span key={tag} className="bcur__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={syllabusHref}
                      className="bcur__inside-link"
                      tabIndex={flipped ? 0 : -1}
                    >
                      Year-by-year details →
                    </a>
                  </div>
                </div>

                {/* Hinged hardcover flap pivoting naturally on the left spine */}
                <div
                  className="bcur__cover-hinge"
                  style={{
                    transform: flipped ? `rotateY(${openAngle}deg)` : 'rotateY(0deg)',
                    transition: calm ? 'none' : `transform ${FLIP_MS}ms ${BOOK_OPEN_EASE}`,
                  }}
                >
                  {active ? (
                    <button
                      type="button"
                      className="bcur__cover"
                      aria-label={
                        flipped
                          ? `Close ${book.kicker} ${book.title} book`
                          : `Open ${book.kicker} ${book.title} book`
                      }
                      aria-expanded={flipped}
                      tabIndex={flipped ? -1 : 0}
                      onClick={() => {
                        if (drag.wasDrag()) return;
                        setFlippedIndex((curr) => (curr === i ? null : i));
                      }}
                      style={coverStyle}
                    >
                      {coverContent}
                    </button>
                  ) : (
                    <div className="bcur__cover" style={coverStyle}>
                      {coverContent}
                    </div>
                  )}

                  {/* Inside endpaper face seen on the left cover when swung open */}
                  <button
                    type="button"
                    className="bcur__cover-endpaper"
                    aria-label={`Close ${book.kicker} ${book.title} book`}
                    tabIndex={flipped ? 0 : -1}
                    onClick={() => setFlippedIndex(null)}
                    style={{ background: shade(book.tint, -0.06) }}
                  >
                    <span className="bcur__endpaper-sheet">
                      <span className="bcur__endpaper-gutter" aria-hidden="true" />
                      <span className="bcur__endpaper-press">MEC PRESS • EDITION 2026</span>
                      <span className="bcur__endpaper-num">{book.numeral}</span>
                      <span className="bcur__endpaper-sub">{book.kicker}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {n > 1 ? (
        <div className="bcur__nav-stack">
          <div className="bcur__controls">
            <span className="bcur__counter" aria-hidden="true">
              <strong className="bcur__counter-cur">{String(index + 1).padStart(2, '0')}</strong>
              <span className="bcur__counter-tot"> / {String(n).padStart(2, '0')}</span>
            </span>
            <button
              type="button"
              className="bcur__nav-btn"
              aria-label="Previous year book"
              onClick={prev}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bcur__nav-btn"
              aria-label="Next year book"
              onClick={next}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bcur__dots">
            {items.map((book, i) => (
              <button
                key={book.id}
                type="button"
                className={`bcur__dot${i === index ? ' is-active' : ''}`}
                aria-label={`Jump to ${book.kicker}: ${book.title}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i > index ? 1 : -1, i)}
              />
            ))}
          </div>
        </div>
      ) : null}

      <div className="bcur__sr" aria-live="polite">
        {current ? `${current.kicker} ${current.title}, ${index + 1} of ${n}` : ''}
      </div>
    </div>
  );
}

function computeBookGeometry(W: number, vh: number) {
  const isMobile = W < 640;
  const isTablet = W >= 640 && W < 1024;
  const bh = isMobile
    ? Math.round(clamp(Math.min(vh * 0.46, W * 0.85), 278, 376))
    : isTablet
      ? Math.round(clamp(Math.min(vh * 0.50, W * 0.44), 330, 440))
      : Math.round(clamp(Math.min(vh * 0.56, W * 0.38), 430, 590));
  const bw = isMobile
    ? Math.round(clamp(W * 0.465, 168, 212))
    : Math.round(bh * 0.72);
  const step = isMobile
    ? Math.round(bw * 1.13)
    : isTablet
      ? Math.round(bw * 1.03)
      : Math.round(bw * 1.03);
  const stageH = bh + (isMobile ? 34 : 44);
  const topY = isMobile ? 12 : 16;
  const titleSize = clamp(Math.round(bw * 0.125), 18, 46);

  return {
    isMobile,
    bw,
    bh,
    step,
    stageH,
    topY,
    centerX: W / 2,
    sideScale: isMobile ? 0.86 : 0.84,
    farScale: 0.78,
    tiltX: 7,
    persp: Math.max(W, 900) * 1.85,
    titleSize,
  };
}

function fitBookTitleSize(title: string, baseSize: number) {
  const longestWord = title
    .trim()
    .split(/\s+/)
    .reduce((max, word) => Math.max(max, word.length), 0);
  if (longestWord <= 9) return baseSize;
  return Math.max(15, Math.round(baseSize * (9.2 / longestWord)));
}
