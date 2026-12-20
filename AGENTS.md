<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:mec-quality-standard -->

## Mandatory Top-to-Bottom & 15-Resolution QA Standard

Before and after **every** website change (including copy, UI, layout, typography, color, media, animation, shared components, or CSS), read and follow [docs/quality-and-resolution-standard.md](docs/quality-and-resolution-standard.md) as a standing completion gate:

- Audit the entire public website **top to bottom** (header, hero, every section, CTA, FAQ, footer) after each website change, including all degree detail pages. Check for equal balance, feel, and consistency across **all 15 breakpoints**: `3840`, `2560`, `2048`, `1920`, `1710`, `1440`, `1366`, `1280`, `1024`, `960`, `768`, `430`, `390`, `360`, `320`.
- Verify **font language** (`app/typography.css`), **design language** (`app/design-tokens.css` — `#3a3c40` charcoal ink + `#c6ff35`/`#c2f05f` marker highlights on white surfaces, dark header ink on light pages), **resolution language** (ultra-wide caps, `100svh` framing on short laptops, clean mobile floors), **0px horizontal overflow**, **14px eyebrow-to-`h2` gap**, and **0px unintended heading center offset**.
- Always run `oxlint` on changed TS/TSX files, `npm run build`, and `npm run audit:design` against the local preview with full-page screenshot inspection at all 15 required widths. Check breakpoint boundaries, height, orientation, accessibility and interactions as applicable. Report any untested checks honestly; fix and retest regressions before completion.
- **Restart the local MEC server after every website change**, even a minor CSS or text edit. Verify port 3000 belongs to this project, stop only that local server, rebuild/package if using standalone mode (or start `npm run dev` for live development), restart on port 3000, reload the changed page, and verify the new content is actually served before the responsive audit. If process or network permissions prevent restart, report the blocker immediately; never claim a stale preview is updated.
- Do not commit/push unless explicitly asked; keep `inter-variable.ttf` in `app/layout.tsx` intact for CI deploy checks.

<!-- END:mec-quality-standard -->
