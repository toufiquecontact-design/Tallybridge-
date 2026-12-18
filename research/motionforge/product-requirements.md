# MotionForge — Product Requirements Document (PRD)

- **Document Status:** Phase 02 Implementation Blueprint (Derived from Approved Phase 01 Discovery)
- **Date:** 2026-12-08
- **Target Product Releases:** V1 (`1.0.0` Physics & Easing Core), V2 (`2.0.0` Comparison & Timeline), V3 (`3.0.0-lab` AI Feel Lab)

---

## 1. Product Vision

MotionForge is a browser-native, tactile motion-engineering studio where designers and front-end developers **physically experience** UI spring physics and easing curves, test real micro-interactions under realistic user gestures, compare behaviors side-by-side, verify motion accessibility, and export deterministic production code (`Motion for React`, `CSS linear()`, `CSS cubic-bezier()`, and `Web Animations API`).

---

## 2. Problem Statement

Product designers and front-end engineers currently operate across fragmented tools:
1. **Design tools (e.g., Figma Smart Animate)** fake easing between static frames and cannot transmit real pointer drag velocity or mid-flight spring interruption.
2. **Static curve utilities (e.g., `cubic-bezier.com`, `easings.net`)** visualize abstract racing dots rather than real interactive buttons, cards, toggles, and drawers.
3. **Timeline/vector tools (`Jitter`, `Rive`, `Lottielab`, `Theatre.js`)** output proprietary binaries, Lottie JSON, or video formats rather than clean, readable React + CSS component code.
4. **Code libraries (`Motion`, `react-spring`, `Anime.js v4`)** require slow IDE-edit → save → HMR → re-trigger loops to dial in `stiffness`, `damping`, and `mass`.
5. **Motion accessibility (`prefers-reduced-motion` / WCAG 2.3.3)** is routinely deferred to late QA instead of tested alongside primary choreography.

---

## 3. Target Audience & Jobs-To-Be-Done

- **Primary Persona 1 — Senior Product & Interaction Designer (Maya Lin):** Wants to grab, flick, and feel real UI physics without writing differential equations, then hand engineering exact verified parameters and snippets.
- **Primary Persona 2 — Front-End / Design Engineer (Arjun Patel):** Wants high-precision `tabular-nums` spring/curve inspection, mid-flight interruption verification, reduced-motion auditing, and 1:1 `Motion for React` / `CSS linear()` / `WAAPI` code export.
- **Secondary Persona 3 — Freelance Creative Technologist (Nadia Kouri):** Wants expressive interactive presets, magnetic/elastic micro-interactions, lightweight timeline sequencing, and clean snapshot versioning.

*(Full persona profiles and JTBD mappings are documented in [user-personas.md](./user-personas.md) and [jobs-to-be-done.md](./jobs-to-be-done.md).)*

---

## 4. Product Principles

1. **Tangible Before Theoretical:** Every numerical slider must move a real, draggable, interruptible UI artifact on screen.
2. **Useful Without AI:** Core physics, presets, feel heuristics, comparison, and code export must work 100% locally with zero API keys or logins.
3. **Dual-Environment Clarity:** Pair an expressive, warm **Light Editorial Creative Workspace** (presets, storytelling, orientation) with a high-contrast **Dark Technical Testing Console** (precision controls, curves, code).
4. **Honest Export Fidelity:** Never silently approximate a bouncy spring into a clamped `cubic-bezier` without alerting the user; surface exact runtime trade-offs.
5. **Real Release Integrity:** `V1`, `V2`, and `V3` are real runnable release snapshots inside one origin — never fake badges and never mutating Git branches.

---

## 5. Core Use Cases

| ID | Use Case | Target Release |
| :--- | :--- | :---: |
| **UC-01** | Drag and throw a UI card/puck across the stage, edit `stiffness` or `damping` mid-flight, and inspect the resulting displacement/velocity curve. | V1 |
| **UC-02** | Sculpt a `cubic-bezier(x1, y1, x2, y2)` curve visually on real UI targets (button press, drawer slide, toast) and export CSS or Motion config. | V1 |
| **UC-03** | Build and test `hover`, `click`, and `drag` micro-interactions on real UI primitives, then toggle `prefers-reduced-motion: reduce` to verify safe fallback behavior. | V1 |
| **UC-04** | Save named experiments locally in IndexedDB, tag them, reload across browser restarts, and import/export portable JSON bundles. | V1 |
| **UC-05** | Compare Config A vs. Config B side-by-side under an identical synchronized trigger and inspect parameter + settle-time diffs. | V2 |
| **UC-06** | Sequence a multi-element UI choreography in a lightweight timeline (`Play`, `Pause`, `Reverse`, `Scrub`, `0.25x–2x`) and export `WAAPI` / `Motion` code. | V2 |
| **UC-07** | Switch seamlessly between `V1`, `V2`, and `V3` application releases without losing saved experiments created in newer versions. | V1–V3 |
| **UC-08** | Describe a qualitative motion feel (*"heavy, controlled, slightly elastic"*) via local feel chips (V1+) or optional BYOK LLM assistant (V3) to generate reasoned, editable configs. | V3 (LLM) / V1 (Local) |

---

## 6. Functional Requirements

### FR-01: Editorial Home & Workspace Entry (V1)
- FR-01.1: Render an immediate interactive mini-playground above the fold on `/` with zero login gate (`< 3s` time to first drag/click).
- FR-01.2: Provide direct navigation into `/studio`, `/presets`, and `/versions`.

