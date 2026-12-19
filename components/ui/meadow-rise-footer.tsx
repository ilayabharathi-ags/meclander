"use client"

import { ArrowUpRight, Mail, LoaderCircle, Check } from 'lucide-react';
import './meadow-rise-footer.css';

// Meadow Rise Footer — a closing call-to-action and site footer set in a range
// of soft green hills. A serif-italic headline floats in a pale sky; below it
// six ridges of grass roll away into haze, and the nearest hill darkens into
// the ground the footer's links sit on.
//
// Storyboard. Before the footer is seen it is only pale fog over dark ground.
// When it arrives a pencil-thin horizon draws out from the centre, then the
// hills rise through it back to front, each on its own spring, while the fog
// lifts off them. The headline rises out of a mask word by word and its accent
// phrase is written in, in italic, a beat later. The call to action settles,
// the brand mark draws its petals, the link columns step up, and faint
// wildflowers sketch themselves into the ground behind the footer. Afterwards
// the scene keeps breathing: mist drifts between the ridges, the light follows
// the pointer across the sky, the hills shift in parallax by depth, and the
// range settles into place as the page scrolls down to it.
//
// The scene is loaded near the footer. Hills are painted once per size into offscreen
// canvases (a per-pixel pass: slope lighting, mottled grass, grain and aerial
// haze) and composited each frame, so motion costs a few drawImage calls. The
// styles are a scoped <style> where every rule is .mrf- prefixed, and nothing
// is fetched: faces come from the host page or the fallback stacks.

import * as React from "react"

export interface MeadowPalette {
  /** Sky at the top, and at the horizon. */
  sky: [string, string]
  /** What distance fades into. Usually a touch darker than the horizon. */
  haze: string
  /** The light that follows the pointer. */
  glow: string
  /** Hills from farthest to nearest, each [lit, shadow]. */
  hills: [string, string][]
  /** The footer ground the nearest hill darkens into. */
  ground: string
  /** Headline colour, and the supporting line under it. */
  ink: string
  sub: string
  /** Call-to-action pill and its label. */
  pill: string
  pillInk: string
  /** Footer text, muted text, hairlines. */
  text: string
  muted: string
  line: string
  /** A sun-less sky with stars and a moon. */
  night?: boolean
}

export type MeadowTheme = "meadow" | "golden" | "moonlit"

export type MeadowPreset = "auto" | MeadowTheme

export interface MeadowLink {
  label: string
  href?: string
}

export interface MeadowColumn {
  title: string
  links: MeadowLink[]
}

export type MeadowSocialIcon = "linkedin" | "instagram" | "facebook" | "x" | "youtube"

export interface MeadowSocial {
  icon: MeadowSocialIcon
  href?: string
  /** Accessible name. Defaults to the network's name. */
  label?: string
}

