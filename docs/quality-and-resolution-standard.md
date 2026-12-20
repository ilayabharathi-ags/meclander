# MEC Website — Quality, Consistency & 15-Resolution Standard

**Standing project rule, not a one-time audit.** Read this file before every website change and apply it before completion, even for a one-line copy edit, font adjustment, new section, animation, asset, or shared component. Every page must retain the same MEC design identity, visual hierarchy and quality from header to footer at every supported width.

The goal is equivalent visual quality, not pixel-identical layouts or identical font sizes for different semantic roles. Adapt composition, scale, spacing and interaction to each device without losing content or the intended feel.

- Before editing: inspect the existing page and shared tokens; identify affected routes and capture the baseline when practicable.
- After editing: run the full-site audit and check every section of **all public routes**, including all degree detail pages, not just the changed element. Give directly affected pages and shared components additional focused regression checks.
- Resolve regressions introduced by the change, then re-run the checks. Record unrelated existing defects without silently redesigning unrelated sections.
- Never claim a viewport, section, browser or interaction passed unless it was actually checked.

---

## 1. Mandatory 15-Breakpoint Resolution Matrix

Test all public pages from top to bottom at all 15 required CSS viewport widths. The full-site audit discovers public routes from `app/`; do not limit the route inventory to the home page or a static list.

| Name | Width range | Breakpoint (CSS px) | Audit viewport (width × height) | Primary Layout Checks |
|---|---|---:|---|---|
| **4K display** | `3840px+` | `3840px` | `3840×2160` | No ultra-wide stretching or dead center voids; hero/tables stay capped & centered |
| **QHD / 2.5K** | `2560–3839px` | `2560px` | `2560×1440` | Balanced editorial width, crisp media, no excessive `100svh` empty space |
| **Large display** | `2048–2559px` | `2048px` | `2048×1280` | Consistent outer gutters and aligned content columns across sections |
| **Full HD desktop** | `1920–2047px` | `1920px` | `1920×1080` | Sticky sections frame cleanly above/below the fold; display type hits max cleanly |
| **Large desktop** | `1710–1919px` | `1710px` | `1710×1000` | Full desktop grid column counts (e.g., 5-col directories, 4-col feature grids) |
| **Desktop** | `1440–1709px` | `1440px` | `1440×900` | Reference design baseline; exact alignment, spacing seams, and hierarchy |
| **Large Laptop** | `1366–1439px` | `1366px` | `1366×768` | Short-viewport check: hero + sticky stages fit comfortably without clipping |
| **Laptop** | `1280–1365px` | `1280px` | `1280×720` | Header height (`78px`), progress indicators never touch headings, bottom gap ≥ `40px` |
| **Small laptop** | `1024–1279px` | `1024px` | `1024×768` | Transitional grid columns, balanced 2-line headings, no cramped nav items |
| **Tablet landscape** | `960–1023px` | `960px` | `960×640` | Mobile/tablet nav behavior, card padding, no horizontal overflow |
| **Tablet portrait** | `768–959px` | `768px` | `768×1024` | Desktop/tablet section handoffs (e.g., `768px` switch), balanced vertical rhythm |
| **Large mobile** | `430–767px` | `430px` | `430×932` | Mobile-specific layouts active, touch targets ≥ `44px`, clean 1–2 col stacks |
| **Standard mobile** | `390–429px` | `390px` | `390×844` | Primary mobile baseline; hero headline + visual both visible in first screen |
| **Mobile** | `360–389px` | `360px` | `360×800` | Shields/cards/avatars fit cleanly inside gutters with no text clipping |
| **Small mobile** | `320–359px` | `320px` | `320×640` | Strict floor: `0px` horizontal overflow, readable min type, no overlapping chrome |

---

Widths are CSS pixels, not physical display pixels. Use mobile-first width ranges, fluid sizing and content-driven layout changes; the matrix is a QA requirement, not a requirement to create 15 sets of duplicate CSS rules. Test edges just below each breakpoint and intermediate widths where a layout changes. Also test 320×568, 393×873, short desktop windows, mobile landscape, larger-than-4K widths when relevant, and browser zoom/reflow (200%). Test realistic viewport heights separately; width alone is not enough.

## 2. Top-to-Bottom Audit Order (Every Change)

Walk the page strictly from top to bottom and verify each band:

1. **Header (`header.mec-header`)**
   - Light pages use `data-on-light="true"` so logo and nav links stay dark charcoal (`#2c2e31`, logo `brightness(0) opacity(0.78)`).
   - Dark pages use white text/logo.
   - Heights stay consistent (`86px` desktop, `78px` laptop/tablet, `72px` mobile).
   - No link wrapping, clipping, or collision with the CTA pill (`TNEA Code 1203`).
