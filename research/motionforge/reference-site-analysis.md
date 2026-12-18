# Two26 Studio (`https://two26.studio/`) — Reference Site Analysis

- **Reference URL:** https://two26.studio/
- **Inspection Date:** 2026-12-08
- **Viewports Inspected:** Desktop (`1440×900`), Tablet-width pane (`795×812`), Mobile (`390×844`)
- **Methodology:** Automated browser inspection across scroll positions, hover states, navigation routes (`/work`, `/about`), interactive modals/accordions, and inline CSS/DOM structure.

> **Evidence Boundary:** Section 1 documents strictly what was directly observed in the live browser and inline `<style>` rules. Section 2 explicitly lists items that could not be verified programmatically. Section 3 extracts creative principles and explains *why* they work. Section 4 translates those principles into original MotionForge decisions.

---

## 1. Observed Facts (Desktop `1440×900` & Mobile `390×844`)

### 1.1 Architecture & Scroll Model
- **Platform:** Built on Webflow (`cdn.prod.website-files.com`) with CMS collection lists (`.w-dyn-list`, `.w-dyn-item`) and GSAP-style inline transforms (`translate3d`, `rotate`, `.pin-spacer`, split mask wrappers `.hero-line-mask`, `.project-line-mask`, `.footer-heading-line-mask`, `.contact-heading-char`).
- **Custom Scroll Container:** `html, body` are locked (`position: fixed; overflow: hidden; height: 100dvh; inset: 0;`), while `.page` functions as the scrollable viewport (`overflow-y: auto; overflow-x: hidden;`).
- **Preloader (`.loader`):** Full-viewport (`100dvh`, `z-index: 99999`) blush-pink (`#f9e2e1`) overlay displaying a stacked `#ff5400` `"TWO 26"` mark with a sweeping `#ff5400` SVG loop stroke wipe before revealing the hero.

### 1.2 Color Tokens Observed
- **Primary Orange (`#ff5400`):** Hero display H1, wordmark, curved marquee ribbon, About sticker pills, Services spline and headings, Testimonials card container, CTA arrow badge, Contact modal canvas, Footer canvas, and active FAQ bubble outline.
- **Hero / Preloader Blush (`#f9e2e1`):** Hero canvas, preloader canvas, and mobile navigation drawer backdrop (`rgba(249, 226, 225, 0.95)`).
- **Warm Cream Page Canvas:** Warm off-white / alabaster across About, Showcase Slider, Selected Works, Services, Testimonials wrapper, and FAQ (with slightly warmer tinted collapsed FAQ question pills).
- **Ink Black:** Section display headings, body copy, tilted hero sticker tags, and `"Let's Talk"` default CTA fill.
- **Awwwards Badge:** Fixed black vertical tab (`W. Site of the Day`) pinned to the right viewport edge (`https://www.awwwards.com/sites/two26-studio`).

### 1.3 Section-by-Section Desktop Layout & Behavior (`1440×900`)