export interface MeadowRiseFooterProps {
  id?: string
  children?: React.ReactNode
  /** Brand name beside the mark, and in the default headline and copyright. */
  name?: string
  /** Where the brand links to. */
  brandHref?: string
  /** Replace the built-in petal mark. */
  logo?: React.ReactNode
  /** Headline. Wrap words in *asterisks* for the serif italic accent; "
" breaks the line. */
  heading?: string
  /** The line under the headline. "" hides it. */
  subheading?: string
  /** The pill under the headline. null hides it. */
  cta?: { label: string; href?: string } | null
  /** The line under the brand. "" hides it. */
  tagline?: string
  /** Additional content under the brand and tagline. */
  brandDetails?: React.ReactNode
  /** Show the email signup. Defaults to true. */
  newsletter?: boolean
  /** Placeholder for the email field. */
  placeholder?: string
  /** Called with a valid address. Return a promise to hold the sending state; throw to show an error. */
  onSubscribe?: (email: string) => void | Promise<void>
  /** Shown once subscribed. */
  successMessage?: string
  /** Link columns. */
  columns?: MeadowColumn[]
  /** Heading over the social icons. "" hides the heading. */
  socialTitle?: string
  /** Social icons. [] hides the column. */
  socials?: MeadowSocial[]
  /** Bottom-left line. Defaults to "© <year> <name>. All rights reserved." */
  copyright?: string
  /** Bottom-right links. */
  legal?: MeadowLink[]
  /** Colours. "auto" is meadow, or moonlit under a .dark ancestor. */
  preset?: MeadowPreset
  /** Colour overrides, merged over the preset. */
  palette?: MeadowPaletteOverrides
  /** Which range of hills to grow. Any integer. */
  seed?: number
  /** Thickness of the drifting mist, 0–1. Defaults to 0.55. */
  mist?: number
  /** Mist speed. 0 holds it still and lets the canvas sleep. Defaults to 1. */
  drift?: number
  /** Pointer parallax and the light that follows the pointer. Defaults to true. */
  interactive?: boolean
  /** Hills settle into place as the page scrolls to the footer. Defaults to true. */
  scrollParallax?: boolean
  /** Wildflower line drawings in the footer ground. Defaults to true. */
  botanicals?: boolean
  /** Least height of the whole footer. A definite length. */
  height?: string
  /** Height of the sky-and-hills band. A definite length. */
  heroHeight?: string
  /** Widest the content gets. */
  maxWidth?: string
  /** Face for everything but the accent. */
  fontFamily?: string
  /** Face for the italic accent. */
  serifFamily?: string
  /** Extra root class names. */
  className?: string
  /** Shared layout class for the foreground wrappers. */
  contentClassName?: string
}

/** Any subset of a palette, merged over the preset. */
export interface MeadowPaletteOverrides {
  sky?: [string, string]
  haze?: string
  glow?: string
  hills?: [string, string][]
  ground?: string
  ink?: string
  sub?: string
  pill?: string
  pillInk?: string
  text?: string
  muted?: string
  line?: string
  night?: boolean
}

interface MeadowPaletteMap {
  meadow: MeadowPalette
  golden: MeadowPalette
  moonlit: MeadowPalette
}

const PRESETS: MeadowPaletteMap = {
  meadow: {
    sky: ["#f4f4ef", "#e9ece3"],
    haze: "#e3e7dc",
    glow: "#fffbef",
    hills: [
      ["#b7c2ab", "#9fac95"],
      ["#a3b384", "#7d8f63"],
      ["#93a964", "#677c42"],
      ["#829a52", "#556a33"],
      ["#6c8240", "#415325"],
      ["#4d5d2c", "#283318"],
    ],
    ground: "#253019",
    ink: "#11140d",
    sub: "#3b4234",
    pill: "#ffffff",
    pillInk: "#11140d",
    text: "#eef1e6",
    muted: "#a9b49c",
    line: "rgba(238, 241, 230, 0.16)",
  },
  golden: {
    sky: ["#f7eee2", "#f1dcc0"],
    haze: "#ecd6b9",
    glow: "#ffe2b0",
    hills: [
      ["#cdb79d", "#b49f88"],
      ["#bba774", "#968653"],
      ["#a99f57", "#7c743a"],
      ["#94904a", "#64622c"],
      ["#767839", "#4a4c20"],
      ["#4f5126", "#2b2c14"],
    ],
    ground: "#272712",
    ink: "#1d140b",
    sub: "#4d3f2d",
    pill: "#fffaf2",
    pillInk: "#1d140b",
    text: "#f6efe0",
    muted: "#bdb294",
    line: "rgba(246, 239, 224, 0.16)",
  },
  moonlit: {
    sky: ["#121a26", "#27324a"],
    haze: "#2a3549",
    glow: "#c9d8ff",
    hills: [
      ["#3b4859", "#2e3a4a"],
      ["#33443f", "#253432"],
      ["#2d3f33", "#1f2d25"],
      ["#26382b", "#19281e"],
      ["#1e2e22", "#132017"],
      ["#162319", "#0c150f"],
    ],
    ground: "#0d1510",
    ink: "#eef0e8",
    sub: "#b4bdb0",
    pill: "#eef0e8",
    pillInk: "#0d1510",
    text: "#e7ebe1",
    muted: "#8d9a8a",
    line: "rgba(231, 235, 225, 0.13)",
    night: true,
  },
}

