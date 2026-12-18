# MotionForge — Application & Technical Architecture

## 1. System Architecture Diagram

```mermaid
flowchart TB
    subgraph ClientBrowser["Browser Runtime (Next.js App Router + React 19 + TypeScript)"]
        Shell["Editorial Shell & TopBar (Light Workspace #FAF7F2)"]
        VerSwitch["Version Selector (V1 | V2 | V3)"]
        ReleaseHost["ReleaseHost (Dynamic Frozen Release Loader)"]

        subgraph Console["Dark Testing Console (#0E1014)"]
            Stage["Interactive Stage (MotionValue + PointerEvents)"]
            Inspector["Precision Inspector (Sliders, SVG Curves, A11y)"]
            Dock["Bottom Dock (Code Export, V2 Timeline, V2 Diff)"]
        end

        subgraph Engine["Pure TS Motion Engine"]
            SpringSolver["Motion spring() Generator & Continuous rAF Solver"]
            BezierSolver["Cubic Bezier & CSS linear() Compiler"]
            CodeGen["Deterministic Code Exporters (React, CSS, WAAPI)"]
            FeelMap["Offline Feel Mapper (+ Optional V3 BYOK AI)"]
        end

        subgraph State["State & Storage"]
            Zustand["Zustand Store (Config A/B, Playback, Undo/Redo)"]
            LS["localStorage (Active Release, UI Prefs)"]
            IDB["IndexedDB via idb-keyval (Canonical Envelopes)"]
        end
    end

    ExtLLM["Optional External LLM API (V3 Only, User BYOK)"]

    Shell --> VerSwitch
    VerSwitch --> ReleaseHost
    ReleaseHost --> Console
    Stage <--> Engine
    Inspector <--> Zustand
    Dock <--> CodeGen
    Zustand <--> LS
    Zustand <--> IDB
    FeelMap -. "Optional BYOK HTTPS" .-> ExtLLM
```

---

## 2. Finalized Technology Stack & Rationale

| Layer | Choice | Why Selected |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** | Clean static editorial routes (`/`, `/presets`, `/versions`) + client interactive `/studio`, zero custom bundler setup. |
| **Language** | **TypeScript (Strict)** | Enforces physics bounds, release manifest types, and lossless `ExperimentEnvelope` migrations. |
| **Styling** | **Tailwind CSS v4 + CSS Variables** | Clean dual-theme token separation (`:root` Light Editorial vs `.mf-console` Dark Precision). |
| **Physics & Animation** | **Motion (`motion/react` + `spring()`)** | MIT-licensed, interruption-safe spring physics, native drag velocity, `useReducedMotion()`, `.next(t)` sampling, and CSS `linear()` export. **GSAP intentionally excluded** due to Webflow's non-compete license. |
| **Native Web APIs** | **SVG + Web Animations API (`WAAPI`)** | Resolution-independent interactive curve graphs & spring coils (SVG); zero-dependency compositor playback & V2 export (`WAAPI`). |
| **State Management** | **Zustand** | Minimal boilerplate, fine-grained selector subscriptions preventing 60fps re-render overhead, async `persist` support. |
| **Persistence** | **`idb-keyval` (IndexedDB) + `localStorage`** | Sync `localStorage` prevents theme/release flicker; async IndexedDB holds structured experiment libraries & JSON backups cleanly. |
| **Testing** | **Playwright + ESLint + `tsc`** | Verifies real pointer drag/throw interactions, IndexedDB persistence across reloads, reduced-motion media emulation, and V1/V2/V3 switching. |

---

## 3. Key Engineering Subsystems

### 3.1 Physics & Animation Rendering Loop
- **Direct Manipulation (`onPointerDown/Move/Up`):** Pointer delta updates `MotionValue` / ref transforms at native display refresh rate (`60–120Hz`) without triggering React component re-renders.
- **Mid-Flight Interruption Solver:** When a slider (`stiffness`, `damping`, `mass`) moves while an object is oscillating, the active `rAF` Verlet/semi-implicit integration step (`dt <= 16.67ms` clamped) updates force $F = -k(x - x_{\text{target}}) - c \cdot v$, $a = F / m$ continuously from current `{ x, v }`.
- **Curve Plotting & Telemetry:** Uses `motion`'s `spring({ keyframes: [0, 1], stiffness, damping, mass, velocity }).next(t)` sampled cleanly into an SVG `<path>` plus derived `settleMs` and `peakOvershootPct`.

### 3.2 Deterministic Code Export Architecture
- Pure TypeScript functions accept `ExperimentEnvelope["core"]` (and `v2` timeline tracks) plus `{ includeReducedMotion: boolean }` and return `{ code: string, language: "tsx" | "css" | "ts", fidelity: "exact" | "approximate", warning?: string }`:
  - **`Motion for React`:** Emits `<motion.div transition={{ type: "spring", stiffness, damping, mass }} ... />` + `useReducedMotion()` hook when enabled.
  - **`CSS linear()`:** Emits `transition: transform <dur>ms linear(...)` via `spring()` / curve sampler + `@media (prefers-reduced-motion: reduce)` block.
  - **`CSS cubic-bezier()`:** Emits exact `cubic-bezier(x1, y1, x2, y2)` in Easing Studio; flags warning if invoked on a bouncy spring.
  - **`WAAPI` (V2+):** Emits `element.animate(keyframes, { duration, easing, fill: "forwards" })` with `window.matchMedia("(prefers-reduced-motion: reduce)")` guard.

### 3.3 Persistence, Error Handling & Resilience
- **Hydration Guard:** Next.js SSR renders deterministic defaults; `useStudioStore` rehydrates asynchronously from IndexedDB on mount with `hasHydrated` flag to avoid hydration mismatch warnings.
- **Error Boundaries:** Each major console module (`Stage`, `Inspector`, `CodeExport`, `ReleaseHost`) is wrapped in a React Error Boundary offering `"Reset Stage"` and `"Export Backup JSON"` so an experimental `V3` fault cannot crash `V1`/`V2` data recovery.
- **Storage Fallback:** If `indexedDB` throws (e.g., restricted context), `idbStorage` degrades cleanly to `localStorage` / in-memory store with a visible warning banner.

### 3.4 Performance & Accessibility Budget
- **Animation Budget:** Animate only GPU-composited `transform` and `opacity` properties on stage elements; throttle numeric readout React state updates to `<= 20Hz` while keeping canvas/SVG movement at full `60–120Hz`.
- **Keyboard Parity:** Every stage object, Bézier handle, slider, preset card, and version switch operates via keyboard (`Tab`, `Arrow`, `Shift+Arrow`, `Space`, `Enter`, `Esc`).
- **WCAG 2.3.3 Compliance:** Built-in console `Reduced Motion` toggle + automatic OS `prefers-reduced-motion` detection.
