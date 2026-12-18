# MotionForge — Motion-Design Ecosystem & Competitor Analysis

- **Research Date:** 2026-12-08
- **Scope:** Production animation libraries, vector/state-machine editors, CSS easing/spring generators, browser motion playgrounds, AI motion assistants, and open-source GitHub repositories.
- **Verification Standard:** All pricing, licensing, and capabilities reflect official documentation and repositories checked on 2026-12-08. Full URLs are indexed in [source-register.md](./source-register.md).

---

## 1. Core Animation Libraries & Runtimes

### 1.1 Motion (`motion.dev`) & Motion for React (`motion/react`)
- **Positioning:** Production-grade hybrid animation library for React, Vue, and vanilla JS; evolved from Framer Motion.
- **Primary Audience:** React/Next.js front-end developers and design engineers.
- **Core Features:** Declarative `<motion.*>` components, `AnimatePresence`, layout animations (`layoutId`), gestures (`drag`, `whileHover`, `whileTap`), scroll hooks (`useScroll`), plus `spring()` generator and WAAPI hybrid engine (runs hardware-accelerated transforms natively via WAAPI, falling back to JS for springs/gestures).
- **Interaction Model:** Code-first API; paired with commercial **Motion+** ecosystem (`Motion Studio` visual editor overlay, `Vault` examples, `Motion UI`, `AI Kit` / MCP server, `Performance Doctor`).
- **Design Quality & Capabilities:** High; supports interruption-safe spring physics, keyframes, and CSS `linear()` spring string generation (`spring(visualDuration, bounce).toString()`).
- **Code Export:** Library itself is runtime; `Motion+` Motion Studio edits parameters and syncs back to code; `spring()` outputs CSS `linear()` strings.
- **Extensibility:** High (MIT core, plugin-friendly via hooks and `motion/mini`).
- **Strengths:** Industry-standard React ergonomics, interruption-safe physics, official `spring()` generator, native `linear()` export.
- **Limitations:** Visual editing (`Motion Studio`), `Vault`, and `AI Kit` are paywalled behind `Motion+`; no built-in public multi-format A/B comparison sandbox (Motion/CSS/WAAPI side-by-side) in the free tier.
- **Pricing & Licensing:** Core `motion` package is **MIT License (free)**. **Motion+** membership is a one-time purchase (observed around $399 USD / €299 depending on regional pricing).

### 1.2 GSAP (GreenSock Animation Platform — `gsap.com`)
- **Positioning:** Veteran timeline & imperative choreography engine for the web (acquired by Webflow).
- **Primary Audience:** Creative agencies, marketing site developers, Webflow developers.
- **Core Features:** Master timelines, `ScrollTrigger`, `SplitText`, `MorphSVG`, `DrawSVG`, `ScrollSmoother`, `InertiaPlugin`, `Flip`.
- **Interaction Model:** Imperative JavaScript timelines and callbacks.
- **Design Quality & Capabilities:** Best-in-class timeline precision and SVG morphing/drawing; weaker React-state-driven interruption ergonomics than `motion/react`.
- **Code Export:** Runtime code only (no standalone GUI code exporter outside Webflow).
- **Extensibility:** High via GSAP plugins.
- **Strengths:** All formerly paid Club GSAP plugins are now **100% free** for standard web/client projects.
- **Limitations (CRITICAL ARCHITECTURAL CONSTRAINT):** Proprietary Webflow Standard "No Charge" License includes a **non-compete clause prohibiting using GSAP to build a software tool, plugin, or visual animation builder that competes with Webflow's visual animation capabilities**.
- **Pricing & Licensing:** Free for websites/apps under Webflow's Standard License (NOT MIT/open-source; prohibited for competing visual animation builders).

### 1.3 React Spring (`react-spring.dev` / `pmndrs/react-spring`)
- **Positioning:** Physics-first declarative animation library for React and React Native.
- **Primary Audience:** React/React Native developers building gesture-driven UIs.
- **Core Features:** `useSpring`, `useSprings`, `useTrail`, `useTransition`, `useChain`, `tension`/`friction`/`mass` physics model, interpolation outside React render cycles.
- **Interaction Model:** Hook-based state interpolation paired closely with `@use-gesture/react`.
- **Design Quality & Capabilities:** Smooth interruption-friendly physics; lacks built-in layout projection (`layoutId`) compared to Motion.
- **Code Export:** None (code library only).
- **Extensibility:** High; part of Poimandres ecosystem.
- **Strengths:** Pure spring mental model, React Native support, battle-tested gesture pairing.
- **Limitations:** Steeper API ergonomics for multi-step timelines; docs sandboxes are static demos rather than a multi-target studio/exporter.
- **Pricing & Licensing:** **MIT License (100% free, open source)**.

