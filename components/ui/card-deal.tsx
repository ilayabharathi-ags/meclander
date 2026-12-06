"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

export type DealCard = {
  /** The card's face. It fills the card, so size type with container units (cqw) if you like. It's drawn twice:
   *  plain, and filled with the light while it flies. Colour it with var(--deal-bg), var(--deal-ink) and
   *  var(--deal-mute) (with your own fallbacks) and the filled copy picks up the light's colours. */
  content: ReactNode;
  /** What screen readers hear for this card. */
  label: string;
};

type Props = {
  cards: DealCard[];
  /** Grid columns on wider screens. Phones get one, full width, and scroll through it. */
  columns?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Optional card aspect ratio for the single-column phone layout. */
  mobileAspect?: number;
  /** Maximum width of the landed grid, in pixels. */
  maxGridWidth?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** The light: cards fill with it as they fly in and drain to plain a beat after landing, and it glows through the
   *  gaps after them, following the pointer. */
  tint?: string;
  /** Text colour on a card while it's filled with the light. */
  tintInk?: string;
  /** How far the cards curl in flight, in degrees across the card. */
  curl?: number;
  /** Share of the screen kept free above and below the grid. */
  headroom?: number;
  footroom?: number;
  /** Layers inside the pinned screen, under the cards. They can read --p (scroll progress), --form (how many have
   *  landed, 0 to 1) and --pan (how far a phone's stack has scrolled up, in pixels). */
  children?: ReactNode;
  className?: string;
  fallback?: ReactNode;
};

const SEG = 12;
const HALF = SEG / 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** The plain face and its tinted copy. Only flat cards need the draining mask. */
function Face({ card, curled = false }: { card: DealCard; curled?: boolean }) {
  return (
    <>
      <div className="absolute inset-0">{card.content}</div>
      {/* The same face filled with the light, shown through a soft round mask anchored at the top right corner: it
        grows to fill the card and shrinks back to drain it, its edge a wide soft curve. */}
      <div
        data-flight-tint={curled || undefined}
        className="absolute inset-0"
        style={{
          ["--deal-bg" as string]: "var(--tint)",
          ["--deal-ink" as string]: "var(--tint-ink)",
          ["--deal-mute" as string]:
            "color-mix(in srgb, var(--tint-ink) 72%, transparent)",
          ...(curled ? { opacity: 0 } : {
            maskImage:
              "radial-gradient(circle at 100% 0%, #000 calc(var(--fill) * 150% - 40%), transparent calc(var(--fill) * 150%))",
          }),
        }}
      >
        {card.content}
      </div>
    </>
  );
}

/** One strip of a card: its slice of the face, and the next strip hinged on its far edge. */
function Strip({ card, side, k }: { card: DealCard; side: 1 | -1; k: number }) {
  const a = side > 0 ? 0.5 + k / SEG : 0.5 - (k + 1) / SEG;
  const b = 1 - a - 1 / SEG;
  // Each strip overlaps its neighbours by a pixel, so no hairline shows between them.
  const pct = (v: number) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  return (
    <div
      data-hinge={side * (k === 0 ? 0.5 : 1)}
      className="absolute top-0 h-full [transform-style:preserve-3d]"
      style={{
        width: k === 0 ? `${100 / SEG}%` : "100%",
        ...(side > 0
          ? { left: k === 0 ? "50%" : "100%", transformOrigin: "0 50%" }
          : { right: k === 0 ? "50%" : "100%", transformOrigin: "100% 50%" }),
      }}
    >
      <div
        className="absolute top-0 h-full overflow-hidden"
        style={{
          left: `${(-a * SEG * 100).toFixed(3)}%`,
          width: `${SEG * 100}%`,
          borderRadius: "var(--radius)",
          clipPath: `inset(0 ${pct(b)} 0 ${pct(a)})`,
        }}
      >
        <Face card={card} curled />
      </div>
      {k + 1 < HALF && (
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          <Strip card={card} side={side} k={k + 1} />
        </div>
      )}
    </div>
  );
}

/**
 * Cards dealt into a grid on the wind. As you scroll, one card after another rises from the lower corner on its
 * side of the grid, nearly edge on, turned and curled on its inner edge like a sheet of paper, tinted by the light,
 * filling with the light as it rises, then untwists and flattens into its cell, and the light drains out of it
 * with a soft curved edge as the next one lands. The light behind the grid grows as the cards land and, once they're down, follows the pointer,
 * glowing through the gaps between them.
 */