2. **Hero / First Screen**
   - Headline, subtitle, eyebrow (if present), CTA and primary visual stay balanced at all 15 widths. Keep the intended first-screen composition where space permits; on short or narrow screens allow natural vertical scroll instead of clipping content or shrinking readable text.
   - On light heroes, headline uses charcoal `#3a3c40` with tilted lime marker underline on the accent phrase.
3. **Every Middle Section (Cards, Grids, Stats, Timelines, Carousels, Awards, Teams, Lists)**
   - Eyebrow → `h2` → subtitle → content block rhythm matches the page spec.
   - Horizontal and vertical alignment matches neighboring sections (`0px` unintended center offset).
   - Sticky/scroll-linked sections fit cleanly inside `100svh` on short laptops (`1280×720`, `1366×768`) and cap height/width cleanly on `4K` (`3840×2160`).
   - Comparable media/video cards use consistent role-appropriate aspect ratios (`--video-frame-width`, `--video-frame-ratio: 414 / 864.5`) and crisp crops (`object-fit: cover`).
   - Real portraits/avatars are square, face-centered, and crisp (never distorted or clipped).
4. **CTA Band**
   - Top and bottom padding seams match adjacent sections.
   - Buttons stay high-contrast with clear focus states.
5. **FAQ Section**
   - Centered uppercase eyebrow (`12px` / `11px` mobile, `weight: 500`, `letter-spacing: 0.14em`), `14px` gap to `h2`, charcoal heading, readable muted description, accessible accordion toggles.
6. **Footer & Fixed Overlays**
   - Footer columns stack cleanly down to `320px` with `0px` overflow.
   - Do not modify the floating WhatsApp button unless explicitly asked.

---

## 3. Font Language (`app/typography.css`)

Source of truth: [typography.css](../app/typography.css). Never introduce arbitrary font families or mismatched weights.

- **Font stack:**
  - `--font-primary` / `--font-heading`: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', 'Inter', system-ui, 'Helvetica Neue', Arial, sans-serif`
  - Keep `inter-variable.ttf` in `app/layout.tsx` intact (required by CI deploy smoke check).
- **Scale & Roles:**
  - Hero `h1` (`--type-hero`): `clamp(2.5rem, calc(1.125rem + 3.7vw), 5rem)` | weight `500` | line-height `1.1` | tracking `-0.03em`
  - Section `h2` (`--type-section`): `clamp(2rem, calc(1.125rem + 2.4vw), 3.5rem)` | weight `500` | line-height `1.08–1.1` | tracking `-0.025em`
  - Subheading `h3` (`--type-subheading`): `clamp(1.5rem, calc(1.1875rem + 0.9vw), 2rem)` | weight `500` | line-height `1.2` | tracking `-0.015em`
  - Card title `h4` (`--type-card`): `clamp(1.25rem, calc(1.0625rem + 0.5vw), 1.5rem)` | weight `500` | line-height `1.2`
  - Eyebrow (`--type-eyebrow`): `0.75rem` (`12px`, `11px` below `600px`) | weight `500` | uppercase | tracking `0.14em` | line-height `1.4` | **`margin-bottom: 0.875rem` (`14px`)**
  - Description (`--type-description`): `1.125rem` (`1.0625rem` `< 1024px`, `1rem` `< 600px`) | weight `300` | line-height `1.6` | color `#3a3c40` on light surfaces | **`margin-top: 1.125rem` (`18px`)** below `h2`
  - Body (`--type-body`): `1rem` (`0.9375rem` `< 1024px`) | weight `300` | line-height `1.6`
  - Buttons / nav: `0.9375rem` (`0.875rem` mobile/tablet) | weight `500` (buttons), `400` (nav)
- **Check:**
  - `text-wrap: balance` on headings, `overflow-wrap: anywhere` where needed.
  - No awkward single-word orphans, no 4+ line desktop headings, no sudden font-size jumps between adjacent breakpoints.
  - Special editorial headings (e.g., `18 months` `.mec-exp-cards-heading`, `#purpose h1`) scale smoothly with `clamp()` without breaking layout or overlapping sibling indicators.

---

## 4. Design Language (`app/design-tokens.css` & Page Styles)

Source of truth: [design-tokens.css](../app/design-tokens.css).