const DEFAULT_COLUMNS: MeadowColumn[] = [
  { title: "Navigate", links: [{ label: "Home" }, { label: "About" }, { label: "Stories" }, { label: "Services" }] },
  { title: "Company", links: [{ label: "Careers" }, { label: "Press" }, { label: "Partners" }] },
  { title: "Support", links: [{ label: "Contact" }, { label: "FAQs" }] },
]

const DEFAULT_SOCIALS: MeadowSocial[] = [
  { icon: "linkedin" },
  { icon: "instagram" },
  { icon: "facebook" },
  { icon: "x" },
]

const DEFAULT_LEGAL: MeadowLink[] = [{ label: "Privacy Policy" }, { label: "Terms of Use" }]

interface MeadowSocialNameMap {
  linkedin: string
  instagram: string
  facebook: string
  x: string
  youtube: string
}

const SOCIAL_NAMES: MeadowSocialNameMap = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
  x: "X",
  youtube: "YouTube",
}

const SANS_STACK = 'var(--font-primary)'
const SERIF_STACK = 'var(--font-primary)'

// #region scene
// Everything the scene and the form compute, kept free of the DOM so the test
// can run it directly.

import { mrfRng } from "./meadow-rise-scene-math"

export { mrfRng, mrfHex, mrfClamp, mrfSmooth, mrfEase, mrfNoiseTable, mrfSample, mrfLayerSpec, mrfCrestAt, mrfSeamAt, mrfShade, mrfPaintLayer, mrfMistBand, mrfArrival } from "./meadow-rise-scene-math"
export type { MrfDome, MrfLayerSpec, MrfPaintOptions } from "./meadow-rise-scene-math"

export function mrfIsEmail(v: string) {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v.trim())
}

export interface MrfHeadingWord {
  text: string
  accent: boolean
}

/** "Take the *first step*
with X today." → lines of words, accent marked. */
export function mrfParseHeading(src: string) {
  return src.split("\n").map((line) => {
    const words = [] as MrfHeadingWord[]
    line.split("*").forEach((seg, k) => {
      for (const w of seg.split(/\s+/)) if (w) words.push({ text: w, accent: k % 2 === 1 })
    })
    return words
  })
}

export interface MrfStem {
  stem: string
  parts: string[]
  /** Base of the stem, for the sway origin. */
  x: number
  /** 0–1, staggers the draw-in. */
  order: number
}

const f1 = (v: number) => (Math.round(v * 10) / 10).toString()

