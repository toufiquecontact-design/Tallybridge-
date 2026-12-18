# MotionForge — Phased Release & MVP Roadmap

## 1. Release Strategy Overview

MotionForge is planned as three distinct, verifiable application releases (`V1`, `V2`, `V3`) — each usable as a live selectable version inside the product and backed by annotated Git tags (`release/v1.0.0`, `release/v2.0.0`, `release/v3.0.0-lab`).

---

## 2. V1 — `1.0.0` ("Physics & Easing Core")

### V1 Must Contain
1. **Dual-Environment Shell:** Light Editorial Home & Preset Gallery + framed Dark Technical Testing Console.
2. **Physics Laboratory:**
   - Real-time interactive drag-and-throw stage (with mid-flight parameter editing and velocity handoff).
   - Both Physical (`mass`, `stiffness`, `damping`, `velocity`, `restSpeed`, `restDelta`) and Perceptual (`visualDuration`, `bounce`) controls.
   - Live SVG displacement/velocity curve plot + spring coil visualizer + settle/overshoot telemetry.
3. **Easing Studio:**
   - Interactive 2D cubic Bézier handle editor (`P1`, `P2`), easing presets, duration control, and CSS `linear()` preview.
4. **Core Interaction Playground:**
   - Hover, Click/Tap, and Drag bindings across 4 real UI primitives (`Pill Button`, `Interactive Card`, `Toggle Switch`, `Slide Drawer`).
5. **Reduced Motion A11y Preview:**
   - One-click `prefers-reduced-motion: reduce` stage toggle + automatic fallback code output.
6. **Code Export (V1 Formats):**
   - `Motion for React` (`motion/react`), `CSS linear()`, and `CSS cubic-bezier()` with explicit fidelity warnings.
7. **Local Persistence & Version Selector Foundation:**
   - `IndexedDB` (`idb-keyval`) Saved Experiments drawer + JSON import/export + immutable `V1` release manifest.

### V1 Deliberately Excludes (Strict Discipline)
- **No Timeline / Keyframe Multi-Track Editor** (deferred to V2 so V1 physics feel is extraordinary rather than diluted).
- **No A/B Split Comparison Stage** (deferred to V2 once single-stage physics + curve math is rock-solid).
- **No AI / LLM Natural-Language Assistant** (only deterministic local feel presets in V1).
- **No User Accounts, Cloud Sync, or Multiplayer Rooms** (zero backend/auth friction).
- **No Video/MP4/GIF Rendering Pipeline** (UI code & native browser motion, not video export).

---

## 3. V2 — `2.0.0` ("Comparison & Timeline Choreography")

### V2 Introduces
1. **Motion Comparison Stage (`Config A` vs `Config B`):**
   - Synchronized dual-lane replay on identical click/drag triggers.
   - Overlaid displacement curves (Vermilion A vs Cyan B) and tabular parameter + settle-time diff.
2. **Timeline Editor:**
   - Compact UI sequence timeline (`Play`, `Pause`, `Reverse`, `Scrub`, `0.25x–2x` speed, track delays/offsets, multi-element stagger preview).
3. **Expanded Interaction Playground:**
   - **Magnetic Cursor Pull** and **Elastic Boundary Snap** modes.
4. **Web Animations API (`WAAPI`) Code Export:**
   - Zero-dependency `element.animate(...)` export alongside Motion React and CSS.
5. **Upgraded Version History Hub (`/versions`):**
   - Side-by-side `V1` vs `V2` capability comparison and live schema validation when toggling back to `V1`.

---

## 4. V3 — `3.0.0-lab` ("AI Feel Lab & Experimental Choreography")

### V3 Introduces
1. **Optional AI Feel-to-Parameters Assistant:**
   - Natural-language feel translator (*"Make this interaction feel heavy, controlled and slightly elastic"*) with explicit parameter reasoning card and 1-click `"Apply to Config B (Compare)"`.
   - Configurable client-side via optional user-provided API credentials (never required for core functionality).
2. **Experimental Choreography & Physics Presets:**
   - Gesture-linked scroll/drag choreography templates, shared-element layout projection demos, and experimental solver presets cleanly isolated behind the `V3-lab` flag so `V1` and `V2` remain untouched.

---

## 5. Validation Gates Between Phases

| Gate | Required Proof Before Advancing |
| :--- | :--- |
| **Phase 01 → Phase 02** | Explicit user approval of this discovery, visual direction, and MVP scope. |
| **V1 Release Gate** | `eslint`, `tsc --noEmit`, `next build`, and Playwright tests verifying drag/throw physics, Bézier editing, IndexedDB reload persistence, reduced-motion toggle, and code export accuracy. Tag `release/v1.0.0`. |
| **V2 Release Gate** | Playwright verification of A/B synchronized replay, timeline scrubbing, WAAPI export, and **non-destructive V2 → V1 → V2 version switching**. Tag `release/v2.0.0`. |
| **V3 Release Gate** | Verification that V3 runs seamlessly with zero API key configured (local fallback) AND degrades gracefully on invalid API credentials without blocking V1/V2. Tag `release/v3.0.0-lab`. |
