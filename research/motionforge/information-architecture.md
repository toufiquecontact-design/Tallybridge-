# MotionForge — Information Architecture (IA)

## 1. Dual-Environment Structural Model

MotionForge organizes all modules around two tightly coupled surfaces:
- **Creative Workspace (Top/Editorial Layer):** Orientation, Preset Gallery, Version Release Hub, and Settings.
- **Testing Console (Interactive Studio Layer):** Stage Canvas + Right Parameter Inspector + Bottom Dock (Timeline / Comparison / Code Export / Saved Experiments).

```text
MotionForge App Shell
├── Global Top Bar (Light Editorial / Precision Header)
│   ├── Brand Mark + Home / Workspace
│   ├── Primary Mode Switcher:
│   │   ├── Physics Lab
│   │   ├── Easing Studio
│   │   ├── Interaction Playground
│   │   ├── Timeline Editor (V2+)
│   │   └── Motion Comparison (V2+)
│   ├── Preset Gallery Drawer Trigger
│   ├── Version Selector Pill [ V1 | V2 | V3 ]  ──► Version History & Changelog Drawer
│   ├── Saved Experiments Drawer Trigger
│   └── Settings / Reduced Motion Quick Toggle
│
├── Main Split Studio (Framed Dark Console inside Warm Editorial Shell)
│   ├── Left/Center: Interactive Stage Canvas
│   │   ├── Target Object Selector (Puck, Pill Button, Card, Toggle, Drawer, Custom)
│   │   ├── Direct Manipulation Surface (Drag, Fling, Hover, Click, Magnetic)
│   │   ├── Overlay Telemetry (Live X/Y, Velocity, FPS, Rest Status, A11y Badge)
│   │   └── Split Mode (Config A vs Config B side-by-side when Comparing)
│   │
│   ├── Right Rail: Precision Inspector
│   │   ├── Tab 1: Parameters (Mass, Stiffness, Damping, Velocity, Bounce, Rest OR Bézier Handles)
│   │   ├── Tab 2: Curve Visualizer (Displacement / Velocity SVG Graph + Overshoot Markers)
│   │   ├── Tab 3: Accessibility & Constraints (prefers-reduced-motion preview + bounds)
│   │   └── Tab 4: Feel Assistant (Local Feel Chips in V1/V2; Optional AI Prompt in V3)
│   │
│   └── Bottom Dock (Collapsible Tabs)
│       ├── Code Export (Motion for React | CSS linear()/cubic-bezier | Web Animations API)
│       ├── Timeline Scrubber (Play, Pause, Reverse, Speed 0.25x–2x, Keyframe Sequence — V2+)
│       └── Diff & Telemetry (Parameter A vs B diff, settle duration, peak overshoot)
│
└── Secondary Overlays / Views
    ├── Home / Workspace Overview (Editorial Hero + Live Mini Playground + Quick Entry)
    ├── Motion Preset Gallery (Filterable Curated Presets -> Load to Config A or B)
    ├── Saved Experiments (IndexedDB Library, Tag/Search, Duplicate, JSON Import/Export)
    ├── Version History & Release Comparison (V1 / V2 / V3 Changelog, Restore, Validation)
    └── Settings (Defaults, Reduced Motion Default, Optional AI API Key, Storage Reset)
```

---

## 2. Navigation & Cross-Module Continuity

- **Zero Context Loss Across Modes:** Switching between **Physics Lab**, **Easing Studio**, and **Interaction Playground** preserves the active UI object (`Card`, `Button`, `Toggle`, `Puck`) and stores Config A/Config B in unified Zustand state so you can test a spring you tuned in Physics Lab directly inside a hover/click card in Interaction Playground.
- **Version-Aware Module Gating:** Selecting **V1**, **V2**, or **V3** from the visible top-bar Version Selector switches the active feature boundary cleanly:
  - **V1 (`1.0.0 — Physics & Easing Core`):** Workspace Home, Preset Gallery, Physics Lab, Easing Studio, Core Interaction Playground (Hover/Click/Drag), Code Export (Motion React + CSS), Saved Experiments, Settings.
  - **V2 (`2.0.0 — Comparison & Timeline`):** Adds A/B Motion Comparison Stage, Timeline Editor (Play/Pause/Reverse/Scrub/Speed/Multi-step Sequencing), Magnetic & Elastic Playground modes, and Web Animations API (WAAPI) export.
  - **V3 (`3.0.0-lab — AI Motion Assistant & Experimental`):** Adds Optional AI Feel-to-Parameters Assistant, Advanced Multi-Keyframed Choreography presets, and Experimental Studio capabilities (marked clearly with an experimental badge).

---

## 3. URL & Route Structure (Next.js App Router)

- `/` — Editorial Home + Immediate Interactive Hero Workbench (launches straight into live studio without marketing bloat)
- `/studio` — Full-height Testing Console (query/hash state or Zustand workspace: `?mode=physics|easing|playground|timeline|compare`)
- `/presets` — Curated Motion Preset Gallery (previewable cards with 1-click "Open in Studio")
- `/versions` — Release Notes, V1 / V2 / V3 Feature Comparison Matrix, Snapshot Validation, & Rollback Hub
- *(Drawers inside `/studio` for Saved Experiments, Code Export, and Settings so users never lose their active canvas state while saving or copying code.)*