function AnimatedCardDeal({
  cards,
  columns = 2,
  aspect = 0.6,
  mobileAspect = aspect,
  maxGridWidth = 1100,
  radius = 24,
  length = 3.6,
  tint = "#0a45ff",
  tintInk = "#ffffff",
  curl = 100,
  headroom = 0.16,
  footroom = 0.12,
  children,
  className = "",
}: Props) {
  const section = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const effects = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sec = section.current;
    const pane = panel.current;
    const overlays = effects.current;
    if (!sec || !pane || !overlays) return;
    const els = [...pane.querySelectorAll<HTMLDivElement>("[data-card]")].map(el => ({
      el,
      strips: el.children[0] as HTMLElement,
      flat: el.children[1] as HTMLElement,
      hinges: [...el.querySelectorAll<HTMLElement>("[data-hinge]")].map(node => ({ node, hinge: Number(node.dataset.hinge) })),
      flightTints: [...el.querySelectorAll<HTMLElement>("[data-flight-tint]")],
      lastRun: -1,
      lastY: Number.NaN,
    }));
    const light = pane.querySelector<HTMLDivElement>("[data-light]");
    const lightDisc = light?.firstElementChild as HTMLElement | null;
    if (!light || !lightDisc || els.length === 0) return;
    const n = els.length;
    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid: { x: number; y: number }[] = [];
    let overflow = 0;
    let side: number[] = []; // which corner each card comes from: -1 lower left, 1 lower right
    let gridCenterY = 0;
    let target = 0;
    let needsScrollRead = true;
    let lastProgress = "";
    let lastForm = "";
    let lastPan = "";
    let lastGlow = "";
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      // Phones get one column at full width; when that's taller than the screen the section grows and the stack
      // scrolls up as the cards land, so every card is seen arriving.
      const phone = W < 640;
      const cols = phone ? 1 : Math.min(columns, n, W < 960 ? 2 : columns);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(22, Math.max(12, W * 0.014));
      const availW = Math.min(W * 0.9, maxGridWidth);
      const availH = H * (1 - headroom - footroom);
      const cellWidth = (availW - gap * (cols - 1)) / cols;
      const cellHeight = (availH - gap * (rows - 1)) / rows;
      const w = phone ? Math.min(cellWidth, 520) : Math.min(cellWidth, cellHeight / aspect);
      const h = w * (phone ? mobileAspect : aspect);
      size = { w, h };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * headroom + Math.max(0, (availH - totalH) / 2) - H / 2;
      // Cards in the left half of the grid rise from the lower left corner, the rest from the lower right; in one
      // column they take turns.
      side = els.map((_, i) =>
        cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1,
      );
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      gridCenterY = top + totalH / 2;
      els.forEach(card => {
        const { el } = card;
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
        card.lastRun = -1;
        card.lastY = Number.NaN;
      });
      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      sec.style.height = `calc(${length} * 100svh + ${Math.round(overflow * 1.6)}px)`;
      needsScrollRead = true;
    };

    const start = 0.04;
    const flight = n > 1 ? (0.8 - start) / (1 + (n - 1) * 0.32) : 0.76;
    const step = flight * 0.32;
    const panStart = start + flight * 0.8;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;

      if (needsScrollRead) {
        const rect = sec.getBoundingClientRect();
        target = clamp(-rect.top / Math.max(1, rect.height - H));
        needsScrollRead = false;
      }
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 12));
      if (Math.abs(target - P) < 1e-4) P = target;

      const progress = P.toFixed(4);
      if (progress !== lastProgress) {
        overlays.style.setProperty("--p", progress);
        lastProgress = progress;
      }

      const pan = overflow * smooth(clamp((P - panStart) / (0.95 - panStart)));
      const panValue = pan.toFixed(1);
      if (panValue !== lastPan) {
        overlays.style.setProperty("--pan", panValue);
        lastPan = panValue;
      }

      let landed = 0;
      els.forEach((card, index) => {
        const { el, strips, flat, lastRun } = card;
        // Once the tint has fully drained, keep the animation state fixed.
        const run = clamp((P - start - index * step) / flight, 0, 1.35);
        const t = clamp(run);
        landed += smooth(clamp((t - 0.6) / 0.4)) / n;

        if (run === 0) {
          if (lastRun !== 0) el.hidden = true;
          card.lastRun = 0;
          card.lastY = Number.NaN;
          return;
        }

        const y = grid[index].y - pan;
        if (run === lastRun && y === card.lastY) return;
        if (lastRun <= 0) el.hidden = false;

        if (t === 1) {
          if (lastRun < 1 || y !== card.lastY) {
            el.style.transform = `translate3d(${grid[index].x}px, ${y}px, 0)`;
          }
          if (lastRun < 1) {
            strips.hidden = true;
            flat.hidden = false;
          }
        } else {
          const s = side[index];
          const e = 1 - (1 - t) ** 1.45;
          const u = 1 - e;
          const x = grid[index].x + s * W * (0.2 * u * u + 0.06 * u * e);
          const flightY = u * u * (H * 0.58 + size.h * 0.75) + 2 * u * e * (y + H * 0.3) + e * e * y;
          const z = Math.sin(Math.PI * t) * 140;
          const v = (1 - t) ** 1.5;
          const rx = 28 * v;
          const ry = -s * 62 * v ** 1.3;
          const rz = -s * 58 * v ** 1.2;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${flightY.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

          const bend = curl * (1 - t) ** 1.2;
          const isFlat = bend < 0.25;
          if (strips.hidden !== isFlat) {
            strips.hidden = isFlat;
            flat.hidden = !isFlat;
          }
          if (!isFlat) {
            const inner = bend / HALF;
            for (const { node, hinge } of card.hinges) {
              const turn = Math.sign(hinge) === s ? inner * 0.08 : inner;
              node.style.transform = `rotateY(${(hinge * turn).toFixed(2)}deg)`;
            }
          }
        }
        if (run !== lastRun) {
          const fill = (smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)))).toFixed(3);
          if (strips.hidden) flat.style.setProperty("--fill", fill);
          else for (const tint of card.flightTints) tint.style.opacity = fill;
        }
        card.lastRun = run;
        card.lastY = y;
      });

      const form = landed.toFixed(3);
      if (form !== lastForm) {
        overlays.style.setProperty("--form", form);
        light.style.opacity = form;
        lastForm = form;
      }

      // Move a prepainted gradient instead of repainting its center on pointer motion.
      const k = 1 - Math.exp(-dt * 8);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      const glowTransform = `translate3d(${glow.x.toFixed(1)}px, ${glow.y.toFixed(1)}px, 0)`;
      if (glowTransform !== lastGlow) {
        lightDisc.style.transform = glowTransform;
        lastGlow = glowTransform;
      }

      const moving = target !== P || Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = false;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        needsScrollRead = true;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);
    const onScroll = () => {
      needsScrollRead = true;
      wake();
    };
    addEventListener("scroll", onScroll, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = gridCenterY;
      wake();
    };
    onLeave();
    pane.addEventListener("pointermove", onMove);
    pane.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("scroll", onScroll);
      ro.disconnect();
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
    };
  }, [cards.length, columns, aspect, mobileAspect, maxGridWidth, length, curl, headroom, footroom]);

  return (
    <div
      ref={section}
      className={`relative ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panel}
        className="sticky top-0 h-svh overflow-hidden"
        style={
          {
            "--tint": tint,
            "--tint-ink": tintInk,
            "--radius": `${radius}px`,
          } as CSSProperties
        }
      >
        <div
          ref={effects}
          data-deal-effects
          className="absolute inset-0"
          style={{ "--p": 0, "--form": 0, "--pan": 0 } as CSSProperties}
        >
          {children}
        </div>
        {/* The light behind the grid: grows as the cards land, follows the pointer, shows through the gaps. */}
        <div
          data-light
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ opacity: 0 }}
        >
          <span
            className="absolute left-1/2 top-1/2 size-[68vmax] -mt-[34vmax] -ml-[34vmax] will-change-transform"
            style={{
              background: "radial-gradient(circle 34vmax, color-mix(in srgb, var(--tint) 90%, white) 0%, color-mix(in srgb, var(--tint) 45%, transparent) 38%, transparent 70%)",
            }}
          />
        </div>
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0 [transform-style:preserve-3d]"
          aria-hidden="true"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              data-card
              hidden
              className="absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]"
            >
              {/* Bent, the card is a chain of strips; flat, it's one face, so no seam shows along its edges. */}
              <div
                data-strips
                className="absolute inset-0 [transform-style:preserve-3d]"
              >
                <Strip card={card} side={1} k={0} />
                <Strip card={card} side={-1} k={0} />
              </div>
              <div
                data-flat
                hidden
                className="absolute inset-0 overflow-hidden"
                style={{ borderRadius: "var(--radius)" }}
              >
                <Face card={card} />
              </div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const motionMedia = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";

function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia(motionMedia);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function CardDeal({ fallback, ...props }: Props) {
  const animate = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionMedia).matches,
    () => false,
  );

  if (animate && props.cards.length) return <AnimatedCardDeal {...props} />;

  return fallback ?? (
    <div className="grid gap-4">
      {props.cards.map((card, index) => <div key={index}>{card.content}</div>)}
    </div>
  );
}

export default CardDeal;
