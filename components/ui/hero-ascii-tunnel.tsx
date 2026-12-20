"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// VanishRun — a full-bleed ASCII perspective corridor. A fixed count of
// superellipse ("squircle") rings sit at evenly-spaced world depths and
// advance toward the viewer every frame (z -= speed*dt), wrapping back to
// the far plane once they pass the near clip so the ring count and spacing
// never change.
// ---------------------------------------------------------------------------

const RAMP = " .:-=+*#%@"; // 10-step density ramp, index 0 = blank
const RING_COUNT = 16;
const Z_NEAR = 0.55;
const Z_FAR = 6.2;
const CYCLE_SECONDS = 3.4; // time for one ring to travel Z_FAR -> Z_NEAR
const RING_SPEED = (Z_FAR - Z_NEAR) / CYCLE_SECONDS;
const WORLD_A = 1.55; // squircle half-width, world units
const WORLD_B = 1; // squircle half-height, world units
const SQUIRCLE_EXP = 0.5; // 2/n with n=4 — rounded-rect-ish ring
const DT_MAX = 0.05;
const CONTENT_FEATHER_PX = 64; // soft falloff distance beyond the children's box

export interface VanishRunProps {
  /** grid cell size in px */
  cellSize?: number;
  /** headline / CTA centered at the vanishing point */
  children?: ReactNode;
  /** extra classes merged onto the rendered root element */
  className?: string;
  /** extra inline styles on the rendered root element */
  style?: CSSProperties;
  /** accessible label for the section landmark */
  ariaLabel?: string;
}

