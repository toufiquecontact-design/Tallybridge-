# MotionForge — Detailed Interaction & Module Specification

---

## Part A: Granular Interaction Contracts

### 1. Dragging an Object (Physics Stage)
- **Trigger:** `onPointerDown` on the active stage target (`Puck`, `Card`, `Pill`, `Drawer`).
- **Expected Behavior:** Captures pointer (`setPointerCapture`), immediately halts any active spring oscillation at its current coordinates (`position`), switches solver mode to `dragging`, and tracks pointer delta constrained softly inside stage bounds (with elastic edge resistance if pushed past boundary).
- **Visual Feedback:** Cursor switches `grab → grabbing`; live `#FF6B2C` tether line and stretched spring coil SVG connect anchor `(0, 0)` to the dragged object; live displacement (`dx, dy`) and instantaneous pointer velocity (`px/s`) counters update in `JetBrains Mono`.
- **State Changes:** `stageState = "dragging"`, active animation frame paused, rolling velocity ring buffer (`last 60ms` of pointer samples) recorded.
- **Edge Cases:** Pointer leaves viewport (handled safely by `setPointerCapture`); touch scrolling intercepted via `touch-action: none` on the stage target; grabbing an already-oscillating object mid-flight interrupts smoothly without jumping to origin.
- **Error States:** Invalid `NaN` pointer delta clamped safely to `0`.
- **Keyboard Accessibility:** Focus target and press `Arrow` keys (`10px` nudge, `Shift+Arrow` `40px` pull) to displace from anchor, then press `Enter` / `Space` to release!

### 2. Releasing an Object (Velocity Handoff)
- **Trigger:** `onPointerUp` / `onPointerCancel` (or `Space` / `Enter` after keyboard displacement).
- **Expected Behavior:** Computes clamped release velocity `(vx, vy)` from the pointer velocity ring buffer, hands `{ position, velocity }` directly to the spring solver, and animates smoothly back to target rest anchor `(0, 0)`.
- **Visual Feedback:** Velocity vector arrow flashes briefly at release magnitude and direction, fading as object settles; SVG curve plot highlights live trajectory; green `Settled in <X>ms` badge appears when `|pos| < restDelta && |vel| < restSpeed`.
- **State Changes:** `stageState = "settling" → "idle"`; updates `lastRunMetrics = { settleMs, peakOvershootPct, maxVelocity }`.
- **Edge Cases:** Zero-velocity slow drop still springs smoothly via displacement; extreme flick velocity clamped safely (e.g., `<= 4500 px/s`) to keep object inside visible bounds.
- **Error States:** If `damping < 1` prevents settling within `5000ms`, transitions gracefully to `"paused"` with `"Infinite / low-damping oscillation capped at 5s"` notice.
- **Keyboard Accessibility:** Pressing `Space` on a focused stage object triggers a deterministic horizontal/vertical impulse (`initialVelocity` from slider).

### 3. Adjusting Stiffness (`50 – 1200 N/m`)
- **Trigger:** Slider drag, numeric input edit, or `ArrowUp/Down` on stiffness control.
- **Expected Behavior:** Updates `config.stiffness` immediately. If the stage object is currently oscillating (`stageState === "settling"`), the next `rAF` solver step reads the new `stiffness` without resetting `position` or `velocity` — letting the user *feel* the spring stiffen mid-bounce!
- **Visual Feedback:** Live SVG displacement curve re-samples synchronously (`< 4ms`); spring coil stroke thickness/tension tightens visually; settle time counter updates immediately.
- **State Changes:** Updates `activeConfig.stiffness`, regenerates `sampledCurve`, refreshes Code Export snippet.
- **Edge Cases:** Rapid slider scrubbing throttles React code-string formatting (`100ms` debounce) while keeping stage physics & SVG curve at 60–120Hz.
- **Error States:** Typing non-numeric or `< 10` clamps on blur to `[10, 1500]` with inline range hint.
- **Keyboard Accessibility:** Full `<input type="range">` + `<input type="number">` (`Shift+Arrow` step `±10`).

### 4. Adjusting Damping (`1 – 120 Ns/m`)
- **Trigger:** Slider drag or numeric edit on damping control.
- **Expected Behavior:** Modifies friction resistance live mid-flight or at rest; recalculates critical damping ratio $\zeta = \frac{c}{2\sqrt{k \cdot m}}$ to classify feel (`Underdamped / Bouncy`, `Critically Damped`, `Overdamped / Heavy`).
- **Visual Feedback:** Overshoot peak marker rises/falls live on the SVG curve; damping-regime badge updates dynamically.
- **State Changes:** Updates `activeConfig.damping` + derived `dampingRatio`.
- **Edge Cases:** Setting damping near `1` generates high oscillation count; SVG curve caps sample horizon at `5000ms` and flags `"Long tail (>5s)"`.
- **Error States:** Values `<= 0` rejected/clamped to `1` to avoid division/infinite-energy loops.
- **Keyboard Accessibility:** Native slider/spinbutton (`±1`, `Shift ±5`).

