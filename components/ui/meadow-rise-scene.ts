import type { MeadowPalette } from "./meadow-rise-footer"
import { mrfRng, mrfHex, mrfSmooth, mrfEase, mrfNoiseTable, mrfLayerSpec, mrfCrestAt, mrfPaintLayer, mrfMistBand, mrfArrival } from "./meadow-rise-scene-math"
import type { MrfPaintOptions } from "./meadow-rise-scene-math"

type SceneOptions = {
  root: HTMLElement
  hero: HTMLDivElement
  scene: HTMLDivElement
  canvas: HTMLCanvasElement
  colors: MeadowPalette
  hills: [string, string][]
  seed: number
  opts: { current: { mist: number; drift: number; interactive: boolean; scrollParallax: boolean } }
  revealAt: { current: number | null }
  setInView: (visible: boolean) => void
}

export function startMeadowScene({ root, hero, scene, canvas, colors, hills, seed, opts, revealAt, setInView }: SceneOptions) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const rgb = (c: string, fb: number[]) => mrfHex(c) || fb
  const sky0 = rgb(colors.sky[0], [244, 244, 239])
  const sky1 = rgb(colors.sky[1], [233, 236, 227])
  const hazeC = rgb(colors.haze, sky1)
  const glowC = rgb(colors.glow, [255, 251, 239])
  const groundC = rgb(colors.ground, [37, 48, 25])
  const inkC = rgb(colors.ink, [17, 20, 13])
  const css = (c: number[], a: number) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"
  const hillC = hills.map((h) => [rgb(h[0], [120, 140, 80]), rgb(h[1], [80, 100, 50])])
  const night = !!colors.night
  const n = hillC.length
  const noise = mrfNoiseTable(seed)
  const specs = hillC.map((_, i) => mrfLayerSpec(i, n, seed))
  const MX = 40

  let W = 1
  let H = 1
  let SH = 1
  let overlap = 1
  let cs = 1
  type Layer = { c: HTMLCanvasElement; top: number; w: number; h: number }
  const layers = specs.map(() => null as Layer | null)
  let building = n
  let builtFor = ""
  let mistC = null as HTMLCanvasElement | null
  let stars = new Float32Array(0)
  let rebuildTimer = 0

  // Pointer and arrival, each eased toward its target.
  let tx = 0
  let ty = 0
  let px = 0
  let py = 0
  let kT = 1
  let k = 1
  let kSet = -1
  let visible = false
  let prewarm = false
  // When the footer was first seen; the reveal waits on it and on the paint.
  let seenAt = null as number | null
  let raf = 0
  let last = 0

  const measure = () => {
    W = Math.max(1, scene.clientWidth)
    H = Math.max(1, hero.offsetHeight)
    const bodyH = Math.max(0, root.offsetHeight - H)
    overlap = Math.round(Math.min(340, Math.max(160, bodyH * 0.6)))
    SH = H + overlap
    scene.style.height = SH + "px"
    cs = Math.min(window.devicePixelRatio || 1, 2)
    const cw = Math.round(W * cs)
    const ch = Math.round(SH * cs)
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw
      canvas.height = ch
    }
    const sig = W + "x" + H + "x" + SH
    if (sig !== builtFor) {
      // Keep drawing the old ridges until the new ones are painted, so a
      // resize never blinks to an empty sky.
      window.clearTimeout(rebuildTimer)
      const first = builtFor === ""
      builtFor = sig
      const go = () => {
        building = 0
        job = null
        makeMist()
        makeStars()
        wake()
      }
      if (first) go()
      else rebuildTimer = window.setTimeout(go, 140)
    }
  }

  // Ridges paint a slice of columns at a time inside a per-frame budget, so
  // the page never stalls; the horizon line is the progress bar.
  type Job = { i: number; c: HTMLCanvasElement; g: CanvasRenderingContext2D; img: ImageData; o: MrfPaintOptions; w: number; h: number; col: number }
  let job = null as Job | null
  const startJob = (i: number) => {
    const spec = specs[i]
    let minC = Infinity
    for (let x = -MX; x <= W + MX; x += 3) minC = Math.min(minC, mrfCrestAt(spec, x, W, H))
    const top = Math.floor(minC - 4)
    // Far, hazy ridges carry no fine detail, so they paint at a lower density.
    const s = Math.min(window.devicePixelRatio || 1, spec.q > 0.5 ? 1.25 : 1)
    const w = Math.ceil((W + MX * 2) * s)
    const h = Math.ceil((SH - top) * s)
    const c = document.createElement("canvas")
    const g = h > 0 ? c.getContext("2d") : null
    if (!g) {
      layers[i] = null
      return null
    }
    c.width = w
    c.height = h
    // Below the next ridge's lowest crest (plus what parallax can open up)
    // this ridge is never seen in detail, so it gets a plain fill there.
    let detailTo = H + overlap * 0.8
    if (i + 1 < n) {
      let maxC = -Infinity
      for (let x = -MX; x <= W + MX; x += 3) maxC = Math.max(maxC, mrfCrestAt(specs[i + 1], x, W, H))
      detailTo = Math.min(detailTo, maxC + 70)
    }
    const o: MrfPaintOptions = { s, mx: MX, top, W, H, spec, lit: hillC[i][0], shadow: hillC[i][1], haze: hazeC, noise, detailTo }
    return { i, c, g, img: g.createImageData(w, h), o, w, h, col: 0 }
  }
  const work = (budget: number) => {
    const t0 = performance.now()
    while (building < n && performance.now() - t0 < budget) {
      if (!job) job = startJob(building)
      if (!job) {
        building++
        continue
      }
      const next = Math.min(job.w, job.col + 40)
      mrfPaintLayer(job.img.data, job.w, job.h, job.o, job.col, next)
      job.col = next
      if (job.col >= job.w) {
        job.g.putImageData(job.img, 0, 0)
        layers[job.i] = { c: job.c, top: job.o.top, w: job.w / job.o.s, h: job.h / job.o.s }
        job = null
        building++
      }
    }
  }
  const progress = () => (building >= n ? 1 : (building + (job ? job.col / job.w : 0)) / n)

  const makeMist = () => {
    const w = 320
    const h = 64
    const a = mrfMistBand(noise, w, h)
    const c = document.createElement("canvas")
    c.width = w
    c.height = h
    const g = c.getContext("2d")
    if (!g) return
    const img = g.createImageData(w, h)
    for (let i = 0; i < a.length; i++) {
      img.data[i * 4] = hazeC[0]
      img.data[i * 4 + 1] = hazeC[1]
      img.data[i * 4 + 2] = hazeC[2]
      img.data[i * 4 + 3] = a[i] * 255
    }
    g.putImageData(img, 0, 0)
    mistC = c
  }

  const makeStars = () => {
    if (!night) return
    const rnd = mrfRng(seed + 404)
    const count = Math.round((W * H) / 5200)
    stars = new Float32Array(count * 4)
    for (let i = 0; i < count; i++) {
      stars[i * 4] = rnd() * W
      stars[i * 4 + 1] = Math.pow(rnd(), 1.4) * H * 0.62
      stars[i * 4 + 2] = 0.5 + rnd() * rnd() * 1.3
      stars[i * 4 + 3] = rnd() * 6.28
    }
  }

  const draw = (now: number) => {
    const o = opts.current
    const dt = revealAt.current === null ? -1 : now - revealAt.current
    ctx.setTransform(cs, 0, 0, cs, 0, 0)

    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.8)
    sky.addColorStop(0, css(sky0, 1))
    sky.addColorStop(1, css(sky1, 1))
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, SH)

    // The light: a soft sun (or a moon) that drifts toward the pointer.
    const ox = W * ((night ? 0.84 : 0.7) + px * 0.3)
    const oy = H * (night ? 0.1 : 0.14) + py * H * 0.08
    const dawn = dt < 0 ? 0 : mrfSmooth(0, 350, dt)
    if (night) {
      for (let i = 0; i < stars.length; i += 4) {
        const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(now * 0.0013 + stars[i + 3])
        ctx.fillStyle = css([236, 240, 255], 0.75 * tw * dawn)
        const r = stars[i + 2]
        ctx.fillRect(stars[i] - r / 2 + px * 6, stars[i + 1] - r / 2, r, r)
      }
    }
    const R = Math.max(W, H) * 0.62
    const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, R)
    glow.addColorStop(0, css(glowC, (night ? 0.24 : 0.85) * dawn))
    glow.addColorStop(0.35, css(glowC, (night ? 0.08 : 0.32) * dawn))
    glow.addColorStop(1, css(glowC, 0))
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, W, SH)
    if (night) {
      ctx.fillStyle = css([244, 246, 255], 0.92 * dawn)
      ctx.beginPath()
      ctx.arc(ox, oy, 15, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = css(sky0, 0.2 * dawn)
      ctx.beginPath()
      ctx.arc(ox - 4, oy - 3, 4, 0, Math.PI * 2)
      ctx.arc(ox + 5, oy + 4, 2.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // A pencil horizon draws out from the centre while the ridges paint, then
    // the hills rise through it and it fades.
    if (dt < 1400 && (dt >= 0 || seenAt !== null)) {
      const p = dt >= 0 ? 1 : Math.min(progress(), mrfEase((now - (seenAt || now)) / 900))
      const lw = mrfEase(p) * W * 0.78
      const la = (1 - (dt < 0 ? 0 : mrfSmooth(150, 1100, dt))) * 0.42
      if (la > 0 && lw > 0.5) {
        const y = Math.round(H * specs[0].base)
        const lg = ctx.createLinearGradient(W / 2 - lw / 2, 0, W / 2 + lw / 2, 0)
        lg.addColorStop(0, css(inkC, 0))
        lg.addColorStop(0.5, css(inkC, la))
        lg.addColorStop(1, css(inkC, 0))
        ctx.fillStyle = lg
        ctx.fillRect(W / 2 - lw / 2, y, lw, 1)
      }
    }

    const par = o.scrollParallax && !reduced ? 1 - k : 0
    const mistOn = o.mist > 0
    // Until the reveal the fog is opaque, so the hills need not be composited.
    for (let i = 0; i < (dt < 0 ? 0 : n); i++) {
      const L = layers[i]
      if (!L) continue
      const e = dt < 0 ? 0 : mrfEase((dt - 30 - i * 25) / 350)
      const rise = (1 - e) * H * (0.2 + 0.07 * i)
      const sy = par * (10 + i * 22)
      const lx = -px * (2 + i * 5)
      const ly = -py * (1 + i * 2)
      ctx.drawImage(L.c, -MX + lx, L.top + rise + sy + ly, L.w, L.h)
      if (mistOn && mistC && (i === 1 || i === 3) && i + 1 < n) {
        const bw = W * 1.7
        const bh = H * (i === 1 ? 0.26 : 0.2)
        const speed = (i === 1 ? 7 : 11) * o.drift
        const off = reduced ? 0 : ((now * speed) / 1000) % bw
        const y = H * specs[i + 1].base - bh * 0.62 + rise * 0.6 + sy
        ctx.globalAlpha = o.mist * (i === 1 ? 0.9 : 0.65) * (dt < 0 ? 0 : mrfSmooth(180, 550, dt))
        ctx.drawImage(mistC, -off + lx * 1.4, y, bw, bh)
        ctx.drawImage(mistC, bw - off + lx * 1.4, y, bw, bh)
        ctx.globalAlpha = 1
      }
    }

    // Light pooling on the grass where the sun sits.
    ctx.globalCompositeOperation = "soft-light"
    const pool = ctx.createRadialGradient(ox, H * 0.7, 0, ox, H * 0.7, W * 0.5)
    pool.addColorStop(0, css(glowC, (night ? 0.3 : 0.45) * dawn))
    pool.addColorStop(1, css(glowC, 0))
    ctx.fillStyle = pool
    ctx.fillRect(0, 0, W, SH)
    ctx.globalCompositeOperation = "source-over"

    // The fog everything rises out of.
    const fog = dt < 0 ? 1 : 1 - mrfSmooth(100, 2100, dt)
    if (fog > 0) {
      const f = ctx.createLinearGradient(0, 0, 0, SH)
      f.addColorStop(0, css(sky0, fog))
      f.addColorStop(1, css(sky1, fog))
      ctx.fillStyle = f
      ctx.fillRect(0, 0, W, SH)
    }

    // The nearest hill darkens into the footer ground.
    const g = ctx.createLinearGradient(0, H - overlap * 0.05, 0, SH)
    g.addColorStop(0, css(groundC, 0))
    g.addColorStop(0.55, css(groundC, 0.72))
    g.addColorStop(1, css(groundC, 1))
    ctx.fillStyle = g
    ctx.fillRect(0, H - overlap * 0.05, W, SH - H + overlap * 0.05 + 1)
  }

  const tick = (now: number) => {
    raf = 0
    const o = opts.current
    // Painting carries on once near the viewport or after idle, so the footer
    // is ready by the time it is reached without blocking initial page load.
    const busy = building < n
    if (busy && (visible || prewarm)) work(revealAt.current === null ? 14 : visible ? 8 : 6)
    if (revealAt.current === null && seenAt !== null && building >= n && (reduced || now - seenAt > 60)) {
      revealAt.current = reduced ? -1e9 : now
      setInView(true)
    }
    if (!visible) {
      if (prewarm && busy) raf = requestAnimationFrame(tick)
      return
    }
    if (o.scrollParallax && !reduced) {
      const r = root.getBoundingClientRect()
      kT = mrfArrival(r.top, r.height, window.innerHeight)
    } else kT = 1
    const live = o.interactive && !reduced
    px += ((live ? tx : 0) - px) * 0.06
    py += ((live ? ty : 0) - py) * 0.06
    k += (kT - k) * 0.1
    if (Math.abs(k - kSet) > 0.0008) {
      kSet = k
      root.style.setProperty("--mrf-k", k.toFixed(4))
    }
    const easing = Math.abs((live ? tx : 0) - px) > 0.001 || Math.abs((live ? ty : 0) - py) > 0.001 || Math.abs(kT - k) > 0.001
    const intro = (revealAt.current === null && seenAt !== null) || (revealAt.current !== null && now - revealAt.current < 700)
    const ambient = !reduced && ((o.mist > 0 && o.drift > 0) || night)
    if (busy || intro || easing || now - last > 33) {
      draw(now)
      last = now
    }
    if (busy || intro || easing || ambient) raf = requestAnimationFrame(tick)
  }

  const wake = () => {
    if (!raf && (visible || (prewarm && building < n))) raf = requestAnimationFrame(tick)
  }

  const onMove = (e: PointerEvent) => {
    const r = scene.getBoundingClientRect()
    tx = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / Math.max(1, r.width) - 0.5))
    ty = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / Math.max(1, r.height) - 0.5))
    wake()
  }
  const onLeave = () => {
    tx = 0
    ty = 0
    wake()
  }
  const onScroll = () => wake()

  root.addEventListener("pointermove", onMove)
  root.addEventListener("pointerleave", onLeave)
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll)
  const ro = new ResizeObserver(() => {
    if (!prewarm && !visible) return
    measure()
    draw(performance.now())
    wake()
  })
  ro.observe(root)
  ro.observe(hero)
  const io = new IntersectionObserver(
    (entries) => {
      const e = entries[0]
      if (!e) return
      visible = e.isIntersecting
      if (visible && !prewarm) {
        prewarm = true
        measure()
        draw(performance.now())
      }
      if (e.isIntersecting && e.intersectionRatio >= 0.12 && seenAt === null) seenAt = performance.now()
      if (visible) wake()
    },
    { rootMargin: "240px 0px", threshold: [0, 0.12, 0.3] },
  )
  const prewarmIo = new IntersectionObserver(
    (entries) => {
      const e = entries[0]
      if (!e || !e.isIntersecting) return
      if (!prewarm) {
        prewarm = true
        measure()
        draw(performance.now())
      }
      wake()
      prewarmIo.disconnect()
    },
    { rootMargin: "1200px 0px", threshold: 0 },
  )
  io.observe(root)
  prewarmIo.observe(root)

  return () => {
    cancelAnimationFrame(raf)
    window.clearTimeout(rebuildTimer)
    ro.disconnect()
    io.disconnect()
    prewarmIo.disconnect()
    root.removeEventListener("pointermove", onMove)
    root.removeEventListener("pointerleave", onLeave)
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onScroll)
  }
}
