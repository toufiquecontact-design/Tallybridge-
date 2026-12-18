# MotionForge — Phased Implementation Plan (Claude Code Single-Developer Blueprint)

Designed as sequential, independently testable milestones (`M1–M8`) so every step compiles cleanly, passes verification, and builds toward immutable releases `V1`, `V2`, and `V3`.

---

## Milestone 1 — Foundation, Tokens & Release Registry Skeleton (`V1 Core Prep`)
- **Objective:** Scaffold clean Next.js TypeScript project, dual-theme design tokens, and the `ReleaseManifest` registry + storage envelope.
- **Features:** Typography setup (`Inter`, `Urbanist`, `Barlow Condensed` or confirmed display choice, `JetBrains Mono`), light/dark token CSS variables, `RELEASE_REGISTRY`, `idbStorage` (`idb-keyval`) adapter with `localStorage` fallback.
- **Expected Files/Modules:**
  - `src/app/layout.tsx`, `src/app/globals.css`
  - `src/releases/types.ts`, `src/releases/registry.ts`
  - `src/store/idbStorage.ts`, `src/store/useReleaseStore.ts`, `src/store/useStudioStore.ts`
- **Dependencies:** `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `motion`, `zustand`, `idb-keyval`.
- **Acceptance Criteria:** `tsc --noEmit` & `eslint` pass; storage round-trip preserves `v2`/`v3` fields during partial `core` updates.
- **QA Scenarios:** Unit check of envelope partial-merge; verify `V1`/`V2`/`V3` manifests load cleanly.
- **Risks:** Next.js SSR hydration mismatch if `localStorage`/`IndexedDB` read synchronously during render → **Mitigation:** `hasHydrated` client guard.

## Milestone 2 — Pure Motion Engine & Deterministic Code Generators (`V1 Engine`)
- **Objective:** Build framework-agnostic physics solver, `spring()` curve sampler, Bézier evaluator, and V1 code exporters.
- **Features:** Continuous `rAF` spring integration supporting mid-flight parameter changes; `motion`'s `spring()` `.next(t)` curve sampling + settle/overshoot metrics; `linear()` stop generator; `toMotionReact`, `toCssLinear`, `toCssBezier` + fidelity diagnostics; offline feel-chips dictionary.
- **Expected Files/Modules:**
  - `src/engine/v1/physics.ts`, `src/engine/v1/bezier.ts`, `src/engine/v1/feelChips.ts`
  - `src/engine/v1/codegen/toMotionReact.ts`, `toCssLinear.ts`, `toCssBezier.ts`
- **Dependencies:** M1.
- **Acceptance Criteria:** Curve sampler terminates cleanly (`<= 5000ms` cap); `cubic-bezier` exporter flags oscillating springs; unit tests verify settle/overshoot math.
- **QA Scenarios:** Low damping (`damping = 1`), heavy mass (`mass = 8`), zero-duration edge cases.
- **Risks:** `linear()` CSS string too verbose → **Mitigation:** sample-point simplification preserving extrema.

## Milestone 3 — Editorial Workspace Shell, Home & Preset Gallery (`V1 Workspace`)
- **Objective:** Build the Light Editorial frame, persistent TopBar with `[ V1 | V2 | V3 ]` selector, live interactive Hero Workbench (`/`), and Curated Preset Gallery (`/presets`).
- **Features:** TopBar navigation, `VersionSelectorPill`, Home `/` interactive demo stage, ≥ 10 curated motion presets with live miniature previews, original geometric/coil SVG illustrations.
- **Expected Files/Modules:**
  - `src/components/shell/TopBar.tsx`, `VersionSelectorPill.tsx`
  - `src/components/editorial/HomeHeroWorkbench.tsx`, `PresetGalleryGrid.tsx`
  - `src/data/presets.ts`, `src/components/illustrations/*`
  - `src/app/page.tsx`, `src/app/presets/page.tsx`
- **Dependencies:** M1, M2.
- **Acceptance Criteria:** First-time visitor can drag/click hero object within `< 3s`; loading any preset populates `/studio` Config A.
- **QA Scenarios:** Desktop (`1440×900`) and Mobile (`390×844`) responsive checks; zero horizontal overflow.
- **Risks:** Editorial elements distracting from controls → **Mitigation:** keep hero clean and purposeful.

## Milestone 4 — V1 Dark Testing Console (`Physics Lab`, `Easing Studio`, `Playground`, `Export`, `Persistence`)
- **Objective:** Build the complete frozen `V1Workspace` implementation (`release/v1.0.0`).
- **Features:** Framed dark stage with direct drag-and-throw + mid-flight slider updates; SVG displacement/velocity + spring coil visualizers; interactive 2D Bézier handle canvas; Core Playground (`Hover`/`Click`/`Drag` across Button, Card, Toggle, Drawer); Reduced-Motion A11y toggle; Code Export bottom dock; Saved Experiments IndexedDB drawer; Settings modal; `/versions` hub.
- **Expected Files/Modules:**
  - `src/releases/v1/V1Workspace.tsx`, `src/releases/v1/manifest.ts`
  - `src/components/console/StageCanvas.tsx`, `InspectorRail.tsx`, `CurvePlotSvg.tsx`, `BezierCanvasSvg.tsx`, `CodeExportDock.tsx`, `SavedExperimentsDrawer.tsx`, `SettingsModal.tsx`
  - `src/app/studio/page.tsx`, `src/app/versions/page.tsx`
- **Dependencies:** M2, M3.
- **Acceptance Criteria:** All V1 Playwright E2E scenarios pass; `eslint`, `tsc`, `next build` clean. Create Git tag `release/v1.0.0`.
- **QA Scenarios:** Drag & release velocity handoff, mid-flight stiffness tweak, reload persistence via Playwright, `prefers-reduced-motion` emulation.
- **Risks:** High-frequency drag/physics re-rendering lagging React → **Mitigation:** `MotionValue` / refs for 60–120Hz transforms, throttled text telemetry.

## Milestone 5 — V2 Comparison Stage & Timeline Editor (`V2 Engine + UI`)
- **Objective:** Build synchronized A/B Comparison Stage, Timeline Sequence Editor, Magnetic/Elastic Playground triggers, and WAAPI code export inside frozen `V2Workspace`.
- **Features:** Dual-lane Config A vs B split stage (`rAF` synchronized replay + mirrored drag/release); overlay SVG curves + diff table; multi-track Timeline (`Play`, `Pause`, `Reverse`, `Loop`, scrub, `0.25x–2x`); `Magnetic` & `Elastic` triggers; `toWaapi` exporter.
- **Expected Files/Modules:**
  - `src/releases/v2/V2Workspace.tsx`, `src/releases/v2/manifest.ts`, `src/releases/v2/timelineEngine.ts`, `src/releases/v2/codegenWaapi.ts`
  - `src/components/console/CompareStage.tsx`, `TimelineDock.tsx`, `DiffTelemetryTable.tsx`
- **Dependencies:** M4 (`V1` frozen before `V2` begins).
- **Acceptance Criteria:** V2 Playwright tests pass; switching `V2 → V1 → V2` preserves `comparisonConfigB` and `timelineTracks` with zero data loss. Create Git tag `release/v2.0.0`.
- **QA Scenarios:** Frame-sync A/B replay, timeline scrub to arbitrary `ms`, reverse playback, V2→V1 route redirect & data preservation.
- **Risks:** A/B lane desync under browser tab throttling → **Mitigation:** single shared `rAF` delta clock driving both lanes.

## Milestone 6 — V3 AI Feel Lab & Experimental Choreography (`V3-lab`)
- **Objective:** Add optional BYOK AI Feel-to-Parameters Assistant and experimental choreography presets inside `V3Workspace`.
- **Features:** Natural-language feel prompt UI with deterministic local fallback when unconfigured; optional client-side BYOK LLM request + strict JSON parameter schema parser + reasoning card + `"Apply to Config B (Compare)"`; `V3-lab` shared-layout choreography presets.
- **Expected Files/Modules:**
  - `src/releases/v3/V3Workspace.tsx`, `src/releases/v3/manifest.ts`, `src/releases/v3/aiFeelClient.ts`
  - `src/components/console/AiFeelPanel.tsx`
- **Dependencies:** M5.
- **Acceptance Criteria:** Works 100% cleanly without API key; invalid API key degrades gracefully; V1 & V2 remain unaffected. Create Git tag `release/v3.0.0-lab`.
- **QA Scenarios:** Unconfigured BYOK prompt → fallback chips; mocked invalid key error recovery; V3 → V1 → V3 round-trip.
- **Risks:** Hallucinated unsafe physics parameters from LLM → **Mitigation:** strict Zod/TS clamping (`stiffness ∈ [10, 1500]`, `damping >= 1`, `mass >= 0.1`).

## Milestone 7 — Hardening, Accessibility & E2E Verification Suite
- **Objective:** Full cross-viewport responsive polish, keyboard navigation audit, error boundaries, and automated Playwright regression suite covering all three releases.
- **Expected Files/Modules:** `tests/e2e/*.spec.ts`, `playwright.config.ts`.
- **Acceptance Criteria:** 100% Playwright suite pass rate across Chromium desktop & mobile viewports, zero console errors, WCAG AA contrast & keyboard parity verified.

## Milestone 8 — Release Validation & Launch Readiness
- **Objective:** Verify production build (`next build`), release validation diagnostics in `/versions`, and clean Git tag history (`release/v1.0.0`, `release/v2.0.0`, `release/v3.0.0-lab`).
