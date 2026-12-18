# MotionForge — Feature Prioritization (`V1` / `V2` / `V3`)

---

## 1. Release Summary Matrix

| Feature | Release | Complexity | Core Dependencies |
| :--- | :---: | :---: | :--- |
| Dual-Environment Shell (`Creative Workspace` + `Testing Console`) | **V1** | Medium | Next.js App Router, Tailwind v4 tokens |
| Interactive Physics Lab (Drag/Throw + Mid-Flight Tune + SVG Curve) | **V1** | High | `motion` (`motion/react` + `spring()`), Pointer Events, SVG |
| Easing Studio (2D Bézier Handles + Presets + `linear()` Preview) | **V1** | Medium | SVG Pointer Capture, CSS `linear()`, WAAPI preview |
| Core Interaction Playground (`Hover`, `Click`, `Drag` on UI primitives) | **V1** | Medium | `motion/react`, Zustand config slice |
| Motion Preset Gallery (Curated library + 1-click load) | **V1** | Low | Static typed catalog + mini previews |
| Motion Accessibility (`prefers-reduced-motion` Stage Toggle) | **V1** | Low | `window.matchMedia`, CSS/React export toggle |
| Code Export (`Motion for React`, `CSS linear()`, `CSS cubic-bezier`) | **V1** | Medium | Pure TS generators + `spring().toString()` |
| Saved Experiments (`IndexedDB` + JSON Import/Export) | **V1** | Medium | `zustand/middleware` + `idb-keyval` |
| Feel Dictionary Chips (Offline deterministic feel presets) | **V1** | Low | Local feel-to-params lookup table |
| Immutable Version Selector Foundation (`V1` Registry + `/versions`) | **V1** | Medium | Release Manifest registry + Schema Envelope |
| Motion Comparison Stage (Synchronized Config A vs B + Diffs) | **V2** | High | Dual `rAF` clock + Overlay SVG curve + V1 solver |
| Timeline Editor (Play/Pause/Reverse/Scrub/Speed + Sequences) | **V2** | High | Master `playheadMs` clock + Track sampler |
| Expanded Playground (`Magnetic Cursor` & `Elastic Boundary`) | **V2** | Medium | Pointer distance fields + boundary damping |
| Web Animations API (`WAAPI`) Code Export | **V2** | Low | Pure TS WAAPI generator |
| Multi-Release Switcher (`V1 ↔ V2` Adapter & Validation) | **V2** | Medium | V1/V2 frozen snapshot modules + merge persistence |
| Optional AI Feel-to-Parameters Assistant (BYOK) | **V3** | Medium | Client-side BYOK fetch + schema validator + V2 Compare handoff |
| Experimental Choreography & Layout Projection Demos (`V3-lab`) | **V3** | Medium | `motion/react` `layoutId` + V3 release flag |

---

## 2. Detailed Feature Specifications by Release

### V1 — Essential Working Product (`1.0.0 — Physics & Easing Core`)

1. **Physics Laboratory**
   - **User Problem:** Designers cannot feel how `mass`, `stiffness`, `damping`, and `velocity` behave through static numbers.
   - **Expected Behavior:** Grab and fling UI targets with velocity handoff; edit parameters mid-flight without reset snapping; inspect live displacement/velocity SVG curves, settle time, and overshoot.
   - **Dependencies:** `motion` (`motion/react` + `spring()`), Zustand physics slice.
   - **Complexity:** High.
   - **Acceptance Criteria:** Dragging and releasing transfers pointer velocity; modifying `stiffness` mid-oscillation continues smoothly from current position/velocity; curve graph matches sampled `spring()` output.

2. **Easing Studio**
   - **User Problem:** Duration-based CSS transitions feel generic because standard cubic-bezier tools only show racing dots.
   - **Expected Behavior:** Drag `P1`/`P2` Bézier control handles (including Y overshoot), pick easing presets, adjust duration, and preview on real UI cards/buttons alongside `linear()` approximation.
   - **Dependencies:** SVG coordinate math, WAAPI/CSS transition preview.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Dragging handles updates `cubic-bezier(x1,y1,x2,y2)` live; invalid X values outside `[0,1]` are clamped; preview plays accurately.

3. **Core Interaction Playground (`Hover`, `Click`, `Drag`)**
   - **User Problem:** Springs tuned on circles don't reveal how real buttons, cards, toggles, and drawers feel.
   - **Expected Behavior:** Switch active UI primitive (`Button`, `Card`, `Toggle`, `Drawer`), bind Hover/Click/Drag triggers to the active spring/easing config, and view an event log strip.
   - **Dependencies:** Physics Lab & Easing Studio config slices.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Keyboard (`Enter`/`Space`) and pointer interactions trigger bound animations; reduced-motion toggle swaps heavy transforms for safe opacity/micro-scale fallbacks.

4. **Preset Gallery, Saved Experiments & Settings**
   - **User Problem:** Teams repeat tuning standard UI motions and lose experiments on page refresh.
   - **Expected Behavior:** Filter ≥10 curated presets, save/tag/search/duplicate/delete experiments in IndexedDB, export/import `.json` backups, and configure studio defaults.
   - **Dependencies:** `zustand` + `idb-keyval`.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Saved experiments survive hard page reloads; malformed JSON import shows clear validation errors without corrupting storage.

