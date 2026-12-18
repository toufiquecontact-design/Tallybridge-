# MotionForge — Information & Component Architecture

## 1. Information Architecture Diagram

```mermaid
flowchart TD
    Root["MotionForge Shell (AppShell + TopBar)"] --> Home["Home / Workspace (/)"]
    Root --> Studio["Testing Console (/studio)"]
    Root --> Presets["Preset Gallery (/presets)"]
    Root --> Versions["Version History & Diffs (/versions)"]

    Root --> VersionPill["Version Selector Pill (V1 | V2 | V3)"]
    Root --> SavedDrawer["Saved Experiments Drawer (IndexedDB)"]
    Root --> SettingsModal["Settings & A11y Modal"]

    Studio --> Stage["Interactive Stage Canvas (Dark Console)"]
    Studio --> Inspector["Precision Inspector Rail"]
    Studio --> BottomDock["Collapsible Bottom Dock"]

    Stage --> PhysicsMode["Physics Lab (V1+)"]
    Stage --> EasingMode["Easing Studio (V1+)"]
    Stage --> PlaygroundMode["Interaction Playground (V1 Core, V2 Mag/Elastic)"]
    Stage --> CompareMode["A/B Split Compare Stage (V2+)"]

    Inspector --> ParamsTab["Physics / Bezier Controls"]
    Inspector --> CurveTab["SVG Curve & Velocity Plot"]
    Inspector --> A11yTab["Reduced Motion A11y Audit"]
    Inspector --> FeelTab["Feel Chips (V1+) / AI Assistant (V3)"]

    BottomDock --> ExportTab["Code Export (React/CSS V1+, WAAPI V2+)"]
    BottomDock --> TimelineTab["Timeline Scrubber (V2+)"]
    BottomDock --> DiffTab["A/B Telemetry Diff (V2+)"]

    VersionPill -->|"Mounts frozen release"| ReleaseReg["Release Registry (v1 / v2 / v3)"]
```

---

## 2. Module Relationships & Ownership

1. **TopBar (`src/components/shell/TopBar.tsx`):** Always visible across Light Editorial and Dark Console routes. Hosts route links, active mode switcher, `Saved Experiments` drawer button, `Settings` button, and the persistent `[ V1 | V2 | V3 ]` Version Selector Pill.
2. **Release Boundary Adapter (`src/releases/ReleaseHost.tsx`):** Reads `activeReleaseId` from the Version Store and dynamically mounts that release's immutable implementation entry (`V1StudioShell`, `V2StudioShell`, `V3StudioShell`) + capability manifest.
3. **Interactive Stage (`src/components/console/StageCanvas.tsx`):** Hosts the direct-manipulation surface (`PointerEvents` + `MotionValue` physics loop), active UI primitive (`Puck`, `PillButton`, `InteractiveCard`, `ToggleSwitch`, `SlideDrawer`), live spring coil SVG, and optional Config A vs Config B split lane (`V2+`).
4. **Precision Inspector (`src/components/console/InspectorRail.tsx`):** Syncs bidirectionally with the Stage via Zustand selectors without triggering stage frame drops. Holds Parameters, Curve Visualizer SVG, Reduced-Motion A11y panel, and Feel Assistant.
5. **Bottom Dock (`src/components/console/BottomDock.tsx`):** Houses live deterministic Code Export, V2 Timeline Scrubber, and V2 Parameter Diff Table.
6. **Editorial Surfaces (`src/components/editorial/*`):** Light-surface Home workbench hero, Preset Gallery grid with live mini-previews, and Version History release cards + feature comparison matrix.

---

## 3. Component Hierarchy & Pure Logic Separation

- **`src/engine/` (Framework-Agnostic TypeScript):**
  - `physics.ts` — Continuous spring solver (`stepSpring`), `motion` `spring()` curve sampler, settle/overshoot analyzer.
  - `bezier.ts` — Cubic Bézier evaluator (`solveBezierY`, tangent math, `linear()` stop serializer).
  - `codegen/` — Pure string builders (`toMotionReact.ts`, `toCssLinear.ts`, `toCssBezier.ts`, `toWaapi.ts`) + fidelity diagnostic analyzer.
  - `feel/` — Offline deterministic adjective-to-physics mapper + optional V3 AI schema validator.
- **`src/releases/` (Versioned Application Snapshots):**
  - `registry.ts`, `v1/`, `v2/`, `v3/` (detailed in [version-registry-architecture.md](./version-registry-architecture.md)).
- **`src/store/` (Zustand + Persistence):**
  - `useStudioStore.ts`, `useReleaseStore.ts`, `idbStorage.ts` (envelope-preserving `idb-keyval` adapter).
- **`src/components/` (UI Layer):**
  - `shell/`, `editorial/`, `console/`, `primitives/`, `illustrations/` (strictly original SVG art).