| Section | Measured Geometry / Structure | Observed Content & Behavior | Evidence |
| :--- | :--- | :--- | :--- |
| **Navbar** | Fixed top bar (`74px × 1440px`) | Left: white pills (`Work` → `/work`, `About us` → `/about`). Center: orange `TWO 26` wordmark (`/`). Right: `Monday–Friday / 10:00 – 17:00` + black `Let's Talk` pill with `#ff5400` `↗` circle. Hovering `Let's Talk` fills the entire pill `#ff5400` with white text. | [Desktop Hero](./screenshots/two26-desktop-hero.png), [CTA Hover](./screenshots/two26-desktop-cta-hover.png) |
| **Hero** | `1342.8px × 1440px` | Stacked condensed `#ff5400` H1 `"LOOKING SUSPICIOUSLY GOOD"` (`997.8 × 204.8px`), overlapped by 3 tilted black sticker pills (`Independent studio`, `Branding & design`, `No funny business`). Below: illustrated characters holding `"TWO"` and `"26"` signs flanked by two walking cats and thick `#ff5400` edge loops, capped by a curved `#ff5400` marquee (`GOOD LOOKS INCLUDED • LET'S MAKE IT MAKE SENSE •`). | [Desktop Hero](./screenshots/two26-desktop-hero.png) |
| **About** | `.pin-spacer`: `3100px × 1440px` at `y=1342.8` | `"A BIT ABOUT US"` eyebrow over a 5-line centered statement. Scroll scrubbing transitions characters from muted peach to `#ff5400` and solid black while `#ff5400` sticker pills (`Professional overthinkers`, `Nerding out on design`, `Allergic to generic`) appear over the text. | — |
| **Showcase Strip** | `.section-slider-showcase` (`width: max-content`) | Horizontal flex strip of rounded visual tiles between About and Selected Works. | — |
| **Selected Works** | `2066px × 1440px` at `y=5262.8` (grid `1424 × 1408px`) | `"FEATURED PROJECTS / SELECTED WORKS"`, 3-column grid of tall rounded portrait cards (`HeyGluco`, `The Bagel Bar`, `Tanti Maria`, `Munchies and Cream`, `MVP`, `Yum Yum`). Each card pairs a clean media container with a 3-part footer (monogram badge, condensed title + `#ff5400` category, circular `#ff5400` `↗` button). Hovering triggers an SVG blob mask wipe (`.project-card-mask-overlay`, e.g., lavender on HeyGluco, cobalt blue on The Bagel Bar) transitioning to `img.project-img-hover`. Ends with `"WE COULD KEEP GOING, BUT THERE'S A WHOLE PAGE FOR THAT."` + tilted pills + `"See all projects"`. | [Card Hover Blob](./screenshots/two26-desktop-card-hover-blob.png) |
| **Services** | `2377px × 1440px` at `y=7328.8` | `"OUR SERVICES / THIS IS OUR THING"`. A continuous curved `#ff5400` SVG path draws over a faded peach base track as the user scrolls, linking 7 uppercase capabilities (`Brand Strategy`, `Brand Identity`, `Web Design`, `Illustration`, `Motion Design`, `Packaging Design`, `Art Direction`) with custom icon badges and tilted `1px solid #ff5400` pill callouts. | [Desktop Services](./screenshots/two26-desktop-services.png) |
| **Testimonials** | `1270px × 1440px` at `y=9705.8` (card `832 × 456.5px`) | `"TESTIMONIALS / APPARENTLY, THEY LIKE US"` above a large inset `#ff5400` rounded container holding 5 stacked CMS cards sharing `grid-area: 1 / 1` with opposing rotations, avatar, name, role, quote, and vertical progress ticks. | [Desktop Testimonials](./screenshots/two26-desktop-testimonials.png) |
| **FAQ** | `1227px × 1440px` at `y=10975.8` (list `812 × 843px`) | Asymmetric 2-column layout: left side has `"THINGS YOU MIGHT ASK"` above a sleeping black-and-white cat (`"ZZZ"`) with a bold `#ff5400` arrow; right side has 10 chat-style question pills. Item #1 starts open. Clicking another item collapses the previous one, outlines the active question in `#ff5400`, and reveals a right-aligned answer bubble with a `"26"` orange circular avatar. | [FAQ Expanded](./screenshots/two26-desktop-faq-expanded.png) |
| **Footer** | `900px × 1440px` at `y=12202.9` | Full-viewport `#ff5400` canvas with subtle lighter-orange looping background linework. Top-left: `"Okay, that's enough website"`, black `Let's Talk` pill, `bogdan@two26.studio`. Top-right: `Main Menu` (`Work`, `About us`), socials (`Instagram`, `Behance`, `LinkedIn`), `"Handmade by humans. Well, digitally"`, `"Bucharest, Romania"`. Bottom: full-width cream `"TWO 26"` wordmark bleeding off the lower edge + copyright. | [Desktop Footer](./screenshots/two26-desktop-footer.png) |
| **Contact Modal** | `.contact-page.is-active` (`100svh`, `z-index: 9999999`) | Fullscreen `#ff5400` overlay opened by `"Let's Talk"`: white `TWO 26` logo, white `✕ Close` pill, cream `"WANT TO START A NEW PROJECT?"` + `"or just say hello!"`, `bogdan@two26.studio` & `diana@two26.studio`, illustrated hand holding `"LET'S TALK :)"` card, and outlined social pills. | [Contact Modal](./screenshots/two26-desktop-contact-modal.png) |

