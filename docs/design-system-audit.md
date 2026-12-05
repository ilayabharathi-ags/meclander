# MEC typography and component audit

Manrope is now the shared primary font for the website. Layouts, visible copy, image/video sources, company/technology/university/award artwork, and section order were retained.

## Implementation

- Locally hosted Google Fonts Manrope weights 400, 500, 600, 700, with `font-display: swap` and a preload for the body weight. Font URLs use the existing deployment base-path helper. The upstream SIL Open Font License is included.
- Shared typography roles in `app/typography.css`, matching the supplied H1–H6, paragraph, description, eyebrow, navigation, button, and caption sizes, weights, spacing, and line heights. Tablet begins below 1024px and mobile below 600px.
- Removed conflicting Arial/system/serif declarations, section-specific type sizes, weights, tracking/leading rules, and typography utility classes. Original brand lettering and award SVG artwork remain exceptions.
- Retained existing spacing tokens in `app/design-tokens.css` and semantic MEC colour tokens in `app/dark-theme.css`; no additional styling library was introduced.
- Shared Lucide UI icon sizes of 16/20/24/32px, 1.75 stroke width, rounded caps, and inherited foreground colours. Carousel controls use matching chevrons; CTA/external arrows and footer UI glyphs use Lucide. Existing brand-logo libraries and decorative SVG illustrations remain.
- Created `VideoPlayButton` and `VideoPlayGlyph` for semantic buttons and existing clickable thumbnail wrappers. Shared white 64px/48px discs, solid 26px/20px play triangles, centred placement, and 200ms 1.08 hover scaling. Existing handlers, video sources, native media controls, autoplay rules, reduced-motion behavior, and the intentionally control-free hero background remain.
- Shared action, field, badge, tab, tooltip, and focus styles use the existing component architecture. Local light/lime surfaces receive appropriate foreground tokens. Fixed low-contrast funding links, campus copy/actions, program labels, and testimonial controls.
- Removed clipped startup descriptions. Added a screen-reader page title to the contact page and changed its lower introductory title to a section H2, correcting the heading outline while retaining the visible wording and section order.
- Fixed existing TypeScript errors in the unused hero demo, motion variants, and polymorphic timeline component so the project type-checks.

## Verification

- Browser matrix: 15 page routes × 9 widths = 135 cases at 1920, 1440, 1280, 1024, 768, 430, 390, 375, and 320px.
- All four Manrope weights loaded in every case. No font-family, page overflow, text-clipping, computed-background contrast, or heading-outline failures remained in that matrix.
- Shared play discs measured 64px with 26px icons, and 48px with 20px icons on mobile. Non-hidden UI icons matched the 16/20/24/32px roles and 1.75px stroke.
- Maximum observed cumulative layout shift in the matrix: 0.049.
- TypeScript: passed (`tsc --noEmit --incremental false`).
- Production build: passed (`MEC_TARGET=linode npm run build`).
- Lint: 92 existing findings remain, reduced from 104 in the clean HEAD baseline; no newly introduced findings.
- Desktop/mobile smoke tests passed for the Programs dropdown, mobile menu, FAQ expansion, local enquiry preview, study accordion, keyboard focus outline, and Student Life play/pause. No enquiry was sent.
- Browser evidence: `/tmp/mec-typography-audit-final/results.json`, full-page screenshots in that directory, and `/tmp/mec-interaction-audit/interactions.json`.

## Phone hero, header, and footer follow-up

The phone hero was adjusted to place readable copy above the stepped video artwork. The desktop-only empty menu circle was removed by restoring the menu breakpoint visibility; the phone menu remains usable. The footer starts preparing before it enters the viewport and uses shorter reveal delays and transitions.

Nine-width browser checks found no horizontal overflow. At 1920/1440px the menu button was hidden; below 1360px it displayed its 20px menu icon. At 390px the menu opened successfully. Footer heading/copy were visible approximately 550ms after scrolling into view at every tested width. Screenshots and measurements are in `/tmp/mec-interaction-audit/phone-footer-results.json` and the `phone-hero-*` / `fast-footer-*` images in that directory.

## Reproduce

With the local server running:

```sh
npm run audit:design
```