### 5. Changing Mass (`0.2 – 10.0 kg`)
- **Trigger:** Slider drag or numeric edit on mass control.
- **Expected Behavior:** Scales inertial resistance of the object (`a = F / m`); heavier mass increases momentum and overshoot for the same stiffness/damping.
- **Visual Feedback:** Subtle visual weight cue on target object (subtle shadow depth / mass badge update) + wider, slower oscillation curve in SVG plot.
- **State Changes:** Updates `activeConfig.mass` (`0.1` step).
- **Edge Cases:** Switching between `Physical` (`mass/stiffness/damping`) and `Perceptual` (`visualDuration/bounce`) modes converts parameters cleanly via Motion's spring formulas.
- **Error States:** Mass `<= 0.05` clamped to `0.1` (`min=0.1`) to avoid zero-mass singularity.
- **Keyboard Accessibility:** Standard `0.1` step (`Shift ±0.5`).

### 6. Editing Easing Curves (`cubic-bezier` & `linear()`)
- **Trigger:** Dragging SVG handles `P1` or `P2`, pasting a `cubic-bezier(...)` string, or clicking an easing preset pill.
- **Expected Behavior:** Updates `(x1, y1, x2, y2)` in real time, redraws tangent handles and curve path, and optionally replays the preview target.
- **Visual Feedback:** Active handle scales `1.25x` with coordinate tooltip (`0.22, 1.00`); overshoot outside `[0, 1]` Y-axis renders subtle dashed boundary zone; `linear()` preview shows discrete sample points.
- **State Changes:** Updates `easingConfig.points`, `durationMs`, and CSS/WAAPI export strings.
- **Edge Cases:** Dragging `P1.x` or `P2.x` past `[0, 1]` is strictly clamped (`x ∈ [0, 1]`) per CSS spec while allowing `y ∈ [-0.5, 1.5]` for anticipation/overshoot.
- **Error States:** Pasting malformed text highlights input red/amber with `"Expected 4 numbers: cubic-bezier(x1, y1, x2, y2)"`.
- **Keyboard Accessibility:** Tab to `P1` or `P2` handle (`role="slider"` / SVG `tabIndex={0}`) and nudge with `Arrow` keys (`±0.02`, `Shift ±0.1`).

### 7. Selecting a Motion Preset
- **Trigger:** Clicking `"Load to A"` (or `"Compare in B"` in V2+) on a preset card in Preset Gallery or Drawer.
- **Expected Behavior:** Hydrates `configA` (or `configB`) with preset parameters, automatically triggers a clean playback demonstration on the stage, and preserves undo history (`Ctrl/Cmd+Z`).
- **Visual Feedback:** Active preset highlights with `#FF4D00` ring and toast (`"Loaded 'Snappy Detent' → Config A"`).
- **State Changes:** Pushes previous config to undo stack, replaces active config, switches stage mode (`physics` vs `easing`) if preset type differs.
- **Edge Cases:** Loading a `V2`-only choreography preset while viewing `V1` offers `"Switch to V2 to load full sequence, or load base spring into V1"`.
- **Error States:** Missing/corrupt preset fallback logs warning and retains current valid config.
- **Keyboard Accessibility:** Grid arrow/tab navigation + `Enter` to load.

### 8. Playing, Pausing, & Scrubbing Animations
- **Trigger:** Clicking `Play / Pause` (`Space` when inspector unfocused), `Reverse` (`V2+`), `Speed` (`0.25x–2x` in `V2+`), or dragging the Timeline playhead (`V2+`).
- **Expected Behavior:** Starts/pauses deterministic `rAF` playback or locks element cleanly to exact sampled progress at `playheadMs`.
- **Visual Feedback:** Playhead vertical line sweeps smoothly across both the Timeline (`V2+`) and Curve Graph; `Play` icon toggles cleanly to `Pause`.
- **State Changes:** Updates `playbackState = "playing" | "paused"`, `playheadMs`.
- **Edge Cases:** Clicking `Play` when already at end (`playheadMs === totalMs`) automatically resets `playheadMs = 0` and plays forward.
- **Error States:** Reduced-motion mode enabled displays `"Playback capped to reduced-motion safe fade"` indicator.
- **Keyboard Accessibility:** `Space` toggles Play/Pause; `Left/Right` scrubs `±16ms` (`Shift ±100ms`).

### 9. Resetting Experiments
- **Trigger:** Clicking `"Reset"` (`R` shortcut) or `"Reset to Defaults"`.
- **Expected Behavior:** Returns dragged object cleanly to anchor `(0, 0)` (soft reset) or restores release default preset (`hard reset` after single confirmation if unsaved edits exist).
- **Visual Feedback:** Brief toast with `"Undo"` button (`5s` window) after hard reset.
- **State Changes:** Resets physics `{ x: 0, y: 0, vx: 0, vy: 0 }` or restores default config while preserving Saved Experiments in IndexedDB.
- **Edge Cases:** Never wipes IndexedDB user library unless explicitly triggered inside Settings `"Clear Local Storage"` with confirmation modal.
- **Error States:** N/A.
- **Keyboard Accessibility:** Accessible button + `R` shortcut (ignored when typing inside inputs).