### 1.4 Responsive Rules & Mobile (`390×844`) Observations
Verified from inline `<style>` rules (`--size-unit: 16`, root `font-size: var(--size-font)`):
- **Desktop (`>= 992px`):** `--size-container-ideal: 1440`, `clamp(992px, 100vw, 1920px)`.
- **Tablet (`<= 991px`):** `--size-container-ideal: 834`, `clamp(768px, 100vw, 991px)`.
- **Mobile Landscape (`<= 767px`):** `--size-container-ideal: 550`, `clamp(480px, 100vw, 767px)`.
- **Mobile Portrait (`<= 479px`):** `--size-container-ideal: 390`, `clamp(320px, 100vw, 479px)`.
- **Hamburger Breakpoint (`<= 768px`):** Desktop pills/hours collapse into a `40×40px` orange-bordered toggle button (`x=332, y=20`). Opening `.ham-navbar.is-open` shows a `rgba(249, 226, 225, 0.95)` overlay with stacked right-aligned `Work`, `About us`, and `Let's Talk ↗` pills ([Mobile Nav Open](./screenshots/two26-mobile-nav-open.png)).
- **Mobile Content Simplification:**
  - Hero removes the left/right edge cats while keeping the two central walking characters and curved marquee ([Mobile Hero](./screenshots/two26-mobile-hero.png)).
  - Selected Works collapses from 3 columns to 1 vertical column (`card #1`: `374 × 560px`).
  - Services (`1689.1px` tall vs `2377px` desktop) switches to `.service-path-mobile` — a vertical S-curve SVG spline alternating titles left/right while dropping the tilted descriptive callout pills to avoid horizontal crowding ([Mobile Services](./screenshots/two26-mobile-services.png)).
  - Testimonials cards switch from wide landscape (`832 × 456.5px`) to portrait (`299.2 × 397.8px`).
  - FAQ tucks a smaller sleeping cat beside `"THINGS YOU MIGHT ASK"` above full-width chat bubbles.
- **Navigation Pages Verified:** Clicking `Work` navigated to `https://two26.studio/work` (`"Work - Two26 Studio | Boutique Design Studio"`); clicking `About us` navigated to `https://two26.studio/about` (`"About Us - Two26 Studio | Boutique Design Studio"`).
- **Console Observation:** 10 SVG console errors (`Error: <svg> attribute height: Expected length, "auto".`) were logged on load.

---

## 2. Explicitly Unverified Items (Not Invented)
1. **Exact Webfont Family Strings & Computed Pixel Sizes:** Browser sandbox restrictions blocked `document.fonts` / `window.getComputedStyle` evaluation, and the external Webflow stylesheet (`cdn.prod.website-files.com/...webflow.shared.b7bbff796.css`) was not downloaded separately. Typography observations are therefore based on visual inspection and rendered bounding boxes rather than stylesheet font-family strings.
2. **Exact External JS Script Versions:** Executable `<script>` tags are stripped in DOM inspection and `networkRequests()` only reported the root document request; GSAP/ScrollTrigger/SplitText/Lenis usage is inferred from `.pin-spacer`, inline `translate3d`/`rotate` transforms, and `.hero-line-mask` DOM patterns, not verified library version headers.
3. **Testimonials Card-Cycle Trigger:** No visible prev/next button controls appeared in the DOM HUD; swipe/wheel/scroll progression inside the testimonial card stack was not triggered in the inspection script.
4. **Individual Case Study Page (`/work/heygluco`):** Clicking the `HeyGluco` card link on `/` did not trigger page navigation within the script timeout, so case study subpage layouts remain unverified.
5. **Showcase Slider at `1440×900`:** Observed at `795×812`, not captured separately at `1440×900`.

---

## 3. Extracted Creative Principles (Why They Work)