### 1.4 Anime.js v4 (`animejs.com`)
- **Positioning:** Lightweight, modular, framework-agnostic JavaScript animation engine (major v4 rewrite).
- **Primary Audience:** Creative front-end engineers building lightweight choreographies without framework lock-in.
- **Core Features:** Modular tree-shakeable entry points (`animate`, `createTimeline`, `stagger`, `waapi`, `svg`, `draggable`), native TypeScript types, spring physics, and ~3KB WAAPI slice (~10KB core `animate()`).
- **Interaction Model:** Imperative JS calls; inside React requires `useRef`/`useEffect` cleanup.
- **Design Quality & Capabilities:** Crisp timelines, staggers, SVG path animations, and lightweight WAAPI wrapper.
- **Code Export:** Code library only (no visual studio GUI).
- **Extensibility:** High modularity.
- **Strengths:** Tiny bundle footprint, native TypeScript in v4, MIT license.
- **Limitations:** Imperative React integration friction; older v3 patterns pollute LLM training data.
- **Pricing & Licensing:** **MIT License (100% free, open source)**.

---

## 2. Timeline, Vector & State-Machine Visual Editors

### 2.1 Theatre.js (`theatrejs.com`)
- **Positioning:** Programmatic motion design editor & timeline GUI overlaid onto live DOM/Three.js scenes.
- **Primary Audience:** Creative technologists, WebGL/Three.js developers, motion directors.
- **Core Features:** `@theatre/studio` visual keyframe/curve editor, sequence playhead, `@theatre/core` runtime, JSON state export (`state.json`) / `localStorage`.
- **Interaction Model:** Attach studio sheet to code objects, scrub timeline/curves visually, export state JSON.
- **Strengths:** Open source, true production DOM/3D binding, fine Bézier graph editing.
- **Limitations:** Exports opaque `state.json` keyed to `@theatre/core` runtime rather than clean standalone `Motion for React`, `CSS`, or `WAAPI` component code; geared toward timeline choreography over physical drag-and-throw spring playgrounds.
- **Pricing & Licensing:** **Apache 2.0 License (100% free, open source)**.

### 2.2 Rive (`rive.app`)
- **Positioning:** End-to-end interactive vector graphics and state-machine animation platform.
- **Primary Audience:** Product teams, mobile/game UI designers, brand illustrators.
- **Core Features:** Vector drawing, skeletal rigging, interactive State Machines, data binding, Rive CLI (`RML` / `.rev` backups).
- **Interaction Model:** Proprietary cloud/desktop vector editor exporting `.riv` binary files consumed by MIT runtimes (Web/React/iOS/Android/Flutter).
- **Strengths:** Tiny binary `.riv` runtime, true interactive state machines for complex character/icon UI.
- **Limitations:** Does not style or animate native HTML/CSS DOM layouts, React Tailwind components, or export CSS/Motion React code; authoring editor requires paid tiers for team production workflows.
- **Pricing & Licensing:** MIT open-source runtimes; commercial editor plans (Free limited tier; Cadet ~$17/seat/mo or $108/yr; Voyager ~$49/seat/mo; Enterprise custom).

### 2.3 Lottie Ecosystem (`LottieFiles`, `Lottielab`)
- **Positioning:** Portable vector animation format (JSON / compressed `.lottie` dotLottie container) bridging After Effects / web editors to runtime players.
- **Primary Audience:** Product designers and mobile/web teams shipping illustrated UI animations.
- **Core Features:** Browser timeline editors (`Lottielab`), Figma import, After Effects Bodymovin export, `lottie-web` / `dotlottie-web` players.
- **Strengths:** Ubiquitous cross-platform playback, compact `.lottie` packaging.
- **Limitations:** Fixed pre-baked vector timelines — poor fit for interruption-safe physics, DOM layout transitions, or gesture velocity transfer; does not output native React Motion or CSS code.
- **Pricing & Licensing:** Open-source players & Lottie Simple License for community assets; cloud editor subscriptions (Lottielab Free $0, Pro $12/editor/mo billed annually; LottieFiles ~$12–$19.99/user/mo individual/pro).

### 2.4 Web Motion & Visual Editors (`Jitter`, `Phase`, `SVGator`, `Motionity`, `Unicorn Studio`)
- **Jitter (`jitter.video`):** Browser timeline editor with Figma import exporting MP4, WebM, ProRes, GIF, and Lottie JSON. Freemium with watermark; paid Pro/Max/Ultra subscriptions. *Limitation:* No native Motion/React/CSS/WAAPI code export and no interactive physics playground.
- **Phase (`phase.com`):** UI prototyping and motion design platform aimed at state-based micro-interactions and design-to-code handoff (JSON/video + CSS/React-oriented handoff). Freemium to team tiers. *Limitation:* Closed SaaS platform focused on screen prototyping rather than live spring physics comparison + developer debugging console.
- **SVGator (`svgator.com`):** Dedicated vector SVG timeline animator exporting animated SVG, CSS, JS, or Lottie. Free limited tier; Pro ~$20/user/mo annual (~$38 monthly). *Limitation:* Timeline-keyframe centric, no interactive spring physics / gesture stage.
- **Motionity (`motionity.app`):** Free, **MIT-licensed** open-source browser keyframe/video motion graphics editor. *Limitation:* Video/canvas motion graphics focus, not UI component physics or React/WAAPI code export.
- **Unicorn Studio (`unicorn.studio`):** Visual WebGL shader & 2D/3D web-effect builder. *Limitation:* Shader/visual effects focus rather than UI interaction physics and easing curves.