Optional environment variables: `AUDIT_BASE_URL`, `AUDIT_OUTPUT`, `CHROME_PATH`, and `AUDIT_SCREENSHOTS=0`. Defaults target this Mac's Chrome and `http://127.0.0.1:3000/dummy`. The audit writes computed CSS results and full-page screenshots at 1920, 768, 390, and 320px; assertions run at all nine requested widths. An assertion failure sets a nonzero exit code.

## Limits and remaining issues

- Repository lint was already failing before this work. The baseline was checked from a clean copy of HEAD using the same installed dependencies and lint configuration. Remaining findings are listed with final counts below; they include existing image optimization, accessibility/captions, sample component, and React compiler findings. They were not suppressed to manufacture a passing result.
- Contrast assertions cover opaque computed backgrounds. Text over photography, videos, gradients, and the animated canvas footer needs visual review; a computed-background pass is not a complete WCAG conformance claim.
- Interaction smoke tests cover representative navigation, accordions, form preview, focus, and Student Life playback. They do not prove every externally hosted video or every animation on every browser. Native browser video controls are retained for playback/mute/fullscreen.
- Full-page screenshots can contain offscreen content that an existing scroll animation has not yet revealed. Selected visible-section screenshots supplement the matrix.
- No frontend unit-test suite was configured in package.json. This work adds a repeatable browser audit instead of claiming nonexistent tests passed.

## Additional phone fixes

Removed the mobile hero's viewport minimum height that left a white strip beneath the video on tall screens. Browser measurements found zero gap between the video, hero boundary, and awards section at 320×700, 390×844, 430×932, and 390×1200.

Startup name/description overlays are hidden below 761px in both video-card implementations. Playback controls and the desktop captions are retained.

## AI section alignment

The existing orbit is centred within a maximum 1280px content area. Desktop columns use 3:4:3 proportions after gaps, with 48px column gaps (32px at smaller desktop widths). Paired feature icons and blocks align at matching vertical levels. Icons are 28px lime, with measured 16px icon-to-heading and 8px heading-to-description gaps. Descriptions are capped at 260px. Below 1000px, the orbit precedes a centred two-column feature grid; below 380px, the features use one column. Animation timing and tool artwork remain unchanged.

Browser checks passed at all nine requested widths: no overflow, orbit centre within 0.01px of the content centre, exact icon/text gaps and icon sizes, and observed orbit rotation continuing. Screenshots and measurements are in `/tmp/mec-interaction-audit/ai-layout-results.json` and `ai-layout-*.jpg`.

## MEC Difference comparison alignment

The single semantic comparison table now has a 1200px maximum width and 25% / 37.5% / 37.5% columns. Desktop rows measure 72px, growing naturally when tablet text needs extra lines. Desktop cells use 24px horizontal / 20px vertical padding. Numbers occupy a fixed 28px slot, with 12px content gaps. Header spacing measures exactly 16px / 24px / 48px. Foundation crosses were removed; the full MEC column has a lime header and #1B2114 body cells with lime checks and outer 8px corners. Dividers use #2A2D27.

At phone widths, each category spans above two equally sized comparison cells with the full text visible. All nine viewport checks passed with no horizontal overflow. Computed contrast: MEC header 15.93:1, MEC body 15.09:1, Foundation text 9.31:1. Browser screenshots and measurements are in `/tmp/mec-interaction-audit/comparison-layout-results.json` and `comparison-layout-*` / `comparison-rows-*` images. TypeScript and production build passed; the comparison component's targeted lint passed.

## Source files modified or added

