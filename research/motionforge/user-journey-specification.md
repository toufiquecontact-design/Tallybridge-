# MotionForge — User Journey Specification

All eight core user journeys below map concrete user triggers, system responses, and state outcomes.

---

## 1. First-Time User Journey

```mermaid
flowchart LR
    A["Land on Home (/)"] --> B["Grab or Click Live Demo Card"]
    B --> C["Feel Spring Response Immediately"]
    C --> D["Click 'Open Studio' (/studio)"]
    D --> E["Browse Preset or Tune Sliders"]
    E --> F["Copy Motion React / CSS Code"]
```

- **Entry:** Lands directly on `/` with zero signup modal.
- **Payoff (`< 3s`):** Interacts directly with the tactile Hero Workbench stage, sees live spring coil + curve telemetry react, then enters `/studio`.

---

## 2. Returning User Journey

```mermaid
flowchart LR
    A["Open Studio (/studio)"] --> B["IndexedDB Rehydrates Active Draft"]
    B --> C["Open Saved Experiments Drawer"]
    C --> D["Filter by Tag & Load Experiment"]
    D --> E["Verify Reduced-Motion & Export"]
```

- **Continuity:** `useStudioStore` asynchronously hydrates the user's previous draft and saved experiment library via `idb-keyval`, preserving their active `ReleaseId` from `localStorage`.

---

## 3. Creating a Motion Experiment

```mermaid
flowchart TD
    A["Open Studio (/studio)"] --> B["Select Mode (Physics / Easing / Playground)"]
    B --> C["Pick Target UI Object (Button, Card, Toggle, Drawer)"]
    C --> D["Bind Trigger (Hover / Click / Drag)"]
    D --> E["Test Object Directly on Dark Stage"]
    E --> F["Inspect Settle Time & Overshoot Telemetry"]
```

- **Key Guarantee:** Switching target UI objects or modes retains current physics/easing values so users never lose their tuning work.

---

## 4. Adjusting Physics Parameters (Mid-Flight Tuning)

```mermaid
flowchart TD
    A["Drag & Fling Object on Stage"] --> B["Object Oscillates Toward Anchor"]
    B --> C{"Adjust Stiffness / Damping / Mass Mid-Flight"}
    C --> D["rAF Solver Continues From Current (x, v)"]
    D --> E["SVG Curve & Settle ms Re-Sample Instantly"]
    E --> F["Object Settles Without Snapping to Origin"]
```

- **Key Guarantee:** Adjusting `stiffness`, `damping`, or `mass` during active motion updates solver forces continuously rather than resetting `position` to `0`.

---

## 5. Saving a Preset / Experiment

```mermaid
flowchart TD
    A["Click 'Save Experiment' (Cmd/Ctrl+S)"] --> B["Enter Experiment Name & Tags"]
    B --> C["Validate Fields & Build Canonical Envelope"]
    C --> D{"IndexedDB Available?"}
    D -- Yes --> E["Partial-Merge Write to IndexedDB"]
    D -- No --> F["Fallback Write to localStorage + Export Warning"]
    E --> G["Render Card + SVG Curve Thumbnail in Library"]
```

- **Edge Case Handling:** Updating an existing V2/V3 experiment while running V1 preserves `v2`/`v3` blocks verbatim via partial merge.

---

## 6. Comparing Two Motion Behaviors (V2+)

```mermaid
flowchart TD
    A["Click 'Compare A vs B' (Shortcut: C)"] --> B["Stage Splits Into Lane A (Vermilion) & Lane B (Cyan)"]
    B --> C["Load or Tweak Config B"]
    C --> D["Click 'Replay Both' or Fling Lane A"]
    D --> E["Both Lanes Dispatch on Same rAF Frame"]
    E --> F["Inspect Overlaid SVG Curves & Diff Table"]
    F --> G["Promote Winner to Primary Config A"]
```

---

## 7. Exporting Code

```mermaid
flowchart TD
    A["Open Code Export Dock"] --> B["Select Target (Motion React | CSS linear() | CSS cubic-bezier | WAAPI)"]
    B --> C["Toggle 'Include prefers-reduced-motion'"]
    C --> D["Deterministic TS Generator Builds Snippet"]
    D --> E{"1:1 Runtime Fidelity?"}
    E -- Exact --> F["Green '1:1 Match' Badge"]
    E -- Clamped/Static --> G["Amber Fidelity Warning (e.g. No Velocity Inheritance)"]
    F & G --> H["Click 'Copy' or 'Download .tsx/.css'"]
```

---

## 8. Switching Between Product Versions (`V1 | V2 | V3`)

```mermaid
flowchart TD
    A["Click V1 / V2 / V3 in Top Version Selector"] --> B["Read Active Draft & Auto-Save to Envelope"]
    B --> C["Lookup Target Release in RELEASE_REGISTRY"]
    C --> D["Mount Frozen Release Workspace (V1Workspace / V2Workspace / V3Workspace)"]
    D --> E["Project Loaded Envelope Through Release Read Adapter"]
    E --> F["Show Toast ('Switched to Vx — Newer Fields Preserved')"]
```

- **Critical Rule:** Zero Git commands are ever executed; saved data in IndexedDB remains intact across every forward and backward switch.
