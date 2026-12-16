# MEC responsive UI audit

## Pages covered

The audit discovered 15 routes from the app directory. It covered Home, About, Campus Life, Contact Us, Programs, Study Abroad, the six degree pages, the `/dummy-home` alias, and the `/` and `/placements` redirects. The browser followed the redirects to Home and About.

## Changes

- The header, shared containers, standard section insets, and footer now use the same responsive gutters and 1440px content boundary. Full-width backgrounds and editorial compositions can still extend past that boundary.
- The shared Inter heading roles scale fluidly with viewport width. The About hero retains its serif display title as an editorial exception, while its supporting copy uses Inter. Its copy now describes MEC.
- The shared section padding scales from 52px to 104px. Extra desktop insets were removed from the bootcamps, curriculum, immersion, KPI, hands-on learning, tools, and program CTA layouts.
- Mobile navigation links have 44px minimum targets. Escape closes the menu and restores focus to its trigger.
- The About purpose illustration keeps its intrinsic dimensions. Its WebP weighs about 279 KB, down from 1.4 MB for the PNG. The decorative arrow is hidden up to 620px. The decorative program CTA icon field is hidden up to 430px.
- The About page's lime CTA sits between the campus support cards and the FAQ, across the black-to-white transition. It links to Programs and Admissions.
- The site uses its existing SVG favicon. The footer link to a missing curriculum anchor was removed. Program curriculum navigation remains available on the degree pages.
- Fixed production links that applied the deployment base path twice, including Back to Home and programme admissions and funding links. The Study Abroad destination count now updates with the selected region.

## Browser coverage

The Chrome DevTools audit executed 195 page-size cases and captured the full page for each case in the initial screenshot pass. Long pages were saved in numbered tiles. Screenshot overviews were reviewed across the route inventory, with additional focused review of the About CTA. Measurements check page-level horizontal overflow, visible text clipping, heading order, font use, and completed image loads. Contrast checks use opaque computed backgrounds and cannot validate every animated or photographic surface.

The full development and production measurement passes each completed all 195 cases with zero page-level horizontal overflow, detected text clipping, broken image loads, or computed-background contrast failures. The development preview intermittently reported React-generated ID hydration mismatches. The first production matrix surfaced duplicated-base-path prefetch requests, which were corrected and retested on the rebuilt production server.

| Viewport | Cases captured |
| --- | ---: |
| 320 × 568 | 15 |
| 360 × 800 | 15 |
| 393 × 873 | 15 |
| 390 × 844 | 15 |
| 430 × 932 | 15 |
| 768 × 1024 | 15 |
| 1024 × 768 | 15 |
| 1280 × 720 | 15 |
| 1366 × 768 | 15 |
| 1440 × 900 | 15 |
| 1920 × 1080 | 15 |
| 2560 × 1440 | 15 |
| 3840 × 2160 | 15 |

The final production desktop and mobile pass executed 56 interaction checks. It covered the Programs dropdown, mobile menus and Escape focus restoration, FAQs, the Study Abroad disclosure and destination filter, the About CTA, the Home coverflow and video controls, and Contact Us action destinations. All checks passed, and all 54 unique internal link destinations and fragments resolved in the route inventory. No browser errors appeared in the final production smoke test. The published Contact Us page offers direct contact links. Coverage is representative for media and animation, and no live enquiries were sent.

## Results and reproduction

- Full screenshot matrix and measurements: `/tmp/mec-responsive-verified/`.
- Updated screenshots for About and selected routes: `/tmp/mec-responsive-retest/`.
- Route overview contact sheets: `/tmp/mec-layout-overview-0.jpg` through `/tmp/mec-layout-overview-2.jpg`.
- Development matrix: `/tmp/mec-responsive-final-results/results.json`.
- Production matrix before the link correction: `/tmp/mec-responsive-production-matrix/results.json`.
- Production link and interaction retest after the correction: `/tmp/mec-responsive-production-final/`.
- The Linode production build and TypeScript check passed. Repository lint still reports 92 findings.

Run `npm run audit:design` with the local preview running. Set `AUDIT_OUTPUT` for a different output directory. `AUDIT_ROUTES` and `AUDIT_WIDTHS` accept comma-separated filters for focused regressions. `AUDIT_SCREENSHOTS=0` runs checks without capturing images.
