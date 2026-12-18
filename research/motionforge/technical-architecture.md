# MotionForge — Technical Architecture & Stack Evaluation

## 1. Technology Stack Evaluation

Every technology requested for Phase 01 has been evaluated against MotionForge's functional needs, licensing constraints, bundle overhead, and export fidelity requirements.

| Technology | Role Evaluated | Assessment & Decision | License / Constraints |
| :--- | :--- | :--- | :--- |
| **Next.js (App Router)** | Application framework & routing | **ADOPT.** Clean App Router separation between editorial workspace routes (`/`, `/presets`, `/versions`) and client-heavy `/studio` console (`'use client'`). Supports static prerendering and immutable release bundles. | MIT License |
| **TypeScript** | Strict state, physics, and AST/code-gen typing | **ADOPT.** Essential for versioned schema migrations (`v1 → v2 → v3`), typed physics parameter bounds, and deterministic code generation templates. | Apache-2.0 |
| **Motion for React (`motion/react`)** | Interactive drag/gesture stage & React runtime | **ADOPT.** Industry-standard declarative React animations, interruption-safe `useSpring`/`animate`, native `drag` + velocity transfer (`onDragEnd` velocity), and `useReducedMotion()`. | MIT License (`motion` core) |
| **Motion's `spring()` Generator** | Physics sampling, curve plotting, & CSS `linear()` | **ADOPT.** Verified from `motion.dev` docs: `spring({ keyframes, stiffness, damping, mass, velocity }).next(t)` samples exact frame coordinates `{ value, done }` for our SVG curve plotter, AND `spring(visualDuration, bounce).toString()` outputs native CSS `linear()` easing strings! | MIT License |
| **GSAP** | Alternative timeline/choreography engine | **REJECT FOR PRODUCT ENGINE.** Even though GSAP is now free under Webflow's Standard "No Charge" License, that license carries a **non-compete clause prohibiting building competing visual animation builders**. Using GSAP inside MotionForge creates unacceptable licensing risk. | Proprietary Webflow License (Non-compete risk) |
| **SVG** | Curve visualizers, spring coil, Bézier handles | **ADOPT.** Crisp resolution-independent plotting for displacement/velocity curves, draggable P1/P2 Bézier control points, and custom mechanical spring coil visualizers. | Web Standard |
| **HTML5 Canvas** | High-density particle/phase/60fps telemetry | **OPTIONAL / SELECTIVE.** Reserve Canvas only if timeline scrubbers or 120fps phase-space plots exceed ~500 live SVG nodes; SVG handles Physics Lab + Bézier graphs cleanly with native pointer accessibility. | Web Standard |
| **Web Animations API (WAAPI)** | Native browser compositor playback & export target | **ADOPT.** Zero-dependency imperative playback (`element.animate()`) for Easing Studio, Timeline sequencing, and clean WAAPI export code. Note: `linear()` easing inside WAAPI lets browsers run spring curves on the compositor thread. | Web Standard |
| **Zustand** | Global studio state, A/B configs, undo/redo, active release | **ADOPT.** Lightweight, zero-provider boilerplate, clean slice architecture, and native `persist` middleware supporting custom async IndexedDB `StateStorage`. | MIT License |
| **localStorage** | Lightweight UI prefs & active version pointer | **ADOPT FOR PREFS ONLY.** Synchronous small key-value storage (`activeVersion`, `xrayMode`, `defaultExportFormat`, `reducedMotionPreview`) avoids FOUC on initial load. | Web Standard |
| **IndexedDB (`idb-keyval`)** | Saved experiments, snapshots, JSON import/export | **ADOPT.** Asynchronous structured storage for larger user experiment libraries, versioned snapshots, and preset collections without hitting `localStorage`'s ~5MB synchronous ceiling. | Web Standard + ISC (`idb-keyval`) |
| **Deterministic Code Gen** | Converting active state → React/CSS/WAAPI snippets | **ADOPT.** Pure TypeScript template builders (no fragile LLM calls!) mapping active physics/easing/timeline configs to formatted code + fidelity warnings. | In-house TS |
| **Playwright** | End-to-end & visual regression testing | **ADOPT.** Verifies drag/throw interactions, A/B comparison sync, IndexedDB persistence across reloads, `prefers-reduced-motion` emulation (`page.emulateMedia({ reducedMotion: 'reduce' })`), and V1/V2/V3 version switching. | Apache-2.0 |
| **Git (Tags & Branches)** | Source control & immutable release tagging | **ADOPT FOR ENGINEERING WORKFLOW.** Git tags (`v1.0.0`, `v2.0.0`, `v3.0.0`) mark verifiable release milestones without conflating Git branches with the in-app version selector. | GPLv2 tool |
| **Claude Code & Figma MCP** | Development acceleration & design token extraction | **DEV-TIME ONLY (OPTIONAL).** Useful during Phase 02 development to inspect Figma specs via Figma Dev Mode MCP (requires paid Figma Dev Mode + Desktop app) and speed up component authoring; **zero runtime dependency** in MotionForge. | External dev tooling |