### FR-02: Physics Laboratory (V1)
- FR-02.1: Support both **Physical mode** (`mass`, `stiffness`, `damping`, `velocity`, `restSpeed`, `restDelta`) and **Perceptual mode** (`visualDuration`, `bounce`).
- FR-02.2: Support direct pointer drag-and-throw with real release velocity (`px/s`) handoff and mid-flight interruption when grabbed while oscillating.
- FR-02.3: Updating sliders while an object is in motion must recalculate trajectory smoothly from the current `{ position, velocity }` without snapping back to origin.
- FR-02.4: Render a synchronized live SVG displacement/velocity plot, settle time (`ms`), and overshoot percentage (`%`) driven by `motion`'s `spring()` generator.

### FR-03: Easing Studio (V1)
- FR-03.1: Provide an interactive 2D Bézier SVG canvas with draggable `P1` and `P2` handles (`x ∈ [0, 1]`, `y ∈ [-0.5, 1.5]`), duration input (`100ms–2000ms`), and standard presets.
- FR-03.2: Preview CSS `linear()` curve stops alongside `cubic-bezier(...)` on real animated UI targets.

### FR-04: Interaction Playground (V1 Core; V2 Expanded)
- FR-04.1 (V1): Support `Hover`, `Click/Tap`, and `Drag` trigger bindings across `Pill Button`, `Interactive Card`, `Toggle Switch`, and `Slide Drawer`.
- FR-04.2 (V2): Add `Magnetic Cursor Pull` and `Elastic Boundary Snap` interaction modes.

### FR-05: Motion Accessibility Audit (V1)
- FR-05.1: Provide an in-console `prefers-reduced-motion` emulation toggle complying with WCAG 2.3.3.
- FR-05.2: Automatically include reduced-motion handling (`useReducedMotion()` / `@media (prefers-reduced-motion: reduce)`) in exported snippets when enabled.

### FR-06: Motion Comparison (V2)
- FR-06.1: Render Config A (Vermilion `#FF6B2C`) and Config B (Cyan `#22D3EE`) side-by-side and trigger both on the exact same frame (`requestAnimationFrame`).
- FR-06.2: Overlay Config A and B curves on a shared graph and display a parameter + settle-duration + overshoot diff table.

### FR-07: Timeline Editor (V2)
- FR-07.1: Provide `Play`, `Pause`, `Reverse`, `Loop`, millisecond playhead scrubber, and `0.25x / 0.5x / 1x / 2x` speed controls across sequenced UI tracks.

### FR-08: Code Export (V1 Core; V2 WAAPI)
- FR-08.1 (V1): Generate deterministic, copyable, downloadable code for `Motion for React`, `CSS linear()`, and `CSS cubic-bezier()`.
- FR-08.2 (V2): Add `Web Animations API (WAAPI)` export target (`element.animate(...)`).
- FR-08.3: Display explicit fidelity diagnostics when an export target cannot faithfully reproduce physics behavior (e.g., `cubic-bezier` clamping bounce or CSS lacking velocity inheritance).

### FR-09: Persistence & Presets (V1)
- FR-09.1: Curate ≥ 10 built-in reusable motion presets across UI categories.
- FR-09.2: Save, search, tag, duplicate, delete (with undo), and JSON import/export user experiments via IndexedDB (`idb-keyval`).

### FR-10: Real Application Version Selector (`V1 | V2 | V3`) (V1–V3)
- FR-10.1: Display a persistent, clickable `[ V1 | V2 | V3 ]` selector in the header.
- FR-10.2: Selecting a release mounts that release's actual frozen implementation module, capability set, changelog, and schema adapter without modifying Git state or losing experiments saved in other releases.

### FR-11: Optional AI Motion Assistant (V3)
- FR-11.1: Provide local deterministic feel chips in V1/V2; unlock optional natural-language prompt tuning in V3 via user-supplied BYOK credentials (`Settings`), outputting reasoning + editable parameters apply-able to Config A or B.

---

## 7. Non-Functional Requirements

- **Performance:** Stage interactions must target 60fps (120Hz capable on ProMotion displays); live physics position updates must bypass React full-tree reconciliation via `MotionValue` / refs / direct DOM/SVG updates, throttling React telemetry readouts cleanly.
- **Zero Layout Shift:** Console parameter counters must enforce `font-variant-numeric: tabular-nums`.
- **Accessibility:** Full keyboard operation for all controls, sliders, preset cards, modal dialogs, curve handle nudging (`Arrow` keys + `Shift` fine/coarse step), and version switcher; WCAG AA contrast on both light editorial and dark console surfaces.
- **Offline & Local-First Resilience:** 100% of V1 and V2 features operate offline with zero external API keys after initial asset load.
- **Licensing Safety:** Zero GSAP runtime dependency (respecting Webflow's non-compete clause); MIT/Apache-2.0/ISC-compatible stack only.

---

## 8. Success Criteria

1. **V1 Acceptance:** All V1 Playwright E2E scenarios (drag/fling physics, mid-flight edit, Bézier edit, reduced-motion preview, IndexedDB reload persistence, Motion React + CSS `linear()` export, V1 release boundary check) pass with 0 console/runtime errors.
2. **V2 Acceptance:** Synchronized A/B replay delta `< 1 frame`, deterministic timeline scrubbing, WAAPI export verification, and verified **zero-data-loss V2 → V1 → V2 round-trip switching**.
3. **V3 Acceptance:** Graceful operation both with and without API credentials configured, preserving V1/V2 stability.

---

## 9. MVP Boundaries & Future Opportunities

- **Strict V1 Boundary:** No Timeline Editor, no A/B Compare Split, no LLM calls, no auth/accounts, no video/MP4 export.
- **Future Post-V3 Opportunities:** Shareable URL state compression (hash-encoded experiment links), Design Token JSON export (W3C Design Tokens Community Group motion format), and Figma Dev Mode MCP import bridge.