### 10. Saving Configurations (IndexedDB)
- **Trigger:** Clicking `"Save Experiment"` (`Cmd/Ctrl+S`), entering name & optional tags, submitting.
- **Expected Behavior:** Writes canonical `StoredExperiment` envelope asynchronously to IndexedDB via `idb-keyval` merge adapter.
- **Visual Feedback:** Button shows brief spinner (`< 50ms`) → green check `"Saved"` + experiment appears immediately in Saved Experiments drawer with miniature SVG curve thumbnail.
- **State Changes:** Appends/updates record in IndexedDB + Zustand `savedList`, clears `isDirty` flag.
- **Edge Cases:** Duplicate name appends version suffix or offers `"Update Existing"` vs `"Save as Copy"`.
- **Error States:** Storage quota/private-mode write failure falls back to `localStorage` and surfaces `"IndexedDB unavailable — download JSON backup"`.
- **Keyboard Accessibility:** `Cmd/Ctrl+S` opens/saves dialog; `Esc` cancels.

### 11. Comparing Two Motion Behaviors (`V2+`)
- **Trigger:** Switching to `Compare` mode or clicking `"Compare A vs B"`.
- **Expected Behavior:** Splits Stage Canvas into synchronized `Lane A (Vermilion)` and `Lane B (Cyan)` sharing identical target geometry and deterministic trigger dispatch on the exact same `rAF` frame.
- **Visual Feedback:** Dual displacement curves overlay on one SVG chart; diff table highlights non-matching parameters (`stiffness`, `damping`, `settleMs`, `overshoot`).
- **State Changes:** `stageLayout = "compare"`, activates `configB` slot.
- **Edge Cases:** Dragging in Lane A mirrors the exact release displacement/velocity vector onto Lane B upon release so even gesture throws can be compared 1:1!
- **Error States:** If `configB` is empty, auto-clones `configA` with slightly softened damping so the user immediately sees a meaningful comparison.
- **Keyboard Accessibility:** `C` toggles Compare mode; `Space` replays both lanes simultaneously.

### 12. Switching Product Releases (`V1 | V2 | V3`)
- **Trigger:** Clicking `V1`, `V2`, or `V3` in the persistent top-bar Version Selector Pill (or inside `/versions`).
- **Expected Behavior:** Mounts the target release's actual frozen implementation module from `ReleaseRegistry` (updating available modes, solver rules, and export targets), projects current workspace state through the release's schema read-adapter without destroying newer metadata, and logs the active release.
- **Visual Feedback:** Version pill indicator moves to selected release; brief status toast (`"Loaded V1.0.0 (Physics Core) — V2/V3 data preserved"`). If `V3`, amber `LAB` indicator activates.
- **State Changes:** Updates `activeReleaseId` in `localStorage` & `useReleaseStore`; swaps active `ReleaseImplementation` component boundary. Never touches Git!
- **Edge Cases:** Switching from `V2 Timeline` down to `V1` cleanly redirects `/studio?mode=timeline` to `/studio?mode=physics` with an informative notice rather than showing a 404.
- **Error States:** Corrupt snapshot adapter error opens safe recovery banner (`"Export JSON Backup"`).
- **Keyboard Accessibility:** `role="radiogroup"` / segmented tabs navigable via `Tab` + `ArrowLeft/Right` + `Enter`.

### 13. Exporting Code
- **Trigger:** Selecting export format tab (`Motion for React`, `CSS linear()`, `CSS cubic-bezier`, `WAAPI (V2+)`) and clicking `"Copy"` or `"Download"`.
- **Expected Behavior:** Runs deterministic pure TypeScript generator against active config + reduced-motion setting, renders highlighted snippet, and copies to clipboard.
- **Visual Feedback:** `"Copy"` morphs to green `"Copied ✓"` (`2s`); fidelity diagnostic banner displays green `"1:1 Match"` or amber runtime note.
- **State Changes:** Updates `preferredExportFormat` in `localStorage`.
- **Edge Cases:** Exported CSS `linear()` stops are simplified safely so line length stays practical while preserving bounce inflection points.
- **Error States:** Clipboard API permission denied selects all code text inside `<pre>` and prompts `"Press Cmd/Ctrl+C to copy"`.
- **Keyboard Accessibility:** Full tablist navigation + keyboard focusable Copy/Download buttons.

---

## Part B: 8-State Module Coverage Summary

All 11 MotionForge modules (`Home / Workspace`, `Motion Preset Gallery`, `Physics Laboratory`, `Easing Studio`, `Interaction Playground`, `Timeline Editor`, `Motion Comparison`, `Code Export`, `Saved Experiments`, `Version History`, `Settings`) retain full **Purpose, Main User Action, Important Controls, Expected Feedback, Loading State, Empty State, Error State, and Success State** definitions established in Phase 01, with V1/V2/V3 gating enforced cleanly by the Version Registry.
