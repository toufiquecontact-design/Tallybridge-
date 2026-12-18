# MotionForge — Acceptance Criteria Master Checklist

## 1. V1 Release Gate (`1.0.0 — Physics & Easing Core`)

### Dual-Environment & Visual System
- [ ] Creative Workspace uses Light Editorial tokens (`#FAF7F2` paper, `#F6E3DF` blush, `#FF4D00` vermilion, `#111111` ink) with zero Two26 proprietary assets or copy.
- [ ] Testing Console uses Dark Precision tokens (`#0E1014` bg, `#15181F` panels, `#FF6B2C` signal curve) with `tabular-nums` on all numeric telemetry.
- [ ] No purple AI gradients, no glassmorphism overuse, and no decorative badges overlapping controls.

### Physics Laboratory
- [ ] Dragging any stage object captures pointer, halts active oscillation cleanly, and hands off release velocity (`px/s`) on release.
- [ ] Adjusting `stiffness`, `damping`, or `mass` while the object is oscillating continues motion smoothly from current `{ position, velocity }` without snapping to `0`.
- [ ] Toggle between Physical (`mass`, `stiffness`, `damping`, `velocity`) and Perceptual (`visualDuration`, `bounce`) preserves valid solver output.
- [ ] Live SVG displacement/velocity plot updates synchronously and caps low-damping previews safely (`<= 5000ms`) with warning.

### Easing Studio & Core Playground
- [ ] Dragging Bézier handles `P1`/`P2` clamps `x ∈ [0, 1]` and allows `y ∈ [-0.5, 1.5]`; invalid pasted strings show inline validation errors.
- [ ] `Pill Button`, `Interactive Card`, `Toggle Switch`, and `Slide Drawer` respond to bound `Hover`, `Click`, and `Drag` triggers using the active config.
- [ ] Toggling `Reduced Motion` emulates WCAG 2.3.3 `prefers-reduced-motion: reduce` behavior live on the stage.

### Code Export & Persistence
- [ ] Generates valid copyable code for `Motion for React`, `CSS linear()`, and `CSS cubic-bezier()`, including optional reduced-motion wrappers.
- [ ] Exporting an oscillating spring to `CSS cubic-bezier()` displays an explicit fidelity warning.
- [ ] Experiments save to IndexedDB (`idb-keyval`), survive browser reloads, support tag search, duplication, deletion with undo, and JSON import/export with validation.

---

## 2. V2 Release Gate (`2.0.0 — Comparison & Timeline`)

- [ ] **A/B Comparison Stage:** Config A (`#FF6B2C`) and Config B (`#22D3EE`) replay identical click/drag triggers on the same `rAF` frame and render overlaid curves + diff table.
- [ ] **Timeline Editor:** Supports `Play`, `Pause`, `Reverse`, `Loop`, `0.25x / 0.5x / 1x / 2x` speed, track start offsets, and deterministic playhead scrubbing (`ms`).
- [ ] **Expanded Playground & Export:** Adds `Magnetic Cursor` and `Elastic Boundary` modes plus standalone `WAAPI` (`element.animate`) code export.
- [ ] **Version Round-Trip Integrity:** Switching `V2 → V1 → V2` disables V2 UI panels cleanly in V1, preserves `v2.comparisonConfigB` and `v2.timelineTracks` across V1 edits, and restores full V2 editing upon switching back.

---

## 3. V3 Release Gate (`3.0.0-lab — AI Feel Lab`)

- [ ] **Zero-Key Resilience:** V3 loads and runs all V1/V2 features + local feel presets with zero external API key configured.
- [ ] **Optional BYOK Assistant:** Valid prompt returns clamped physics parameters + rationale card + 1-click `"Apply to Config B (Compare)"`; invalid credentials or offline failures degrade gracefully to local heuristics.
- [ ] **Experimental Isolation:** `V3-lab` capabilities carry clear `LAB` experimental indicators and never affect `V1` or `V2` stability.

---

## 4. Engineering Quality Gates (Every Release)

- [ ] `npm run lint` (`eslint`) exits `0` with zero errors.
- [ ] `npx tsc --noEmit` exits `0` with zero type errors.
- [ ] `npm run build` (`next build`) succeeds cleanly.
- [ ] Playwright E2E suite passes on Desktop (`1440×900`) and Mobile (`390×844`) with zero uncaught console/page errors.
- [ ] Annotated Git tags (`release/v1.0.0`, `release/v2.0.0`, `release/v3.0.0-lab`) created at verified commits.