5. **Code Export (`Motion for React`, `CSS linear()`, `CSS cubic-bezier`)**
   - **User Problem:** Handing off motion specs verbally causes implementation drift.
   - **Expected Behavior:** Live syntax-highlighted generator outputs copyable/downloadable snippets with optional `prefers-reduced-motion` guard and honest fidelity warnings.
   - **Dependencies:** Physics/Easing state, `spring().toString()`.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Copying outputs valid TypeScript/CSS; selecting `CSS cubic-bezier` on an oscillating spring displays a clear fidelity warning.

6. **Version Registry Foundation (`V1` Snapshot)**
   - **User Problem:** Users need real versioned product releases rather than superficial labels.
   - **Expected Behavior:** Header displays `V1 | V2 | V3` switcher (with `V2`/`V3` either previewable as upcoming roadmap/locked in V1 or switching into their actual frozen implementations once built), backed by `ReleaseManifest` and canonical IndexedDB schema envelope.
   - **Dependencies:** Version Registry module, Zustand storage merge adapter.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Active release renders strictly from its manifest capability set; switching does not invoke Git commands.

---

### V2 — Advanced Creative Capabilities (`2.0.0 — Comparison & Timeline`)

1. **Motion Comparison Stage (`Config A` vs `Config B`)**
   - **User Problem:** Comparing subtle spring adjustments sequentially relies on faulty visual memory.
   - **Expected Behavior:** Dual synchronized stage lanes (`Vermilion A` vs `Cyan B`), single `"Replay Both"` trigger, overlaid displacement curves, and live parameter/settle/overshoot diff table.
   - **Dependencies:** V1 Physics/Easing engine, synchronized `rAF` dispatcher.
   - **Complexity:** High.
   - **Acceptance Criteria:** Both lanes launch on the same frame; diff table accurately flags changed values and settle-time delta.

2. **Timeline Editor**
   - **User Problem:** Coordinated multi-element entrances (backdrop → panel → list stagger) require delay/overlap inspection.
   - **Expected Behavior:** Add/reorder sequence tracks, drag start offsets, scrub playhead (`ms`), `Play`/`Pause`/`Reverse`/`Loop`, and switch playback speed (`0.25x–2x`).
   - **Dependencies:** Master `playheadMs` clock, `spring()` / Bézier track evaluator.
   - **Complexity:** High.
   - **Acceptance Criteria:** Scrubbing to any `t` renders deterministic intermediate positions for every track; reverse playback runs smoothly.

3. **Expanded Playground (`Magnetic` & `Elastic`) + `WAAPI` Export**
   - **User Problem:** Expressive web interactions need cursor attraction and bounded elasticity plus zero-dependency imperative JS export.
   - **Expected Behavior:** Toggle Magnetic cursor pull radius/strength and Elastic boundary stretch; export `element.animate(...)` WAAPI snippets.
   - **Dependencies:** V1 Playground, WAAPI template builder.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Exported WAAPI snippet runs cleanly in vanilla JS/TypeScript without `motion` installed.

---

### V3 — AI-Assisted & Expanded Capabilities (`3.0.0-lab — AI Feel Lab`)

1. **Optional AI Motion Assistant (BYOK)**
   - **User Problem:** Designers often know the *feeling* (*"heavy, controlled, slightly elastic"*) before knowing exact `stiffness`/`damping` numbers.
   - **Expected Behavior:** Accepts natural-language feel prompt (using local heuristic fallback when unconfigured, or user-supplied API key when configured), outputs reasoned `{ mass, stiffness, damping, velocity }` plus plain-English rationale, and lets the user apply to Config A or B and tweak manually.
   - **Dependencies:** V2 Comparison handoff, optional BYOK Settings fields, strict JSON schema parser.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Never blocks studio usage without an API key; invalid API key/network failure degrades cleanly to local feel mapper.

2. **Experimental Choreography Pack (`V3-lab`)**
   - **User Problem:** Showcase advanced shared-layout and gesture-linked choreography safely without risking `V1`/`V2` stability.
   - **Expected Behavior:** Isolated under `V3` `"LAB"` experimental release flag (`layoutId` shared-element transitions, scroll-linked velocity demos).
   - **Dependencies:** V2 Timeline & `motion/react` layout projection.
   - **Complexity:** Medium.
   - **Acceptance Criteria:** Toggling back to `V1` or `V2` cleanly hides `V3-lab` experiments while keeping saved data intact.

---

## 3. Explicitly Excluded from V1 (Scope Guardrails)

- **Timeline / Keyframe Sequence Editor** → Deferred to **V2**.
- **Side-by-Side A/B Motion Comparison** → Deferred to **V2**.
- **Magnetic & Elastic Playground Modes** → Deferred to **V2**.
- **Web Animations API (`WAAPI`) Code Export** → Deferred to **V2**.
- **AI Natural-Language Motion Assistant** → Deferred to **V3**.
- **Authentication, Cloud Accounts, Real-Time Multiplayer, & Video/MP4/Lottie Rendering** → **Out of Scope (V1–V3)**.
- **GSAP Integration** → **Permanently Excluded** due to Webflow non-compete license terms.