/** Wildflower line drawings in a 1200 × 420 box: stems, leaves, and a head on each. */
export function mrfBotany(seed: number, count: number) {
  const rnd = mrfRng(seed * 31 + 5)
  const out = [] as MrfStem[]
  const B = 420
  for (let k = 0; k < count; k++) {
    const x = 70 + (k + 0.2 + rnd() * 0.6) * (1060 / count)
    const hgt = 150 + rnd() * 230
    const lean = (rnd() - 0.5) * 110
    const ax = x
    const ay = B
    const bx = x + lean
    const by = B - hgt
    const cx = x + lean * 0.1 + (rnd() - 0.5) * 40
    const cy = B - hgt * 0.55
    const at = (t: number) => [
      (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx,
      (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by,
    ]
    const tan = (t: number) => {
      const dx = 2 * (1 - t) * (cx - ax) + 2 * t * (bx - cx)
      const dy = 2 * (1 - t) * (cy - ay) + 2 * t * (by - cy)
      const l = Math.hypot(dx, dy) || 1
      return [dx / l, dy / l]
    }
    const parts = [] as string[]
    // Leaves: almond loops alternating sides up the lower stem.
    const leaves = 2 + Math.floor(rnd() * 3)
    for (let j = 0; j < leaves; j++) {
      const t = 0.14 + j * (0.55 / leaves) + rnd() * 0.05
      const [px, py] = at(t)
      const [tx, ty] = tan(t)
      const side = j % 2 ? 1 : -1
      const ang = 0.75 * side
      const dx = tx * Math.cos(ang) - ty * Math.sin(ang)
      const dy = tx * Math.sin(ang) + ty * Math.cos(ang)
      const len = 26 + rnd() * 30
      const ex = px + dx * len
      const ey = py + dy * len
      const nx = -dy * len * 0.28
      const ny = dx * len * 0.28
      const mx = (px + ex) / 2
      const my = (py + ey) / 2
      parts.push(
        "M" + f1(px) + " " + f1(py) + "Q" + f1(mx + nx) + " " + f1(my + ny) + " " + f1(ex) + " " + f1(ey) +
          "Q" + f1(mx - nx) + " " + f1(my - ny) + " " + f1(px) + " " + f1(py) +
          "M" + f1(px + dx * len * 0.15) + " " + f1(py + dy * len * 0.15) + "L" + f1(px + dx * len * 0.75) + " " + f1(py + dy * len * 0.75),
      )
    }
    const kind = Math.floor(rnd() * 4)
    if (kind === 0) {
      // An open flower: six petals round a small eye.
      const r = 15 + rnd() * 9
      const rot = rnd() * 6.28
      for (let p = 0; p < 6; p++) {
        const a = rot + (p / 6) * 6.2832
        const ux = Math.cos(a)
        const uy = Math.sin(a)
        const sx = bx + ux * r * 0.22
        const sy = by + uy * r * 0.22
        const ex = bx + ux * r
        const ey = by + uy * r
        const w = r * 0.42
        parts.push(
          "M" + f1(sx) + " " + f1(sy) + "C" + f1(sx + ux * r * 0.3 - uy * w) + " " + f1(sy + uy * r * 0.3 + ux * w) + " " +
            f1(ex - uy * w * 0.6) + " " + f1(ey + ux * w * 0.6) + " " + f1(ex) + " " + f1(ey) +
            "C" + f1(ex + uy * w * 0.6) + " " + f1(ey - ux * w * 0.6) + " " + f1(sx + ux * r * 0.3 + uy * w) + " " +
            f1(sy + uy * r * 0.3 - ux * w) + " " + f1(sx) + " " + f1(sy),
        )
      }
      const e = r * 0.2
      parts.push("M" + f1(bx - e) + " " + f1(by) + "a" + f1(e) + " " + f1(e) + " 0 1 0 " + f1(e * 2) + " 0a" + f1(e) + " " + f1(e) + " 0 1 0 " + f1(-e * 2) + " 0")
    } else if (kind === 1) {
      // A seed head: fine radial threads tipped with ticks.
      const r = 16 + rnd() * 8
      const n = 16
      let d = ""
      for (let p = 0; p < n; p++) {
        const a = (p / n) * 6.2832 + rnd() * 0.15
        const ux = Math.cos(a)
        const uy = Math.sin(a)
        const ex = bx + ux * r
        const ey = by + uy * r
        d += "M" + f1(bx + ux * 2) + " " + f1(by + uy * 2) + "L" + f1(ex) + " " + f1(ey)
        d += "M" + f1(ex - uy * 2.6) + " " + f1(ey + ux * 2.6) + "L" + f1(ex + uy * 2.6) + " " + f1(ey - ux * 2.6)
      }
      parts.push(d)
    } else if (kind === 2) {
      // A grass ear: small paired husks up the last stretch of stem.
      const [tx, ty] = tan(1)
      for (let p = 0; p < 6; p++) {
        const along = p * 7
        const px = bx - tx * along
        const py = by - ty * along
        for (const side of [-1, 1]) {
          const ang = 0.5 * side
          const dx = tx * Math.cos(ang) - ty * Math.sin(ang)
          const dy = tx * Math.sin(ang) + ty * Math.cos(ang)
          const len = 10 - p * 0.6
          const ex = px + dx * len
          const ey = py + dy * len
          parts.push("M" + f1(px) + " " + f1(py) + "Q" + f1(px + dx * len * 0.5 - dy * 2.5 * side) + " " + f1(py + dy * len * 0.5 + dx * 2.5 * side) + " " + f1(ex) + " " + f1(ey))
        }
      }
    } else {
      // A closed bud: a teardrop with a calyx.
      const [tx, ty] = tan(1)
      const L = 18 + rnd() * 8
      const w = L * 0.42
      const ex = bx + tx * L
      const ey = by + ty * L
      parts.push(
        "M" + f1(bx) + " " + f1(by) + "C" + f1(bx - ty * w) + " " + f1(by + tx * w) + " " + f1(ex - ty * w * 0.5) + " " + f1(ey + tx * w * 0.5) + " " + f1(ex) + " " + f1(ey) +
          "C" + f1(ex + ty * w * 0.5) + " " + f1(ey - tx * w * 0.5) + " " + f1(bx + ty * w) + " " + f1(by - tx * w) + " " + f1(bx) + " " + f1(by),
        "M" + f1(bx - ty * 7) + " " + f1(by + tx * 7) + "Q" + f1(bx + tx * 4) + " " + f1(by + ty * 4) + " " + f1(bx + ty * 7) + " " + f1(by - tx * 7),
      )
    }
    out.push({
      stem: "M" + f1(ax) + " " + f1(ay) + "Q" + f1(cx) + " " + f1(cy) + " " + f1(bx) + " " + f1(by),
      parts,
      x: ax,
      order: k / Math.max(1, count - 1),
    })
  }
  return out
}
// #endregion

const SOCIAL_ICONS = {
  linkedin: (
    <path
      fill="currentColor"
      d="M5 3.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.2 9.4h3.6V20.6H3.2V9.4Zm5.9 0h3.45v1.53h.05c.48-.9 1.66-1.85 3.41-1.85 3.65 0 4.32 2.4 4.32 5.52v6H16.7v-5.32c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81v5.41H9.1V9.4Z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.2" cy="6.8" r="0.4" fill="currentColor" />
    </g>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.6 21v-7.6h2.55l.4-3h-2.95V8.5c0-.86.25-1.45 1.48-1.45h1.57V4.36A21 21 0 0 0 14.36 4.2c-2.27 0-3.82 1.39-3.82 3.93v2.27H8v3h2.54V21h3.06Z"
    />
  ),
  x: (
    <path
      fill="currentColor"
      d="M17.2 3.75h2.9l-6.34 7.25 7.46 9.25h-5.84l-4.57-5.66-5.23 5.66H2.68l6.78-7.75L2.3 3.75h5.99l4.13 5.2 4.78-5.2Zm-1.02 14.84h1.6L7.39 5.32H5.66l10.52 13.27Z"
    />
  ),
  youtube: (
    <path
      fill="currentColor"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"
    />
  ),
}

function PetalMark() {
  return (
    <svg className="mrf-mark" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <circle className="mrf-draw" cx="16" cy="16" r="14.6" pathLength={1} style={{ "--d": 1250 } as React.CSSProperties} />
      <g className="mrf-petals">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <ellipse
            key={k}
            className="mrf-draw"
            cx="16"
            cy="10.4"
            rx="2.9"
            ry="5.6"
            pathLength={1}
            transform={"rotate(" + k * 45 + " 16 16)"}
            style={{ "--d": 1330 + k * 55 } as React.CSSProperties}
          />
        ))}
      </g>
      <circle className="mrf-draw" cx="16" cy="16" r="2.2" pathLength={1} style={{ "--d": 1800 } as React.CSSProperties} />
    </svg>
  )
}

