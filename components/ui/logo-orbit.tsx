/*
 * Logo Orbit, adapted from xevrion lab.
 * https://lab.xevrion.dev/lab/logo-orbit
 */

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "motion/react";

export type LogoOrbitItem = {
  label: string;
  icon: ReactNode;
  /* Brand color shown on hover when it has enough contrast. */
  color?: string;
};

type Orbit = {
  items: LogoOrbitItem[];
  /* Diameter as a share of the square stage. */
  radius: number;
  /* Seconds per lap; negative reverses direction. */
  lap: number;
};

type LogoOrbitProps = {
  orbits: Orbit[];
  children: ReactNode;
  className?: string;
  iconSize?: number;
  paused?: boolean;
  showTracks?: boolean;
};

const BRAKE = 4;

export function LogoOrbit({
  orbits,
  children,
  className,
  iconSize = 48,
  paused = false,
  showTracks = false,
}: LogoOrbitProps) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hovering = useRef(false);
  const [active, setActive] = useState<string | null>(null);

  const flat = orbits.flatMap((orbit, r) =>
    orbit.items.map((item, i) => ({ item, r, i, n: orbit.items.length })),
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const turns = orbits.map(() => 0);
    let speed = 1;
    let frame = 0;
    let visible = true;
    let last = performance.now();

    const place = () => {
      const w = stage.offsetWidth;
      const h = stage.offsetHeight;
      flat.forEach(({ r, i, n }, k) => {
        const el = itemRefs.current[k];
        if (!el) return;
        const angle = turns[r]! + (i / n) * Math.PI * 2;
        const radius = (orbits[r]!.radius * Math.min(w, h)) / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const depth = Math.sin(angle);
        const near = (depth + 1) / 2;
        el.style.transform = `translate(${(w / 2 + x).toFixed(1)}px, ${(h / 2 + y).toFixed(1)}px) translate(-50%, -50%) scale(${(0.86 + near * 0.19).toFixed(3)})`;
        el.style.opacity = (0.88 + near * 0.12).toFixed(3);
        el.style.zIndex = depth > 0 ? "3" : "1";
      });
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const target = hovering.current ? 0 : 1;
      speed += (target - speed) * (1 - Math.exp(-BRAKE * dt));
      orbits.forEach((orbit, r) => {
        turns[r]! += ((Math.PI * 2) / orbit.lap) * dt * speed;
      });
      place();
      frame = visible ? requestAnimationFrame(step) : 0;
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(stage);
    if (paused || reduceMotion) return () => ro.disconnect();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    });
    io.observe(stage);
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
    };
    // flat is derived from orbits
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orbits, paused, reduceMotion]);

  return (
    <div
      data-slot="logo-orbit"
      ref={stageRef}
      className={cn("relative isolate mx-auto aspect-square w-full max-w-5xl", className)}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
        setActive(null);
      }}
    >
      {showTracks && orbits.map(({ radius }) => (
        <div
          key={radius}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square -translate-1/2 rounded-full border-2 border-dotted border-slate-300"
          style={{ width: `${radius * 100}%` }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 z-2 grid place-items-center px-[18%] text-center *:pointer-events-auto">
        {children}
      </div>

      {flat.map(({ item }, k) => {
        const on = active === item.label;

        return (
          <div
            key={item.label}
            data-slot="logo-orbit-item"
            ref={(el) => {
              itemRefs.current[k] = el;
            }}
            data-on={on}
            className="absolute top-0 left-0 will-change-transform data-[on=true]:z-4! data-[on=true]:opacity-100!"
          >
            <button
              type="button"
              aria-label={item.label}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setActive(item.label);
              }}
              onPointerLeave={() => setActive(null)}
              onClick={() => setActive(on ? null : item.label)}
              onFocus={() => {
                hovering.current = true;
                setActive(item.label);
              }}
              onBlur={() => {
                hovering.current = false;
                setActive(null);
              }}
              className="relative grid touch-manipulation place-items-center rounded-full bg-card text-foreground border border-neutral-200 shadow-sm outline-hidden transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring"
              style={{ width: iconSize, height: iconSize }}
            >
              <span
                className="grid size-[62%] place-items-center transition-[color,scale] duration-200 ease-out *:size-full"
                style={{ color: item.color, scale: on ? "1.12" : "1" }}
              >
                {item.icon}
              </span>
              <span
                data-slot="logo-orbit-label"
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background transition-[opacity,translate] duration-150 ease-out",
                  on ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
                )}
              >
                {item.label}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