---

## 2. Smallest Practical Technology Stack

- **Core Runtime:** `next`, `react`, `react-dom`, `typescript`, `tailwindcss`
- **Motion & Physics Engine:** `motion` (provides both `motion/react` and `motion`'s `spring()` generator) + native Browser **WAAPI** + **SVG**
- **State & Persistence:** `zustand` + `idb-keyval` (for async IndexedDB) + `localStorage` (tiny sync UI prefs)
- **Verification:** `playwright` + `eslint` + `tsc`

*Total runtime dependencies added beyond a standard Next.js starter: **only 3 packages** (`motion`, `zustand`, `idb-keyval`)!*

---

## 3. Core Technical Deep-Dives

### 3.1 Real-Time Parameter Updates & Animation Interruption
- **Challenge:** Changing `stiffness` or `damping` *while* an object is moving — or grabbing an oscillating card mid-flight — must feel continuous, not snap to `0` or restart from the beginning.
- **Architecture:** Use Motion's imperative `animate()` / `useMotionValue` + `useSpring` or a custom `requestAnimationFrame` spring state `{ position, velocity }` stepped via analytical or sub-stepped spring integration when sliders move mid-flight. When the user drags during oscillation, pointer capture halts the solver, tracks pointer delta, and hands off real release velocity (`px/s`) back to the spring on `onPointerUp`.

### 3.2 Spring Sampling & Curve Visualization
- Using `spring({ keyframes: [0, 1], stiffness, damping, mass, velocity })` from `motion`, step `generator.next(t)` at `8ms` or `16ms` intervals until `done === true` (capped at a safe max window, e.g., `5000ms`, to guard against near-zero damping).
- Derive exact metrics directly from the sampled curve:
  - **Settle Duration (`ms`):** Time `t` where `done === true`.
  - **Peak Overshoot (`%`):** `Math.max(0, (maxVal - 1) * 100)`.
  - **CSS `linear()` String:** Generate optimized stops via `spring()` stringifier or Ramer-Douglas-Peucker simplification so exported CSS remains concise (`< 40` stops) while matching the curve visually.

### 3.3 Timeline Synchronization (V2)
- Store choreography as an array of typed tracks `{ id, target, property, startMs, driver: SpringConfig | BezierConfig }`.
- A single master `playheadMs` clock drives playback (`Play`, `Pause`, `Reverse`, `0.25x–2x` speed) and allows deterministic scrubbing (`t = playheadMs`) by sampling each track's spring/Bézier generator at `Math.max(0, playheadMs - track.startMs)`.

### 3.4 Export Fidelity Guarantees
- **Motion for React:** Highest fidelity (1:1 match with `mass`, `stiffness`, `damping`, `velocity`, `drag`, and interruption).
- **CSS `linear()`:** High fidelity for triggered transitions (reproduces bounce & overshoot natively without JS), flagged transparently as *non-interruptible with velocity inheritance*.
- **CSS `cubic-bezier()`:** Exact match for Bézier presets; automatically displays an honest warning if user tries to export an oscillating spring as `cubic-bezier`.
- **Web Animations API (`WAAPI`):** Outputs `el.animate(...)` with `cubic-bezier(...)` or modern `linear(...)` easing + `MediaQueryList` reduced-motion guard.

### 3.5 Browser Performance & Accessibility
- Restrict animated properties in presets and stage objects to compositor-friendly transforms (`transform`, `opacity`, `clip-path`) — avoid animating layout properties (`width`, `top`, `left`) except in explicit educational demos.
- Provide an in-console **Frame Timing / Budget Indicator** (measuring frame delta via `rAF` timestamps) and built-in **WCAG 2.3.3 `prefers-reduced-motion` Emulation** toggle.

---

## 4. Strict Separation: 100% Local vs. External Credentials

| Capability | Runs 100% Local (No Key / No Network) | Requires Optional External API / Account |
| :--- | :---: | :---: |
| Physics Lab, Drag/Fling, Interruption | Yes | — |
| Easing Studio (`cubic-bezier` & `linear()`) | Yes | — |
| Interaction Playground & Reduced-Motion Audit | Yes | — |
| Timeline Editor & A/B Comparison | Yes | — |
| Deterministic Code Export (React, CSS, WAAPI) | Yes | — |
| Saved Experiments (IndexedDB + JSON Export/Import) | Yes | — |
| V1 / V2 / V3 Application Release Switcher | Yes | — |
| Deterministic Feel-to-Params Presets | Yes | — |
| **V3 Natural-Language AI Assistant** | — | Optional BYOK LLM API Key |
| **Dev-Time Design Token Sync** | — | Optional Figma Dev Mode Plan + Desktop MCP |
