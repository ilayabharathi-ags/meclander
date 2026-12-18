# Website performance and search audit

Measured on the Linode-target production build in headless Chrome, before and after optimization. The mobile profile used a 390 × 844 viewport, 3× CPU slowdown, 120 ms latency and about 1.76 Mbps downstream bandwidth. Desktop used a 1440 × 900 viewport and the local server without network throttling. Browser cache was disabled. Each route is a single lab sample, separate from Google field measurements and Lighthouse scores. Completed transfer totals are collected during the initial observation window and exclude still-open network requests.

## Results

Median mobile largest contentful paint (LCP) across all 15 routes improved from 4.49 s to 1.83 s. Median completed desktop transfer fell from 4,331 KiB to 789 KiB.

| Route (relative to preview base) | Mobile LCP before (s) | Mobile LCP after (s) | Desktop transfer before (KiB) | Desktop transfer after (KiB) |
| --- | ---: | ---: | ---: | ---: |
| / | 4.51 | 1.83 | 8439 | 3295 |
| /about | 4.58 | 2.99 | 769 | 532 |
| /campus-life | 3.76 | 1.54 | 2803 | 814 |
| /contact-us | 4.62 | 1.68 | 644 | 410 |
| /dummy-home | 7.65 | 2.95 | 8401 | 3257 |
| /home | 6.60 | 3.56 | 8400 | 3257 |
| /placements | 5.85 | 3.90 | 769 | 532 |
| /programs | 4.49 | 2.06 | 944 | 446 |
| /programs/be-computer-science-business-systems-csbs | 1.86 | 1.69 | 4331 | 787 |
| /programs/be-computer-science-engineering | 2.76 | 2.00 | 4334 | 790 |
| /programs/be-computer-science-engineering-aiml | 2.83 | 1.70 | 4332 | 788 |
| /programs/be-computer-science-engineering-cyber-security | 3.05 | 1.68 | 4333 | 789 |
| /programs/btech-artificial-intelligence-data-science-aids | 2.64 | 1.76 | 4330 | 786 |
| /programs/btech-information-technology-it | 2.88 | 1.67 | 4333 | 789 |
| /study-abroad | 8.70 | 1.96 | 1457 | 955 |

## Changes and verification

- Native Next.js static rendering, responsive WebP images, compressed local image assets, and explicit browser caching.
- The Inter font subset is 107,712 bytes and retains the original advance widths and variable weight axes. The full font is still available for other supported characters.
- Campus Life uses full-duration, muted local background renditions (desktop 9.5 MiB, mobile 5.5 MiB) of the original 90 MiB source. The full interactive Student Life video is unchanged. Background video playback pauses outside the viewport.
- Offscreen imagery loads lazily, the carousel pauses when it leaves the viewport, and the GSAP and canvas effects initialize as their sections approach the viewport.
- All 30 desktop and mobile design audit cases passed with no page-width overflow, failed images, browser exceptions, or tested interaction failures.
- SEO verification covers 12 canonical content routes, duplicate homepage aliases, page-specific titles and descriptions, the sitemap, robots metadata and college organization structured data.

## Search visibility

The official college domain root is already indexed and the Next.js preview remains at `/dummy/dummy-home`. Its canonical sitemap is `/dummy/dummy-home/sitemap.xml`. Submit the preview sitemap through Google Search Console if the preview should be discoverable. Google's ranking and crawling depend on relevance, content and other signals in addition to page speed. The domain root and its existing public pages are outside this preview release.

## Live preview follow-up

The first deployed release was verified on Linode with the 12-page sitemap, all page routes, and the optimized asset headers. The previous live version did not reach first paint during a 9.5-second mobile-throttled sample; the new release reached first paint in 3.9 seconds under the same lab conditions. A follow-up refinement lazy-loads the distant sticky homepage background artwork and uses a narrower font subset (approximately 79 KiB) with complete coverage of the rendered text. In representative local retesting the homepage recorded 1.78 seconds mobile LCP and about 724 KiB of completed transfer in the initial observation window.