- **Light / White Surfaces** (`/about`, white sections on `/home`, white cards on `/contact-us`) — exact reference: `AI-First Approach. / Product-First Execution.`:
  - Background: `#fff`
  - Primary ink (**eyebrow, `h2`, subtitle `p`, numbers, icons**): `--mec-light-ink: #3a3c40` (charcoal — never bright lime text or olive `#405807` on white unless explicitly requested)
  - Secondary / card body text: `--mec-light-muted: #52555a`
  - Hairline borders: `--mec-light-border: #dce1d7`
  - Accent highlight: `--lime` (`#c6ff35`) highlighter bar behind charcoal `#3a3c40` text:
    - **Single-line accent span:** `display: inline-block; position: relative; isolation: isolate;` + `::after` bar (**straight `transform: none`**, `height: 0.34em`, `bottom: 0.055em`, `left/right: -0.04em`, `border-radius: 0.125rem`).
    - **Multi-line / wrapping accent span:** `display: inline !important; background: linear-gradient(transparent 62%, var(--lime, #c6ff35) 62%, var(--lime, #c6ff35) 94%, transparent 94%); box-decoration-break: clone; -webkit-box-decoration-break: clone;` and `::after { content: none !important; }` so the marker hugs every wrapped line cleanly on mobile.
- **Dark Surfaces:**
  - High-contrast white headings with `var(--lime)` accent text, readable white/light-gray supporting text and controls. On every theme change, inspect the computed foreground/background on all heading, body, link, control and card elements (including global `!important` overrides); preserve dark ink inside light cards on dark sections.
- **Spacing & Geometry:**
  - Shared section vertical seam: `--section-edge-space: clamp(5.5svh, 5vw, 10svh)`
  - Shared header-to-content gap: `--section-header-gap: clamp(4rem, 9svh, 6.5rem)`
  - Card radius: `--mec-corner-radius: 0.75rem`, control pills: `--control-radius: 999em`
  - Eyebrow-to-`h2` gap: **`14px` (`0.875rem`)** — override flex parent `gap` cleanly where needed (e.g., `.home-awards-panel > .home-awards-eyebrow`).
  - Portrait video cards: shared `--video-frame-width` (280–368px, limited by available width and short mobile viewport height), `--video-frame-height` and `--video-frame-ratio: 414 / 864.5`. Align corner radius, play control and caption inset across comparable cards; preserve landscape media and intentional carousel perspective.

---

## 5. Resolution Language & Container Discipline

- **Large display optical scale:** Use the approved 2048px composition as the reference for QHD/4K. The rem-based token system scales fluidly from the default font size up to 187.5% on sufficiently tall large displays; narrow and short viewports retain their existing responsive rules. Treat sizes in this document as reference design units at the default root size, and verify the corresponding scaled dimensions on large displays. Do not use CSS zoom or transform the document.
- **Content width cap:** Keep standard sections inside `.mec-container` (`--content-width: 90rem` / `1440px`).
- **Opt-in `.mec-wide-layout` sections:** Always cap inner grids/tables/editorial stages (`max-inline-size: 90rem–96rem; margin-inline: auto;`) so `1710px`, `1920px`, `2048px`, `2560px`, and `3840px` never create giant empty center gaps or edge-to-edge stretched tables.
- **Height discipline:** Cap `min-height: 100svh` hero stages to `min(100svh, 68rem)` on desktop so `2560×1440` and `3840×2160` screens don't produce oversized blank bottom bands. On `< 768px`, prefer `min-height: auto` where content stacks vertically.
- **Aligned grid transitions:** Step column counts predictably along the 15-breakpoint matrix (`5 → 4 → 3 → 2 → 1`) with zero cramped cells below `360px`.
- **Specificity check:** `app/typography.css` uses `.mec-landing main :is(...):not(...)` with `!important`. Verify computed styles in headless Chrome rather than assuming a shorter override wins.

---

## 6. Mandatory Pre-Completion Verification Gates

Run all four checks before reporting a UI change done:

1. **Lint changed TS/TSX files:**
   ```bash
   ./node_modules/.bin/oxlint <changed-files>
   ```
   Pass = `0` new errors/warnings.
2. **Production build:**
   ```bash
   npm run build
   ```
   Pass = exit code `0`; all current routes build successfully, with no newly introduced build failures. Do not assume a fixed page count.
3. **Headless Chrome 15-breakpoint DOM & visual check** (against the running local preview using its actual base path):
   - `document.documentElement.scrollWidth - window.innerWidth === 0` at **all 15 viewports** (`320px` → `3840px`).
   - Computed font sizes, weights, colors, eyebrow-to-`h2` gaps (`14px`), and horizontal center offsets (`0px` for centered headings) verified directly from `getComputedStyle`.
   - Zero overlap between headings, eyebrows, subtitles, progress indicators, nav links, and card edges.
   - Capture and visually inspect full-page screenshots (including every tile of long pages) for **all 15 required viewports** on all public routes. Scroll through animations and sticky stages at actual viewport height; static screenshots alone cannot verify them.
