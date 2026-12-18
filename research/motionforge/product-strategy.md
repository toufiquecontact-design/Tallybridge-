# MotionForge — Product Strategy

## 1. Product Vision & Positioning

- **Product Name:** MotionForge
- **Category:** Interactive Motion Design & Physics Playground
- **One-Line Positioning:** A tactile motion-engineering studio where designers and front-end developers *feel* spring physics and easing curves on real UI objects, compare behaviors side-by-side, verify reduced-motion safety, and export production-ready code.
- **Anti-Positioning:** Not an AI prompt box that spits out black-box CSS. Not a video/Lottie keyframe timeline trying to replace After Effects or Jitter.

---

## 2. Core Strategic Pillars

1. **Tangible Physics First:** Motion parameters (`mass`, `stiffness`, `damping`, `velocity`, `bounce`, `restSpeed`/`restDelta`) are experienced through direct manipulation — grabbing, dragging, throwing, and interrupting physical objects mid-flight — never as dead math tables.
2. **Dual-Surface Harmony (Editorial Light + Precision Dark):**
   - Light Editorial Workspace teaches, curates presets, frames storytelling, and manages versioned releases.
   - Dark Testing Console delivers uncompromising numerical accuracy, live displacement/velocity plots, timeline playback, performance telemetry, and clean code export.
3. **Honest Multi-Target Export Fidelity:** Exported code (`Motion for React`, `CSS linear()`, `CSS cubic-bezier()`, `Web Animations API`) must match the live preview as closely as each browser runtime allows — and explicitly surface fidelity notes whenever a target cannot express spring velocity inheritance or bounce (e.g., `cubic-bezier` clamping vs. CSS `linear()`).
4. **Motion Accessibility Built Into the Loop:** Designers test `prefers-reduced-motion: reduce` live inside the console alongside Config A and Config B, exporting safe fallbacks automatically.
5. **Real Application Versioning (V1 / V2 / V3):** Users can switch between immutable release experiences (`V1` Physics & Easing Core, `V2` Timeline & Multi-Target Comparison, `V3` Optional AI Feel Translator & Advanced Choreography) without losing saved experiments or mutating developer Git branches.

---

## 3. Signature Experience: "The Tangible Toss & Live A/B Split"

Every competitor makes you change a number and click "Replay". MotionForge's signature interaction is:
1. **Grab & Fling Any Live UI Artifact** (a tactile pill button, stacked notification card, magnetic badge, or spring drawer) directly inside the dark Physics Stage.
2. **Real-Time Mid-Flight Tuning:** While the object is oscillating or settling, adjust `stiffness` or `damping` and watch the active spring coil visualizer, velocity vector, and settle curve react **without resetting the animation**.
3. **One-Click A/B Split Replay:** Press `Compare` (or `C`) to duplicate the stage into Config A (Vermilion `#FF6B2C`) vs. Config B (Cyan `#22D3EE`). Trigger the exact same click/drag/release vector across both lanes simultaneously to see — and feel — why `stiffness: 420, damping: 28` snaps cleaner than `stiffness: 240, damping: 14`.

---

## 4. Non-AI Core vs. Optional AI Enhancement

| Layer | Behavior Without Any API Key | Behavior With Optional AI Provider (V3) |
| :--- | :--- | :--- |
| **Physics & Easing** | 100% full solver, drag stage, Bézier editor, `linear()` generator | Unchanged — deterministic math |
| **Feel-to-Parameters** | Built-in deterministic **Feel Dictionary & Heuristic Mapper** (*"heavy"*, *"snappy"*, *"elastic"*, *"calm"*) maps adjectives locally | Optional LLM interpreter parses nuanced natural-language descriptions (*"like a mechanical camera shutter with zero wobble"*) with step-by-step physics reasoning |
| **Accessibility** | Instant `prefers-reduced-motion` emulation & safe opacity/scale fallback generation | Suggests contextual reduced-motion alternatives per interaction type |
| **Code Export** | Deterministic AST/template generators for Motion React, CSS, WAAPI | Optional framework-idiomatic refactoring hints |

---

## 5. Success Metrics (Verifiable Behavioral Goals)
- **Time-to-First-Interaction:** `< 3 seconds` from landing to dragging or triggering a live physics object (no login gate).
- **Export Fidelity Confidence:** Zero runtime mismatch between `spring()` generator preview and exported `Motion for React` / CSS `linear()` output.
- **Version Switch Safety:** `0%` data loss when switching between V1, V2, and V3 workspaces with existing IndexedDB experiments.
- **Reduced-Motion Coverage:** `100%` of exported code snippets include optional or default `prefers-reduced-motion` handling.