- [app/about/about.css](/Users/ilayabharathi/meclander/app/about/about.css)
- [app/contact-us/page.tsx](/Users/ilayabharathi/meclander/app/contact-us/page.tsx)
- [app/dark-theme.css](/Users/ilayabharathi/meclander/app/dark-theme.css)
- [app/design-tokens.css](/Users/ilayabharathi/meclander/app/design-tokens.css)
- [app/globals.css](/Users/ilayabharathi/meclander/app/globals.css)
- [app/home/design-consistency.css](/Users/ilayabharathi/meclander/app/home/design-consistency.css)
- [app/home/hero.css](/Users/ilayabharathi/meclander/app/home/hero.css)
- [app/home/page.tsx](/Users/ilayabharathi/meclander/app/home/page.tsx)
- [app/home/section-headings.css](/Users/ilayabharathi/meclander/app/home/section-headings.css)
- [app/layout.tsx](/Users/ilayabharathi/meclander/app/layout.tsx)
- [app/startup/startup-stories.css](/Users/ilayabharathi/meclander/app/startup/startup-stories.css)
- [app/typography.css](/Users/ilayabharathi/meclander/app/typography.css)
- [components/about-job-listings.tsx](/Users/ilayabharathi/meclander/components/about-job-listings.tsx)
- [components/about-learning-comparison.css](/Users/ilayabharathi/meclander/components/about-learning-comparison.css)
- [components/about-login-demo.tsx](/Users/ilayabharathi/meclander/components/about-login-demo.tsx)
- [components/about-mentor-sessions.css](/Users/ilayabharathi/meclander/components/about-mentor-sessions.css)
- [components/about-mentor-sessions.tsx](/Users/ilayabharathi/meclander/components/about-mentor-sessions.tsx)
- [components/about-video-section.tsx](/Users/ilayabharathi/meclander/components/about-video-section.tsx)
- [components/awards-section.css](/Users/ilayabharathi/meclander/components/awards-section.css)
- [components/awards-section.tsx](/Users/ilayabharathi/meclander/components/awards-section.tsx)
- [components/campus-clubs.css](/Users/ilayabharathi/meclander/components/campus-clubs.css)
- [components/campus-clubs.tsx](/Users/ilayabharathi/meclander/components/campus-clubs.tsx)
- [components/campus-life/campus-life-sections.css](/Users/ilayabharathi/meclander/components/campus-life/campus-life-sections.css)
- [components/campus-life/campus-life-sections.tsx](/Users/ilayabharathi/meclander/components/campus-life/campus-life-sections.tsx)
- [components/company-logo-showcase.css](/Users/ilayabharathi/meclander/components/company-logo-showcase.css)
- [components/contact-enquiry.tsx](/Users/ilayabharathi/meclander/components/contact-enquiry.tsx)
- [components/contact-faq.tsx](/Users/ilayabharathi/meclander/components/contact-faq.tsx)
- [components/education-funding.css](/Users/ilayabharathi/meclander/components/education-funding.css)
- [components/education-funding.tsx](/Users/ilayabharathi/meclander/components/education-funding.tsx)
- [components/education-loan.css](/Users/ilayabharathi/meclander/components/education-loan.css)
- [components/education-loan.tsx](/Users/ilayabharathi/meclander/components/education-loan.tsx)
- [components/first-home-hero.css](/Users/ilayabharathi/meclander/components/first-home-hero.css)
- [components/hero-background-video.tsx](/Users/ilayabharathi/meclander/components/hero-background-video.tsx)
- [components/interior-pages.css](/Users/ilayabharathi/meclander/components/interior-pages.css)
- [components/learning-methodology.css](/Users/ilayabharathi/meclander/components/learning-methodology.css)
- [components/learning-methodology.tsx](/Users/ilayabharathi/meclander/components/learning-methodology.tsx)
- [components/program-detail-page.css](/Users/ilayabharathi/meclander/components/program-detail-page.css)
- [components/program-detail-page.tsx](/Users/ilayabharathi/meclander/components/program-detail-page.tsx)
- [components/program-kpi-section.css](/Users/ilayabharathi/meclander/components/program-kpi-section.css)
- [components/startup-explore.css](/Users/ilayabharathi/meclander/components/startup-explore.css)
- [components/startup-explore.tsx](/Users/ilayabharathi/meclander/components/startup-explore.tsx)
- [components/startup-mindset.css](/Users/ilayabharathi/meclander/components/startup-mindset.css)
- [components/startup-mindset.tsx](/Users/ilayabharathi/meclander/components/startup-mindset.tsx)
- [components/startup-sprint.css](/Users/ilayabharathi/meclander/components/startup-sprint.css)
- [components/startup-tools.css](/Users/ilayabharathi/meclander/components/startup-tools.css)
- [components/startup-tools.tsx](/Users/ilayabharathi/meclander/components/startup-tools.tsx)
- [components/student-built-strip.tsx](/Users/ilayabharathi/meclander/components/student-built-strip.tsx)
- [components/study-abroad/study-abroad.css](/Users/ilayabharathi/meclander/components/study-abroad/study-abroad.css)
- [components/study-abroad/study-abroad.tsx](/Users/ilayabharathi/meclander/components/study-abroad/study-abroad.tsx)
- [components/study-abroad/study-testimonials.tsx](/Users/ilayabharathi/meclander/components/study-abroad/study-testimonials.tsx)
- [components/topic-page.tsx](/Users/ilayabharathi/meclander/components/topic-page.tsx)
- [components/ui/3-d-coverflow-carousel.tsx](/Users/ilayabharathi/meclander/components/ui/3-d-coverflow-carousel.tsx)
- [components/ui/accordion.tsx](/Users/ilayabharathi/meclander/components/ui/accordion.tsx)
- [components/ui/admissions-award.tsx](/Users/ilayabharathi/meclander/components/ui/admissions-award.tsx)
- [components/ui/ai-bootcamps.css](/Users/ilayabharathi/meclander/components/ui/ai-bootcamps.css)
- [components/ui/ai-first-section.css](/Users/ilayabharathi/meclander/components/ui/ai-first-section.css)
- [components/ui/ai-first-section.tsx](/Users/ilayabharathi/meclander/components/ui/ai-first-section.tsx)
- [components/ui/ai-scrolling-story.css](/Users/ilayabharathi/meclander/components/ui/ai-scrolling-story.css)
- [components/ui/ai-scrolling-story.tsx](/Users/ilayabharathi/meclander/components/ui/ai-scrolling-story.tsx)
- [components/ui/alert-dialog.tsx](/Users/ilayabharathi/meclander/components/ui/alert-dialog.tsx)
- [components/ui/alert.tsx](/Users/ilayabharathi/meclander/components/ui/alert.tsx)
- [components/ui/animated-hero.tsx](/Users/ilayabharathi/meclander/components/ui/animated-hero.tsx)
- [components/ui/attachment.tsx](/Users/ilayabharathi/meclander/components/ui/attachment.tsx)
- [components/ui/avatar.tsx](/Users/ilayabharathi/meclander/components/ui/avatar.tsx)
- [components/ui/award-badge.css](/Users/ilayabharathi/meclander/components/ui/award-badge.css)
- [components/ui/award.tsx](/Users/ilayabharathi/meclander/components/ui/award.tsx)
- [components/ui/badge.tsx](/Users/ilayabharathi/meclander/components/ui/badge.tsx)
- [components/ui/bento-product-features-demo.tsx](/Users/ilayabharathi/meclander/components/ui/bento-product-features-demo.tsx)
- [components/ui/blocks-section.css](/Users/ilayabharathi/meclander/components/ui/blocks-section.css)
- [components/ui/breadcrumb.tsx](/Users/ilayabharathi/meclander/components/ui/breadcrumb.tsx)
- [components/ui/bubble.tsx](/Users/ilayabharathi/meclander/components/ui/bubble.tsx)
- [components/ui/button-group.tsx](/Users/ilayabharathi/meclander/components/ui/button-group.tsx)
- [components/ui/button.tsx](/Users/ilayabharathi/meclander/components/ui/button.tsx)
- [components/ui/calendar.tsx](/Users/ilayabharathi/meclander/components/ui/calendar.tsx)
- [components/ui/card.tsx](/Users/ilayabharathi/meclander/components/ui/card.tsx)
- [components/ui/career-intro-video.tsx](/Users/ilayabharathi/meclander/components/ui/career-intro-video.tsx)
- [components/ui/career-path-cards.css](/Users/ilayabharathi/meclander/components/ui/career-path-cards.css)
- [components/ui/career-paths.css](/Users/ilayabharathi/meclander/components/ui/career-paths.css)
- [components/ui/career-paths.tsx](/Users/ilayabharathi/meclander/components/ui/career-paths.tsx)
- [components/ui/chart.tsx](/Users/ilayabharathi/meclander/components/ui/chart.tsx)
- [components/ui/clean-testimonial.tsx](/Users/ilayabharathi/meclander/components/ui/clean-testimonial.tsx)
- [components/ui/cnippet-table.tsx](/Users/ilayabharathi/meclander/components/ui/cnippet-table.tsx)
- [components/ui/combobox.tsx](/Users/ilayabharathi/meclander/components/ui/combobox.tsx)
- [components/ui/command.tsx](/Users/ilayabharathi/meclander/components/ui/command.tsx)
- [components/ui/comparison-section.tsx](/Users/ilayabharathi/meclander/components/ui/comparison-section.tsx)
- [components/ui/computer-science-hero.css](/Users/ilayabharathi/meclander/components/ui/computer-science-hero.css)
- [components/ui/connected-carousel-demo.tsx](/Users/ilayabharathi/meclander/components/ui/connected-carousel-demo.tsx)
- [components/ui/connected-carousel.tsx](/Users/ilayabharathi/meclander/components/ui/connected-carousel.tsx)
- [components/ui/context-menu.tsx](/Users/ilayabharathi/meclander/components/ui/context-menu.tsx)
- [components/ui/design-testimonial.tsx](/Users/ilayabharathi/meclander/components/ui/design-testimonial.tsx)
- [components/ui/dialog.tsx](/Users/ilayabharathi/meclander/components/ui/dialog.tsx)
- [components/ui/drawer.tsx](/Users/ilayabharathi/meclander/components/ui/drawer.tsx)
- [components/ui/dropdown-menu.tsx](/Users/ilayabharathi/meclander/components/ui/dropdown-menu.tsx)
- [components/ui/empty.tsx](/Users/ilayabharathi/meclander/components/ui/empty.tsx)
- [components/ui/expanding-cards-demo.tsx](/Users/ilayabharathi/meclander/components/ui/expanding-cards-demo.tsx)
- [components/ui/expanding-cards.css](/Users/ilayabharathi/meclander/components/ui/expanding-cards.css)
- [components/ui/faq-section-shadcnui.tsx](/Users/ilayabharathi/meclander/components/ui/faq-section-shadcnui.tsx)
- [components/ui/faq1.tsx](/Users/ilayabharathi/meclander/components/ui/faq1.tsx)
- [components/ui/feature-sections.tsx](/Users/ilayabharathi/meclander/components/ui/feature-sections.tsx)
- [components/ui/feature.tsx](/Users/ilayabharathi/meclander/components/ui/feature.tsx)
- [components/ui/field.tsx](/Users/ilayabharathi/meclander/components/ui/field.tsx)
- [components/ui/gaming-login.tsx](/Users/ilayabharathi/meclander/components/ui/gaming-login.tsx)
- [components/ui/header.tsx](/Users/ilayabharathi/meclander/components/ui/header.tsx)
- [components/ui/hero-03.css](/Users/ilayabharathi/meclander/components/ui/hero-03.css)
- [components/ui/hero-03.tsx](/Users/ilayabharathi/meclander/components/ui/hero-03.tsx)
- [components/ui/hero-section.css](/Users/ilayabharathi/meclander/components/ui/hero-section.css)
- [components/ui/hero-section.tsx](/Users/ilayabharathi/meclander/components/ui/hero-section.tsx)
- [components/ui/hero-with-image-text-and-two-buttons.css](/Users/ilayabharathi/meclander/components/ui/hero-with-image-text-and-two-buttons.css)
- [components/ui/hero-with-image-text-and-two-buttons.tsx](/Users/ilayabharathi/meclander/components/ui/hero-with-image-text-and-two-buttons.tsx)
- [components/ui/hover-card.tsx](/Users/ilayabharathi/meclander/components/ui/hover-card.tsx)
- [components/ui/input-group.tsx](/Users/ilayabharathi/meclander/components/ui/input-group.tsx)
- [components/ui/input-otp.tsx](/Users/ilayabharathi/meclander/components/ui/input-otp.tsx)
- [components/ui/input.tsx](/Users/ilayabharathi/meclander/components/ui/input.tsx)
- [components/ui/integration-showcase.tsx](/Users/ilayabharathi/meclander/components/ui/integration-showcase.tsx)
- [components/ui/interactive-scrolling-story-component.css](/Users/ilayabharathi/meclander/components/ui/interactive-scrolling-story-component.css)
- [components/ui/interactive-scrolling-story-component.tsx](/Users/ilayabharathi/meclander/components/ui/interactive-scrolling-story-component.tsx)
- [components/ui/item.tsx](/Users/ilayabharathi/meclander/components/ui/item.tsx)
- [components/ui/joblisting-component.tsx](/Users/ilayabharathi/meclander/components/ui/joblisting-component.tsx)
- [components/ui/kbd.tsx](/Users/ilayabharathi/meclander/components/ui/kbd.tsx)
- [components/ui/label.tsx](/Users/ilayabharathi/meclander/components/ui/label.tsx)
- [components/ui/learn-from-industry.css](/Users/ilayabharathi/meclander/components/ui/learn-from-industry.css)
- [components/ui/learn-from-industry.tsx](/Users/ilayabharathi/meclander/components/ui/learn-from-industry.tsx)
- [components/ui/lets-work-section.tsx](/Users/ilayabharathi/meclander/components/ui/lets-work-section.tsx)
- [components/ui/logo-cloud-2.tsx](/Users/ilayabharathi/meclander/components/ui/logo-cloud-2.tsx)
- [components/ui/logo-cloud-5-demo.tsx](/Users/ilayabharathi/meclander/components/ui/logo-cloud-5-demo.tsx)
- [components/ui/logo-cloud-5.tsx](/Users/ilayabharathi/meclander/components/ui/logo-cloud-5.tsx)
- [components/ui/logo-clouds.tsx](/Users/ilayabharathi/meclander/components/ui/logo-clouds.tsx)
- [components/ui/logo-orbit.tsx](/Users/ilayabharathi/meclander/components/ui/logo-orbit.tsx)
- [components/ui/marker.tsx](/Users/ilayabharathi/meclander/components/ui/marker.tsx)
- [components/ui/marquee.css](/Users/ilayabharathi/meclander/components/ui/marquee.css)
- [components/ui/meadow-rise-footer.tsx](/Users/ilayabharathi/meclander/components/ui/meadow-rise-footer.tsx)
- [components/ui/mec-stacking-journey.css](/Users/ilayabharathi/meclander/components/ui/mec-stacking-journey.css)
- [components/ui/mec-story-scroll.css](/Users/ilayabharathi/meclander/components/ui/mec-story-scroll.css)
- [components/ui/menubar.tsx](/Users/ilayabharathi/meclander/components/ui/menubar.tsx)
- [components/ui/message.tsx](/Users/ilayabharathi/meclander/components/ui/message.tsx)
- [components/ui/minimalist-hero-demo.tsx](/Users/ilayabharathi/meclander/components/ui/minimalist-hero-demo.tsx)
- [components/ui/minimalist-hero.css](/Users/ilayabharathi/meclander/components/ui/minimalist-hero.css)
- [components/ui/native-select.tsx](/Users/ilayabharathi/meclander/components/ui/native-select.tsx)
- [components/ui/navigation-menu.tsx](/Users/ilayabharathi/meclander/components/ui/navigation-menu.tsx)
- [components/ui/outcome-video-carousel.tsx](/Users/ilayabharathi/meclander/components/ui/outcome-video-carousel.tsx)
- [components/ui/parallax-scrolling.css](/Users/ilayabharathi/meclander/components/ui/parallax-scrolling.css)
- [components/ui/parallax-scrolling.tsx](/Users/ilayabharathi/meclander/components/ui/parallax-scrolling.tsx)
- [components/ui/partner-logo-section.tsx](/Users/ilayabharathi/meclander/components/ui/partner-logo-section.tsx)
- [components/ui/popover.tsx](/Users/ilayabharathi/meclander/components/ui/popover.tsx)
- [components/ui/powerful-features.tsx](/Users/ilayabharathi/meclander/components/ui/powerful-features.tsx)
- [components/ui/program-stack.css](/Users/ilayabharathi/meclander/components/ui/program-stack.css)
- [components/ui/progress.tsx](/Users/ilayabharathi/meclander/components/ui/progress.tsx)
- [components/ui/scroll-triggered-video-hero.tsx](/Users/ilayabharathi/meclander/components/ui/scroll-triggered-video-hero.tsx)
- [components/ui/select.tsx](/Users/ilayabharathi/meclander/components/ui/select.tsx)
- [components/ui/sheet.tsx](/Users/ilayabharathi/meclander/components/ui/sheet.tsx)
- [components/ui/sidebar.tsx](/Users/ilayabharathi/meclander/components/ui/sidebar.tsx)
- [components/ui/startup-section.tsx](/Users/ilayabharathi/meclander/components/ui/startup-section.tsx)
- [components/ui/statistics-card.tsx](/Users/ilayabharathi/meclander/components/ui/statistics-card.tsx)
- [components/ui/stats-bento-summary.tsx](/Users/ilayabharathi/meclander/components/ui/stats-bento-summary.tsx)
- [components/ui/stats-bento.css](/Users/ilayabharathi/meclander/components/ui/stats-bento.css)
- [components/ui/stats-bento.tsx](/Users/ilayabharathi/meclander/components/ui/stats-bento.tsx)
- [components/ui/table-subscriptions.tsx](/Users/ilayabharathi/meclander/components/ui/table-subscriptions.tsx)
- [components/ui/table.tsx](/Users/ilayabharathi/meclander/components/ui/table.tsx)
- [components/ui/tabs.tsx](/Users/ilayabharathi/meclander/components/ui/tabs.tsx)
- [components/ui/team-section-heading.tsx](/Users/ilayabharathi/meclander/components/ui/team-section-heading.tsx)
- [components/ui/team.tsx](/Users/ilayabharathi/meclander/components/ui/team.tsx)
- [components/ui/technology-logo-cloud.tsx](/Users/ilayabharathi/meclander/components/ui/technology-logo-cloud.tsx)
- [components/ui/testimonial-1.tsx](/Users/ilayabharathi/meclander/components/ui/testimonial-1.tsx)
- [components/ui/testimonial-section-3.tsx](/Users/ilayabharathi/meclander/components/ui/testimonial-section-3.tsx)
- [components/ui/testimonial-slider-1.tsx](/Users/ilayabharathi/meclander/components/ui/testimonial-slider-1.tsx)
- [components/ui/testimonials-6.tsx](/Users/ilayabharathi/meclander/components/ui/testimonials-6.tsx)
- [components/ui/textarea.tsx](/Users/ilayabharathi/meclander/components/ui/textarea.tsx)
- [components/ui/tideline-cta-utils/tideline-cta.css](/Users/ilayabharathi/meclander/components/ui/tideline-cta-utils/tideline-cta.css)
- [components/ui/tideline-cta.tsx](/Users/ilayabharathi/meclander/components/ui/tideline-cta.tsx)
- [components/ui/timeline-animation.tsx](/Users/ilayabharathi/meclander/components/ui/timeline-animation.tsx)
- [components/ui/toast.tsx](/Users/ilayabharathi/meclander/components/ui/toast.tsx)
- [components/ui/toggle.tsx](/Users/ilayabharathi/meclander/components/ui/toggle.tsx)
- [components/ui/tooltip.tsx](/Users/ilayabharathi/meclander/components/ui/tooltip.tsx)
- [components/ui/v-accordion-10.tsx](/Users/ilayabharathi/meclander/components/ui/v-accordion-10.tsx)
- [components/ui/video-play-button.css](/Users/ilayabharathi/meclander/components/ui/video-play-button.css)
- [components/ui/video-play-button.tsx](/Users/ilayabharathi/meclander/components/ui/video-play-button.tsx)
- [components/ui/video-player.tsx](/Users/ilayabharathi/meclander/components/ui/video-player.tsx)
- [components/ui/volumetric-studio.tsx](/Users/ilayabharathi/meclander/components/ui/volumetric-studio.tsx)
- [components/ui/you-can-scroll.css](/Users/ilayabharathi/meclander/components/ui/you-can-scroll.css)
- [docs/design-system-audit.md](/Users/ilayabharathi/meclander/docs/design-system-audit.md)
- [package.json](/Users/ilayabharathi/meclander/package.json)
- [public/fonts/Manrope-OFL.txt](/Users/ilayabharathi/meclander/public/fonts/Manrope-OFL.txt)
- [public/fonts/manrope-400.ttf](/Users/ilayabharathi/meclander/public/fonts/manrope-400.ttf)
- [public/fonts/manrope-500.ttf](/Users/ilayabharathi/meclander/public/fonts/manrope-500.ttf)
- [public/fonts/manrope-600.ttf](/Users/ilayabharathi/meclander/public/fonts/manrope-600.ttf)
- [public/fonts/manrope-700.ttf](/Users/ilayabharathi/meclander/public/fonts/manrope-700.ttf)
- [scripts/audit-design-system.mjs](/Users/ilayabharathi/meclander/scripts/audit-design-system.mjs)