export function VanishRun({
  cellSize = 13,
  children,
  className = "",
  style,
  ariaLabel = "Interactive ASCII tunnel spotlight",
}: VanishRunProps) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let fg = "currentColor";
    let activeCellSize = cellSize;
    let cellW = cellSize;
    let cellH = cellSize;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let sized = false;
    let ready = false;
    let disposed = false;
    let inView = false;

    let rMinRow = 0;
    let rMaxRow = 0;
    let rMinCol = 0;
    let rMaxCol = 0;
    let renderCx = 0;
    let renderCy = 0;
    let worldA = WORLD_A;
    let worldB = WORLD_B;
    let isPortrait = false;
    let K1 = 0;
    let rootW = 0;
    let rootH = 0;

    // -- hot-path state: locals only, never React state ---------------------
    let raf = 0;
    let last = 0;

    const content = contentRef.current;
    const hasContent = !!content;
    let contentW = 0;
    let contentH = 0;
    const measureContent = () => {
      if (!content) return;
      const r = content.getBoundingClientRect();
      contentW = r.width;
      contentH = r.height;
    };
    measureContent();
    const contentRO = content ? new ResizeObserver(measureContent) : null;
    if (content) contentRO?.observe(content);

    let depthBuf = new Float32Array(0);
    let charBuf = new Uint8Array(0);
    let ringFadeBuf = new Float32Array(0);

    const smoothstep01 = (v: number) => {
      const t = Math.min(1, Math.max(0, v));
      return t * t * (3 - 2 * t);
    };

    let pointsPerRing = 96;
    const ringZ = new Float32Array(RING_COUNT);
    for (let i = 0; i < RING_COUNT; i++) {
      ringZ[i] = Z_NEAR + (i * (Z_FAR - Z_NEAR)) / RING_COUNT;
    }

    const readTokens = () => {
      fg = getComputedStyle(canvas).color;
    };

    const measureCell = (fontFamily: string, sizePx: number) => {
      const off = document.createElement("canvas");
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.font = `${sizePx}px ${fontFamily}`;
      cellW = Math.max(4, octx.measureText("MMMMMMMMMM").width / 10);
      cellH = sizePx;
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (width < 2 || height < 2) {
        sized = false;
        return;
      }
      isPortrait = width < height;
      activeCellSize = width < 640 ? Math.min(cellSize, 10.5) : cellSize;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const fontFamily = getComputedStyle(canvas).fontFamily;
      measureCell(fontFamily, activeCellSize);
      ctx.font = `${activeCellSize}px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      rootW = width;
      rootH = height;

      cols = Math.max(4, Math.floor(width / cellW));
      rows = Math.max(6, Math.floor(height / cellH));

      rMinRow = 0;
      rMaxRow = rows;
      rMinCol = 0;
      rMaxCol = cols;

      const renderW = rMaxCol * cellW;
      const renderH = rMaxRow * cellH;
      renderCx = renderW / 2;
      renderCy = renderH / 2;
      const minRenderPx = Math.min(renderW, renderH);

      if (isPortrait) {
        worldA = 0.94;
        worldB = Math.min(1.48, Math.max(1.16, (renderH / renderW) * 0.72));
        K1 = renderW * 0.56;
        pointsPerRing = Math.min(
          260,
          Math.max(148, Math.round(Math.max(renderW, renderH) / 3.2)),
        );
      } else {
        worldA = WORLD_A;
        worldB = WORLD_B;
        K1 = minRenderPx * 0.46;
        pointsPerRing = Math.min(260, Math.max(110, Math.round(minRenderPx / 4.5)));
      }

      depthBuf = new Float32Array(cols * rows);
      charBuf = new Uint8Array(cols * rows);
      ringFadeBuf = new Float32Array(cols * rows);
      sized = true;
    };

    const draw = () => {
      if (!sized) return;
      const w = cols * cellW;
      const h = rows * cellH;
      ctx.clearRect(0, 0, w, h);
      depthBuf.fill(0);
      charBuf.fill(0);
      ringFadeBuf.fill(0);

      const cx = renderCx;
      const cy = renderCy;
      const thetaStep = (Math.PI * 2) / pointsPerRing;

      for (let i = 0; i < RING_COUNT; i++) {
        const z = ringZ[i];
        const ooz = 1 / z;
        const depthT = Math.min(
          1,
          Math.max(0, 1 - (z - Z_NEAR) / (Z_FAR - Z_NEAR)),
        );
        const farFade = smoothstep01(depthT / 0.12);
        const nearFade = 1 - smoothstep01((depthT - 0.8) / 0.2);
        const ringFade = farFade * nearFade;
        if (ringFade <= 0.01) continue;

        const li = Math.min(
          RAMP.length - 1,
          Math.max(1, Math.round(Math.pow(depthT, 0.85) * (RAMP.length - 1))),
        );

        for (let p = 0; p < pointsPerRing; p++) {
          const theta = p * thetaStep;
          const cosT = Math.cos(theta);
          const sinT = Math.sin(theta);
          const wx =
            worldA * Math.sign(cosT) * Math.pow(Math.abs(cosT), SQUIRCLE_EXP);
          const wy =
            worldB * Math.sign(sinT) * Math.pow(Math.abs(sinT), SQUIRCLE_EXP);

          const px = cx + K1 * ooz * wx;
          const py = cy + K1 * ooz * wy;
          const col = Math.round(px / cellW);
          const row = Math.round(py / cellH);
          if (
            col < rMinCol ||
            col >= rMaxCol ||
            row < rMinRow ||
            row >= rMaxRow
          )
            continue;

          const idx = row * cols + col;
          if (ooz > depthBuf[idx]) {
            depthBuf[idx] = ooz;
            charBuf[idx] = li + 1;
            ringFadeBuf[idx] = ringFade;
          }
        }
      }

      const hasContentBox = hasContent && contentW > 0 && contentH > 0;
      const contentCx = rootW / 2;
      const contentCy = rootH / 2;
      const innerHalfW = isPortrait ? contentW * 0.48 : contentW / 2;
      const innerHalfH = isPortrait ? contentH * 0.52 : contentH / 2;
      const contentFeather = isPortrait ? 30 : CONTENT_FEATHER_PX;
      const edgeFeatherX = isPortrait
        ? Math.min(44, Math.max(14, rootW * 0.05))
        : Math.min(120, Math.max(40, rootW * 0.08));
      const edgeFeatherY = isPortrait
        ? Math.min(72, Math.max(28, rootH * 0.09))
        : Math.min(140, Math.max(64, rootH * 0.14));

      ctx.fillStyle = fg;
      for (let row = rMinRow; row < rMaxRow; row++) {
        for (let col = rMinCol; col < rMaxCol; col++) {
          const idx = row * cols + col;
          const ci = charBuf[idx];
          if (ci === 0) continue;
          const li = ci - 1;
          let alpha = (0.38 + (li / (RAMP.length - 1)) * 0.62) * ringFadeBuf[idx];
          const px = col * cellW + cellW / 2;
          const py = row * cellH + cellH / 2;
          const edgeAtten =
            smoothstep01(Math.min(px, rootW - px) / edgeFeatherX) *
            smoothstep01(Math.min(py, rootH - py) / edgeFeatherY);
          alpha *= edgeAtten;
          if (alpha <= 0.015) continue;
          if (hasContentBox) {
            const dx = Math.max(Math.abs(px - contentCx) - innerHalfW, 0);
            const dy = Math.max(Math.abs(py - contentCy) - innerHalfH, 0);
            const dist = Math.sqrt(dx * dx + dy * dy);
            const atten = smoothstep01(dist / contentFeather);
            if (atten <= 0.02) continue;
            alpha *= atten;
          }
          ctx.globalAlpha = alpha;
          ctx.fillText(RAMP[li], px, py);
        }
      }
      ctx.globalAlpha = 1;
    };

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeTimer = null;
        resize();
        if (reduced) draw();
      }, 150);
    };

    const loop = (now: number) => {
      raf = 0;
      if (disposed || !inView || document.hidden) return;
      const dt = last ? Math.min(DT_MAX, (now - last) / 1000) : 1 / 60;
      last = now;
      for (let i = 0; i < RING_COUNT; i++) {
        ringZ[i] -= RING_SPEED * dt;
        if (ringZ[i] < Z_NEAR) ringZ[i] += Z_FAR - Z_NEAR;
      }
      draw();
      if (!document.hidden && inView) raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!disposed && inView && !reduced && ready && !document.hidden && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          readTokens();
          if (reduced && ready) draw();
          startLoop();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "160px 0px" },
    );
    io.observe(root);

    const onVis = () => {
      startLoop();
    };
    const mo = new MutationObserver(() => {
      readTokens();
      if (reduced) draw();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    void document.fonts.ready.then(() => {
      if (disposed) return;
      readTokens();
      resize();
      ready = true;
      draw();
      startLoop();
    });

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (resizeTimer) clearTimeout(resizeTimer);
      io.disconnect();
      mo.disconnect();
      contentRO?.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [cellSize]);

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel}
      style={{ backgroundColor: "#ffffff", ...style }}
      className={cn(
        "mec-ascii-tunnel mec-light-section relative isolate min-h-[100svh] w-full overflow-hidden bg-white font-mono text-[var(--mec-light-ink)]",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        }}
        className="absolute inset-0 block h-full w-full text-[var(--mec-light-ink)]"
      />
      {children ? (
        <div
          ref={contentRef}
          className="absolute left-1/2 top-1/2 z-10 flex w-max max-w-[min(calc(100vw-2.5rem),56rem)] flex-col items-center gap-4 sm:gap-6 px-4 text-center"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}

export default VanishRun;
