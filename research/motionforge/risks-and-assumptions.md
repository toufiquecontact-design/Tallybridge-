# MotionForge — Risks, Assumptions & Mitigations

## 1. Technical & Architectural Risks

| Risk | Severity | Likelihood | Impact | Mitigation Strategy |
| :--- | :---: | :---: | :---: | :--- |
| **GSAP Licensing Non-Compete Trap** | Critical | High (if used) | Webflow's Standard GSAP License prohibits building competing visual animation tools. | **Do not include GSAP in MotionForge.** Build cleanly on MIT-licensed `motion` (`motion/react` + `spring()`), native `WAAPI`, and SVG. |
| **Export-to-Preview Fidelity Drift** | High | Medium | Users copy exported CSS/WAAPI code that looks noticeably different from the live React stage (especially for bouncy springs or interrupted drags). | Drive preview curve sampling directly from `motion`'s `spring()` generator, use CSS `linear()` for spring CSS export, and show explicit inline fidelity warnings whenever `cubic-bezier` or CSS cannot express velocity inheritance. |
| **Mid-Flight Parameter Edit Snapping** | High | Medium | Adjusting `stiffness` or `damping` while an object is oscillating resets position to `0` or causes violent velocity spikes. | Maintain continuous `{ position, velocity }` state in an imperative `requestAnimationFrame` / MotionValue loop rather than re-mounting React keyframes on slider drag. |
| **Schema Corruption Across V1 / V2 / V3 Switching** | High | Medium | Switching from V2/V3 down to V1 accidentally strips `timelineTracks` or `comparisonConfigB` from IndexedDB records. | Store all experiments in a forward-compatible canonical envelope (`schemaVersion`), project downward on read, and use partial-merge writes so V1 never clobbers V2/V3 fields. |
| **High-Frequency State Re-Render Lag** | Medium | Medium | Updating React component trees at 60–120Hz on every animation frame degrades console responsiveness. | Keep live `x`/`y`/`velocity` physics inside MotionValues / refs / direct SVG `setAttribute` mutations, throttling UI telemetry readouts cleanly (e.g., 15–30Hz or on settle). |
| **IndexedDB Unavailability / Private Browsing Quotas** | Low | Low | Certain strict browser contexts block or reset IndexedDB. | Wrap `idb-keyval` in a resilient storage adapter that falls back gracefully to `localStorage` or in-memory session state with a visible backup JSON export option. |

---

## 2. Product & UX Assumptions (Challenged)

1. **Assumption:** *Designers want a full multi-track After Effects timeline in V1.*
   - **Challenge:** Tools like Jitter, Rive, and Lottielab already dominate multi-track vector timelines. Designers coming to MotionForge want **immediate tactile physics & interactive UI feedback** first; timeline sequencing makes far more sense as a focused V2 expansion once core physics feel is perfected.
2. **Assumption:** *AI natural-language generation is what differentiates a modern motion tool.*
   - **Challenge:** An AI text box that guesses CSS keyframes is fragile and removes the designer's hands from the craft. MotionForge wins by making physics **tactile and comparable** first; AI is strictly an optional accelerator in V3.
3. **Assumption:** *Two26 Studio's playful editorial aesthetic can carry a dense technical inspector.*
   - **Challenge:** Trying to put dense sliders and monospace numbers onto blush pink `#F6E3DF` with tilted stickers covering labels would ruin usability. **Mitigation:** Separate the Light Editorial Workspace (curated storytelling, presets, gallery) from the framed Dark Precision Testing Console (zero decorative stickers over controls, high-contrast `tabular-nums`).

---

## 3. Scope Guardrails
- Refuse to add authentication/accounts, backend databases, video rendering (`ffmpeg`/WebCodecs), or 3D WebGL shaders in V1–V3 unless explicitly scoped later — every guardrail protects core motion feel and export reliability.
