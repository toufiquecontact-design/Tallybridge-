# MotionForge — Verified Source Register

- **Research Access Date:** 2026-12-08
- **Policy:** Every library claim, licensing note, pricing tier, and reference observation in `research/motionforge/` traces to either direct browser inspection or official/primary web search results retrieved on 2026-12-08.

---

## 1. Primary Visual Reference (Direct Browser Inspection)

| Source | Access Date | Verified Evidence |
| :--- | :--- | :--- |
| **Two26 Studio** (`https://two26.studio/`) | 2026-12-08 | Live Desktop (`1440×900`), Tablet-width (`795×812`), and Mobile (`390×844`) inspections; `/work` and `/about` routes; inline CSS responsive clamping tokens (`1440`/`834`/`550`/`390`); `#ff5400` and `#f9e2e1` tokens; hover blob masks & CTA fill transitions; FAQ accordion behavior; 11 captured screenshots stored in `./screenshots/`. |

---

## 2. Animation Libraries & Runtimes

| Source | Canonical URL | Access Date | Key Verified Facts |
| :--- | :--- | :--- | :--- |
| **Motion (`motion.dev`)** | https://motion.dev/ | 2026-12-08 | MIT core license (`motion` / `motion/react`); WAAPI hybrid engine; `spring()` generator (`.next(t)` sampling and `spring(visualDuration, bounce).toString()` CSS `linear()` output); `Motion+` tier (~$399 USD / €299 one-time) bundling Motion Studio, Motion UI, Vault, AI Kit / MCP, Performance Doctor. |
| **GSAP (`gsap.com`) & Webflow** | https://gsap.com/ | 2026-12-08 | Acquired by Webflow; core + formerly Club plugins (SplitText, MorphSVG, DrawSVG, ScrollSmoother, Inertia) are 100% free for standard websites/apps, **but** governed by Webflow's proprietary Standard "No Charge" License with a **non-compete clause prohibiting competing visual animation tools**. |
| **React Spring** | https://github.com/pmndrs/react-spring | 2026-12-08 | MIT License; React & React Native physics hooks (`useSpring`, `useTransition`, `useChain`); `tension`/`friction`/`mass` model. |
| **Anime.js v4** | https://animejs.com/ | 2026-12-08 | MIT License; v4 rewrite with modular tree-shakeable entry points (`animate`, `createTimeline`, `stagger`, `waapi`, `svg`, `draggable`), native TypeScript types, ~10KB core / ~3KB `waapi` slice. |

---

## 3. Visual Editors, Vector Engines & Playgrounds

| Source | Canonical URL | Access Date | Key Verified Facts |
| :--- | :--- | :--- | :--- |
| **Theatre.js** | https://www.theatrejs.com/ | 2026-12-08 | Apache 2.0 License; `@theatre/studio` + `@theatre/core`; JSON state export (`state.json`) / `localStorage`. |
| **Rive** | https://rive.app/ | 2026-12-08 | MIT open-source runtimes; commercial cloud/editor plans (Free limited tier, Cadet ~$17/seat/mo or $108/yr, Voyager ~$49/seat/mo, Enterprise); exports binary `.riv` state-machine files + Rive CLI (`RML` / `.rev`). |
| **Lottielab & LottieFiles** | https://lottielab.com/ / https://lottiefiles.com/ | 2026-12-08 | Open-source Lottie / `.lottie` players; Lottielab Free ($0) & Pro ($12/editor/mo annual); LottieFiles plans ~$12–$19.99/user/mo. |
| **Jitter** | https://jitter.video/ | 2026-12-08 | Browser UI/marketing timeline editor with Figma plugin; exports MP4, WebM, MOV, GIF, and Lottie JSON (no native Motion React code export); freemium (watermarked) + paid Pro/Max/Ultra tiers. |
| **Phase** | https://phase.com/ | 2026-12-08 | UI/UX state-based micro-interaction & design-to-code prototyping tool (freemium to team tiers; JSON/video + CSS/React handoff focus). |
| **SVGator** | https://www.svgator.com/ | 2026-12-08 | Vector SVG animator exporting SVG, CSS, JS, Lottie; Free limited tier + Pro ~$20/user/mo annual (~$38/mo monthly). |
| **Motionity** | https://motionity.app/ | 2026-12-08 | Free, MIT-licensed open-source web motion graphics keyframe editor. |
| **Unicorn Studio** | https://unicorn.studio/ | 2026-12-08 | Visual WebGL shader & 2D/3D web-effect platform. |
| **Easing Wizard** | https://easingwizard.com/ (`https://github.com/roydigerhund/easingwizard`) | 2026-12-08 | Open-source interactive CSS easing/spring/bounce editor supporting CSS `linear()`, Tailwind, and MCP. |
| **Kinetics & `css-spring`** | https://github.com/codepunkt/css-spring | 2026-12-08 | Open-source CSS keyframe / `linear()` spring generators. |
| **OSS React Curve/Physics Repos** | `https://github.com/nikhils4/ui-beats`, `https://github.com/AmyangXYZ/reze-studio`, `https://github.com/BeAWitch/wave-maker`, `https://github.com/giotiskl/physics-playground` | 2026-12-08 | Reference implementations for React/TS curve studios, dopesheets, Konva wave editors, and TypeScript physics simulations. |

---

## 4. Web Standards, State, Testing & Dev Tooling

| Source | Canonical URL | Access Date | Key Verified Facts |
| :--- | :--- | :--- | :--- |
| **W3C WCAG 2.3.3** | https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html | 2026-12-08 | Level AAA criterion: motion triggered by interaction must be disableable unless essential; `prefers-reduced-motion` CSS media query & `window.matchMedia` pattern. |
| **Next.js** | https://nextjs.org/ | 2026-12-08 | MIT License; App Router framework. |
| **Zustand & `idb-keyval`** | https://github.com/pmndrs/zustand / https://github.com/jakearchibald/idb-keyval | 2026-12-08 | Zustand (MIT) `persist` middleware with custom async `StateStorage` backed by `idb-keyval` (ISC) for Next.js client-side IndexedDB persistence. |
| **Playwright** | https://playwright.dev/ | 2026-12-08 | Apache-2.0 License; browser E2E testing including IndexedDB reload verification and reduced-motion emulation. |
| **Figma Dev Mode MCP** | https://www.figma.com/ | 2026-12-08 | Official Figma Dev Mode MCP server exposes frames, variables, auto-layout, and local asset links to MCP clients (requires paid Figma Dev Mode plan + Figma Desktop app). |