1. **Typography Scale, Weight & Hierarchy:** Pairing ultra-condensed uppercase display headlines with clean geometric sans body copy creates instant focal contrast. Condensed display lets massive multi-line headlines fit cleanly inside a single viewport without horizontal overflow.
2. **Oversized Editorial Headlines as Structural Anchors:** Headings like `LOOKING SUSPICIOUSLY GOOD` and `SELECTED WORKS` function as architectural landmarks that orient a scrolling reader even without traditional section borders.
3. **Generous Whitespace & Breathing Room:** Tall vertical section spacing prevents the loud `#ff5400` accent and dense display type from feeling visually exhausting.
4. **Warm Triadic Color Discipline:** Using `#f9e2e1` blush and warm cream instead of stark `#ffffff` makes high-saturation `#ff5400` and `#000000` feel tactile and editorial rather than harsh or clinical.
5. **Visual Storytelling Through Tactile Metaphors:** Chat-bubble FAQs, fanned physical testimonial cards, and sticker pills turn passive UI blocks into recognizable everyday objects, boosting emotional warmth.
6. **Playful yet Confident Personality:** Copy (`"No funny business"`, `"Apparently, they like us"`, `"Okay, that's enough website"`) breaks corporate stiffness while keeping project cards uncluttered and credible.
7. **Unified Illustration & Line-Art Grammar:** Keeping every illustration in a strict 3-color palette (black ink, `#ff5400`, warm cream) prevents illustrated moments from clashing with project photography.
8. **Purposeful Scroll & Hover Choreography:** Scroll-scrubbed text color reveals, curved SVG path drawing, and organic hover blob masks reward cursor and scroll exploration without blocking primary links.
9. **Clear Interaction Feedback:** The `"Let's Talk"` pill fill sweep and FAQ `#ff5400` border + `"26"` reply avatar give immediate visual confirmation of state change.
10. **Strict Content Hierarchy:** Project cards show only 4 data points (visual thumbnail, monogram, title, category) on initial glance, hiding secondary detail until interaction.
11. **Alternating Visual Rhythm While Scrolling:** Varying section geometry (full-bleed hero → centered pinned text → horizontal strip → 3-col grid → diagonal spline → inset orange card box → 2-col FAQ → full-bleed footer) prevents scroll fatigue.
12. **Decisive Responsive Simplification:** On mobile (`390px`), dropping edge illustrations and service sub-pills keeps typography bold and readable rather than shrinking desktop density until it becomes illegible.

---

## 4. Translation into MotionForge Design Decisions

| Two26 Studio Principle | MotionForge Translation (Original Software Product) |
| :--- | :--- |
| Warm cream + `#ff5400` + ink editorial authority | **Creative Workspace:** Warm alabaster (`#FAF7F2`) + blush header band (`#F6E3DF`) + vermilion `#FF4D00` + blueprint cobalt `#1D4ED8` accents for presets, gallery, and storytelling. |
| High-contrast focused surface shifts (cream vs. full-bleed `#ff5400`) | **Dual-Environment Architecture:** Seamless transition from the bright Editorial Creative Workspace into a **Dark Technical Testing Console (`#0E0F12`)** for numerical physics, curves, timeline scrubbing, and code export. |
| Tilted sticker pills & tactile metaphors | **Tactile Physics & Parameter Badges:** Interactive stiffness/damping pills, draggable spring pucks, and physical "Compare A vs B" detent switches — never decorative stickers covering essential controls. |
| Scroll-drawn SVG path connecting milestones | **Interactive Curve & Vector Visualizer:** Live SVG displacement/velocity plot, cubic Bézier handle canvas, and real-time `linear()` stop preview directly tied to user drag & parameter edits. |
| Conversational FAQ & concise card metadata | **Plain-English Motion Diagnostics & Presets:** Human-readable physics feel tags (*"Snappy detent"*, *"Heavy settle"*, *"Elastic pop"*) alongside exact numerical values and WCAG 2.3.3 reduced-motion diagnostics. |
| Proportional responsive scaling & mobile simplification | **Desktop Studio + Compact Responsive Inspector:** Full split-pane stage + inspector on desktop; collapsible bottom-sheet parameter console + playable touch stage on narrow viewports. |