4. **Git & Deploy Hygiene:**
   - Do **not** commit or push unless the user explicitly asks.
   - When asked to deploy, push to `origin main` and verify `https://madrascollege.ac.in/dummy/dummy-home/deploy-revision.txt` matches `git rev-parse HEAD`.
   - Do **not** touch `backup/before-revert-2026-12-20`, `backup/cms-integration-2026-12-19`, or `stash@{0}`.


## 7. Persistent design-system and responsive checklist

Use this checklist at the end of **each** website change:

- [ ] Font language: all equivalent H1–H6, body, paragraph, caption, eyebrow, button, footer and navigation roles use their shared typography token, weight, line height and tracking. Check computed CSS and font loading; intentional editorial or brand exceptions must be recorded.
- [ ] Design language: shared colors, contrast, icons/strokes, borders, radii, controls, image treatment, and motion; simple, human-designed MEC aesthetic. No gratuitous gradients, glows, cards, badges or decorative copy.
- [ ] Alignment: shared container and gutter system from header to footer; equivalent sections have aligned content edges, consistent title hierarchy and comparable spacing. Centered compositions stay centered; intentional full-bleed sections remain full-bleed.
- [ ] Responsiveness: fluid typography and spacing, content-aware grid reflow, no hard-coded desktop widths on mobile, no unintended overflow, clipping, overlap, awkward gaps, tiny text, distorted assets, or hidden essential content.
- [ ] Resolution language: comfortable spacing and hierarchy on 320–430px phones, portrait and landscape tablets, short laptops, standard and large desktops, QHD and 4K. Preserve the intended visual experience without blindly scaling the entire page.
- [ ] Consistency: compare adjacent sections and pages, not just individual components. Match shared semantic roles, CTA styles, padding, rhythm and visual weight; preserve intentional editorial variation.
- [ ] Accessibility: readable contrast, logical heading structure, keyboard navigation, visible focus, touch targets with a 44px design target, zoom/reflow and reduced-motion support. Do not depend on hover alone.
- [ ] Interaction and media: menus, links, forms (test without sending live submissions), accordions, videos, carousels and sticky/scroll animations behave correctly; no unintended layout shifts, broken assets or new browser errors.
- [ ] Performance: responsive media sizes, appropriate lazy loading, stable dimensions and no unnecessary font or script duplication.
- [ ] All required viewports checked from header to footer; adjacent breakpoint boundaries and relevant height/orientation cases checked. Inspect evidence and correct any regressions before finishing.

## 8. Mandatory localhost restart after every website change

Restart the MEC local preview on port **3000** after any website change, including small text and CSS edits. A refresh by itself does not update a standalone production server.

1. Identify the listener on port 3000 (`lsof -nP -iTCP:3000 -sTCP:LISTEN`); verify its working directory belongs to this MEC project before stopping it. Do not stop unrelated services.
2. Stop the verified local MEC server gracefully. If using standalone mode, ensure a successful fresh production build and packaging before starting `npm run start`; for everyday editing, prefer `npm run dev -- --port 3000` so the preview also supports hot refresh between restarts.
3. Restart locally, open/reload the affected page at `http://localhost:3000`, and verify the new markup, computed styles and intended change. Do not treat a previously open tab, a successful build alone, or stale cached content as proof.
4. Run the full responsive audit against the restarted preview. After further corrections, repeat restart and verification before completion.
5. If process control or local networking is blocked, explicitly report that localhost is not updated and provide the user with the exact manual restart steps. Do not bypass permissions or deploy to production as a workaround.

## 9. Repeatable audit command and completion evidence

Start the local preview, then run the existing project audit:

```sh
AUDIT_BASE_URL=http://127.0.0.1:3000 npm run audit:design
```

If the preview uses a deployment base path, add it to `AUDIT_BASE_URL`. The default matrix includes all 15 required widths plus supplementary mobile sizes. Set `AUDIT_OUTPUT` to a fresh directory for each audit. `AUDIT_ROUTES` and `AUDIT_WIDTHS` are useful for focused regression debugging; they do not replace required coverage. Do not disable screenshots for final visual QA.

Review `results.json`, `links.json` and full-page image captures. The automated audit detects selected DOM, font, overflow, contrast, link, asset and interaction problems; it does not prove visual balance, equal spacing, every interaction or every device/browser behavior. Perform the manual checks above, including animated states, as well.

Include a brief completion report with:
- Changed files and affected pages.
- Viewport matrix coverage (passed / failed / not tested), full-page inspection and interaction checks.
- Local server restart and live preview verification status; build/lint status, resolved regressions and any outstanding blockers or intentional exceptions.

If a browser, local server or tool is unavailable, say exactly which checks could not be completed; never mark untested checks as passed. Documentation-only or tooling-only changes do not require a full website visual test when they cannot change the rendered interface.