---

## 3. CSS Easing Editors, Spring Generators & Open-Source Playgrounds

| Tool / Repo | Core Focus | Export / Output | Strengths | Limitations | License / Pricing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Easing Wizard** (`easingwizard.com`, `roydigerhund/easingwizard`) | Interactive Bézier, spring, bounce, wiggle, overshoot editor | CSS (`linear()` / `cubic-bezier`), Tailwind, MCP support | Modern UI, `linear()` support, open source | Primarily curve/timing preview; lacks full interactive gesture drag stage, timeline sequencer, and React Motion/WAAPI multi-export | Open source (GitHub) |
| **Cubic-Bezier.com** | Classic 2-handle cubic Bézier curve editor + race comparison | `cubic-bezier(x1,y1,x2,y2)` | Fast, iconic side-by-side timing race | No spring physics, no `linear()`, no drag gestures, no React/WAAPI code export | Free web tool |
| **Easings.net** | Reference cheat sheet of standard easing curves | CSS / SCSS / math snippets | Clean visual reference | Static catalog; no custom curve sculpting or physics playground | Open source |
| **Kinetics (`colorion.co`) & `codepunkt/css-spring`** | Spring-to-CSS `linear()` or `@keyframes` generators | CSS `linear()` or CSS keyframes | Bridges springs to zero-JS CSS | Single-purpose utility; no interactive drag/flick playground or A/B comparison | Free / Open source |
| **`nikhils4/ui-beats` (Motion Studio)** | React component library + integrated curve/spring studio | React + Motion code | Combines live preview with stiffness/damping/mass controls | Embedded inside a component snippet site rather than a dedicated workbench with timeline, A/B compare, and versioned releases | Open source (GitHub) |
| **`AmyangXYZ/reze-studio` & `BeAWitch/wave-maker`** | High-FPS curve/dopesheet editors (React + TS) | Project data / curves | Proves React + Canvas/WebGPU can drive smooth playheads and Bézier handles | Domain-specific (3D MMD animation / waves), not UI micro-interaction design | Open source (GitHub) |

---

## 4. AI Motion & Design-to-Code Ecosystem

- **Motion AI Kit & MCP (`motion.dev`):** Supplies coding agents (Claude Code, Cursor) with live Motion docs, `spring()` `linear()` generation, Vault examples, and *Performance Doctor* / `MotionScore` audits. Paid via `Motion+`.
- **Figma Official Dev Mode MCP Server:** Bridges Figma Desktop frames, variables, auto-layout, and SVG/image local endpoints directly to AI coding agents (requires paid Figma Dev Mode plan + running Figma Desktop app).
- **Generic AI UI Generators:** Often emit hallucinated Anime.js v3 syntax, fixed-duration `ease-in-out` defaults, or non-interruptible CSS animations without letting designers *feel* mass/stiffness/damping firsthand.

---

## 5. Key Market Gaps & Underserved Workflows

1. **No Unified "Playable Physics + Side-by-Side Comparison + Multi-Target Code" Workbench:** Existing tools force a split between *simple curve toys* (`cubic-bezier.com`, `Easing Wizard`), *heavy vector/video timelines* (`Jitter`, `Rive`, `Lottie`, `Theatre.js`), and *code-only libraries* (`Motion`, `react-spring`, `Anime.js v4`).
2. **Physics Feels Abstract Without Direct Manipulation:** Designers can move sliders on spring calculators, yet rarely get to **grab, fling, and interrupt** a real interactive UI component mid-flight while watching mass, stiffness, damping, and velocity react simultaneously.
3. **Missing 1:1 Cross-Target Export Transparency:** Tools rarely show how the *exact same physical intent* translates into `Motion for React`, `CSS linear()`, and `Web Animations API` — including honest fidelity warnings where CSS `cubic-bezier` cannot reproduce spring overshoot.
4. **Motion Accessibility (`prefers-reduced-motion` / WCAG 2.3.3) Is Treated as an Afterthought:** Almost no playground lets designers preview their live micro-interaction under emulated `prefers-reduced-motion: reduce` alongside the full-motion configuration before exporting.
5. **Versioned Release Exploration Is Rare in Browser Studios:** Users expect animation presets, but almost no creative web studio maintains a clean, non-destructive `V1 / V2 / V3` application release switcher that preserves older tool capabilities and saved state safely.