function Arrow({ className }: { className?: string }) {
  return <ArrowUpRight className={className} data-icon-size="small" aria-hidden="true" />
}

export default function MeadowRiseFooter({
  id,
  children,
  name = "Serenica",
  brandHref = "#",
  logo,
  heading,
  subheading = "Confidential, compassionate support is just one click away.",
  cta = { label: "Contact Support", href: "#" },
  tagline = "Join our community for mindful insights and gentle guidance.",
  brandDetails,
  newsletter = true,
  placeholder = "Enter your email",
  onSubscribe,
  successMessage = "Welcome in. Your first note arrives Sunday.",
  columns = DEFAULT_COLUMNS,
  socialTitle = "Social",
  socials = DEFAULT_SOCIALS,
  copyright,
  legal = DEFAULT_LEGAL,
  preset = "auto",
  palette,
  seed = 3,
  mist = 0.55,
  drift = 1,
  interactive = true,
  scrollParallax = true,
  botanicals = true,
  height = "65rem",
  heroHeight = "clamp(27.5rem, 58svh, 40rem)",
  maxWidth = "77.5rem",
  fontFamily = SANS_STACK,
  serifFamily = SERIF_STACK,
  className = "",
  contentClassName,
}: MeadowRiseFooterProps) {
  const rootRef = React.useRef(null as HTMLElement | null)
  const heroRef = React.useRef(null as HTMLDivElement | null)
  const sceneRef = React.useRef(null as HTMLDivElement | null)
  const canvasRef = React.useRef(null as HTMLCanvasElement | null)
  // When the reveal began (performance.now()), shared by the CSS and the
  // canvas so a re-layout or theme change never replays it.
  const revealAt = React.useRef(null as number | null)
  const [inView, setInView] = React.useState(false)
  const [dark, setDark] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [formState, setFormState] = React.useState("idle")
  const [message, setMessage] = React.useState("")
  const inputId = "mrf-email-" + React.useId().replace(/:/g, "")

  const base = preset === "auto" ? (dark ? PRESETS.moonlit : PRESETS.meadow) : PRESETS[preset] || PRESETS.meadow
  const colors = React.useMemo<MeadowPalette>(() => ({ ...base, ...palette }), [base, palette])
  const hills = colors.hills && colors.hills.length >= 2 ? colors.hills : base.hills

  const opts = React.useRef({ mist, drift, interactive, scrollParallax })
  React.useEffect(() => {
    opts.current = { mist, drift, interactive, scrollParallax }
  }, [mist, drift, interactive, scrollParallax])

  // "auto" follows a .dark class on the page, the way 21st and shadcn theme.
  React.useEffect(() => {
    if (preset !== "auto") return
    const read = () => {
      const root = rootRef.current
      setDark(document.documentElement.classList.contains("dark") || !!(root && root.closest(".dark")))
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [preset])

  React.useEffect(() => {
    const root = rootRef.current
    const hero = heroRef.current
    const scene = sceneRef.current
    const canvas = canvasRef.current
    if (!root || !hero || !scene || !canvas) return

    let cancelled = false
    let dispose: (() => void) | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void import("./meadow-rise-scene").then(({ startMeadowScene }) => {
        if (!cancelled) dispose = startMeadowScene({ root, hero, scene, canvas, colors, hills, seed, opts, revealAt, setInView })
      }).catch(() => {
        if (!cancelled) setInView(true)
      })
    }, { rootMargin: "1600px 0px" })
    observer.observe(root)

    return () => {
      cancelled = true
      observer.disconnect()
      dispose?.()
    }
  }, [colors, hills, seed])

  // Draw the eye along to the pill: it leans toward the pointer a little.
  const onCtaMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const fx = e.clientX - r.left
    const fy = e.clientY - r.top
    el.style.setProperty("--fx", fx + "px")
    el.style.setProperty("--fy", fy + "px")
    if (!interactive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    el.style.setProperty("--mx", ((fx / r.width - 0.5) * 10).toFixed(2) + "px")
    el.style.setProperty("--my", ((fy / r.height - 0.5) * 8).toFixed(2) + "px")
  }
  const onCtaLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--mx", "0px")
    e.currentTarget.style.setProperty("--my", "0px")
  }

  const submit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (formState === "sending" || formState === "done") return
    if (!mrfIsEmail(email)) {
      setFormState("idle")
      // Re-trigger the shake on a repeat mistake.
      requestAnimationFrame(() => {
        setFormState("error")
        setMessage(email.trim() ? "That address looks incomplete." : "Add your email to join.")
      })
      return
    }
    setFormState("sending")
    setMessage("")
    try {
      if (onSubscribe) await onSubscribe(email.trim())
      else await new Promise((r) => setTimeout(r, 900))
      setFormState("done")
      setMessage(successMessage)
    } catch {
      setFormState("error")
      setMessage("Something went wrong. Please try again.")
    }
  }

  const year = new Date().getFullYear()
  const line = copyright ?? "© " + year + " " + name + ". All rights reserved."
  const lines = mrfParseHeading(heading ?? "Take the *first step*\nwith " + name + " today.")
  let wordIndex = 0
  const flowers = React.useMemo(() => (botanicals ? mrfBotany(seed, 9) : []), [botanicals, seed])
  const navCount = columns.length + (socials.length ? 1 : 0)

  return (
    <footer
      id={id}
      ref={rootRef}
      className={"mrf-root" + (inView ? " mrf-in" : "") + (className ? " " + className : "")}
      style={
        {
          minHeight: height,
          "--mrf-hero": heroHeight,
          "--mrf-ground": colors.ground,
          "--mrf-ink": colors.ink,
          "--mrf-sub": colors.sub,
          "--mrf-pill": colors.pill,
          "--mrf-pill-ink": colors.pillInk,
          "--mrf-text": colors.text,
          "--mrf-muted": colors.muted,
          "--mrf-line": colors.line,
          "--mrf-n": Math.max(1, navCount),
          "--mrf-max": maxWidth,
          "--mrf-sans": fontFamily,
          "--mrf-serif": serifFamily,
        } as React.CSSProperties
      }
    >
      <div ref={sceneRef} className="mrf-scene">
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>

      <div ref={heroRef} className={contentClassName ? `mrf-hero ${contentClassName}` : "mrf-hero"}>
        <h2 className="mrf-h">
          {lines.map((words, li) => (
            <span className="mrf-line" key={li}>
              {words.map((w, wi) => {
                const d = (w.accent ? 900 : 520) + wordIndex++ * 75
                return (
                  <React.Fragment key={wi}>
                    {wi > 0 ? " " : null}
                    <span className={"mrf-w" + (w.accent ? " mrf-acc" : "")}>
                      <span className="mrf-wi" style={{ "--d": d } as React.CSSProperties}>
                        {w.text}
                      </span>
                    </span>
                  </React.Fragment>
                )
              })}
            </span>
          ))}
        </h2>
        {subheading ? (
          <p className="mrf-sub mrf-r" style={{ "--d": 1150 } as React.CSSProperties}>
            {subheading}
          </p>
        ) : null}
        {cta ? (
          <div className="mrf-cta-wrap mrf-r" style={{ "--d": 1300 } as React.CSSProperties}>
            <a className="mrf-cta" href={cta.href || "#"} onPointerMove={onCtaMove} onPointerLeave={onCtaLeave}>
              <span>{cta.label}</span>
              <span className="mrf-cta-arrow">
                <Arrow className="mrf-a1" />
                <Arrow className="mrf-a2" />
              </span>
            </a>
          </div>
        ) : null}
      </div>

      <div className="mrf-body">
        {inView && flowers.length ? (
          <svg className="mrf-botany" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            {flowers.map((f, i) => (
              <g key={i} className="mrf-stem" style={{ transformOrigin: f.x + "px 420px", "--sd": i * 1.7 } as React.CSSProperties}>
                <path className="mrf-draw" d={f.stem} pathLength={1} style={{ "--d": 1400 + f.order * 900 } as React.CSSProperties} />
                {f.parts.map((d, j) => (
                  <path key={j} className="mrf-draw" d={d} pathLength={1} style={{ "--d": 2100 + f.order * 900 + j * 90 } as React.CSSProperties} />
                ))}
              </g>
            ))}
          </svg>
        ) : null}

        <div className={contentClassName ? `mrf-wrap ${contentClassName}` : "mrf-wrap"}>
          <div className="mrf-grid">
            <div className="mrf-brand">
              <a className="mrf-logo mrf-r" href={brandHref} style={{ "--d": 1250 } as React.CSSProperties}>
                {logo ?? <PetalMark />}
                <span>{name}</span>
              </a>
              {tagline ? (
                <p className="mrf-tag mrf-r" style={{ "--d": 1380 } as React.CSSProperties}>
                  {tagline}
                </p>
              ) : null}
              {brandDetails}
              {newsletter ? (
                <form className="mrf-form mrf-r" style={{ "--d": 1500 } as React.CSSProperties} data-state={formState} onSubmit={submit} noValidate>
                  <label className="mrf-sr" htmlFor={inputId}>
                    Email address
                  </label>
                  <Mail data-icon-size="small" aria-hidden="true" />
                  <input
                    id={inputId}
                    className="mrf-input"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder={placeholder}
                    value={email}
                    disabled={formState === "sending" || formState === "done"}
                    aria-invalid={formState === "error"}
                    aria-describedby={inputId + "-msg"}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (formState === "error") {
                        setFormState("idle")
                        setMessage("")
                      }
                    }}
                  />
                  <button className="mrf-send" type="submit" aria-label={formState === "done" ? "Subscribed" : "Subscribe"}>
                    <Arrow className="mrf-a1" />
                    <Arrow className="mrf-a2" />
                    <LoaderCircle className="mrf-spin" data-icon-size="small" aria-hidden="true" />
                    <Check className="mrf-check" data-icon-size="small" aria-hidden="true" />
                  </button>
                  <p id={inputId + "-msg"} className="mrf-msg" data-show={message ? "true" : "false"} aria-live="polite">
                    {message}
                  </p>
                </form>
              ) : null}
            </div>

            <nav className="mrf-cols" aria-label="Footer">
              {columns.map((col, ci) => (
                <div className="mrf-col" key={col.title + ci}>
                  <h3 className="mrf-r type-h6" style={{ "--d": 1300 + ci * 90 } as React.CSSProperties}>
                    {col.title}
                  </h3>
                  <ul>
                    {col.links.map((l, li) => (
                      <li key={l.label + li} className="mrf-r" style={{ "--d": 1380 + ci * 90 + li * 55 } as React.CSSProperties}>
                        <a className="mrf-link" href={l.href || "#"}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {socials.length ? (
                <div className="mrf-col">
                  {socialTitle ? (
                    <h3 className="mrf-r type-h6" style={{ "--d": 1300 + columns.length * 90 } as React.CSSProperties}>
                      {socialTitle}
                    </h3>
                  ) : null}
                  <ul className="mrf-social">
                    {socials.map((s, i) => (
                      <li key={s.icon + i} className="mrf-r" style={{ "--d": 1400 + columns.length * 90 + i * 60 } as React.CSSProperties}>
                        <a className="mrf-icon" href={s.href || "#"} aria-label={s.label || SOCIAL_NAMES[s.icon]}>
                          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                            {SOCIAL_ICONS[s.icon]}
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </nav>
          </div>

          <div className="mrf-spacer" />

          <div className="mrf-bottom">
            <span className="mrf-rule" aria-hidden="true" />
            <p className="mrf-r" style={{ "--d": 1700 } as React.CSSProperties}>
              {line}
            </p>
            {legal.length ? (
              <ul className="mrf-legal mrf-r" style={{ "--d": 1800 } as React.CSSProperties}>
                {legal.map((l, i) => (
                  <li key={l.label + i}>
                    <a className="mrf-link" href={l.href || "#"}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {children}
        </div>
      </div>
    </footer>
  )
}
