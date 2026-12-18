# MotionForge — Real Version Management & Release Registry Architecture

## 1. Architectural Mandate

MotionForge's `V1 | V2 | V3` selector is **not** a cosmetic label, **not** an animation preset switcher, and **not** a Git branch switcher. Clicking `V1`, `V2`, or `V3` loads that release's **actual frozen application implementation and capability configuration** inside one deployed origin while keeping all user experiments safe.

---

## 2. Release Registry & Immutable Snapshot Model

### 2.1 Directory Isolation Inside Source (`src/releases/`)

```text
src/releases/
├── types.ts                # ReleaseManifest, ReleaseImplementation, SchemaAdapter interfaces
├── registry.ts             # Immutable RELEASE_REGISTRY map & getReleaseBundle(id)
├── v1/                     # FROZEN V1.0.0 ("Physics & Easing Core")
│   ├── manifest.ts         # Exact V1 capabilities, changelog, gitTag: "release/v1.0.0"
│   ├── solver.ts           # Frozen V1 spring/bezier sampling math
│   ├── codegen.ts          # Frozen V1 exporters (Motion React, CSS linear(), CSS bezier)
│   └── V1Workspace.tsx     # Actual V1 console layout (Physics + Easing + Core Playground)
├── v2/                     # FROZEN V2.0.0 ("Comparison & Timeline")
│   ├── manifest.ts         # V2 capabilities, changelog, gitTag: "release/v2.0.0"
│   ├── solver.ts           # V2 timeline track sampler + A/B dual-lane sync engine
│   ├── codegen.ts          # V2 exporters (+ WAAPI)
│   └── V2Workspace.tsx     # Actual V2 console layout (+ Compare Split + Timeline Dock)
└── v3/                     # EXPERIMENTAL V3.0.0-lab ("AI Feel Lab")
    ├── manifest.ts         # V3 capabilities, stability: "experimental", gitTag: "release/v3.0.0-lab"
    ├── feelEngine.ts       # Optional BYOK AI feel translator + local fallback
    └── V3Workspace.tsx     # V3 workspace extending V2 with AI Lab & experimental demos
```

> **Why Module Snapshots + Shared UI Primitives Work:** Low-level design tokens and accessible form controls (`Slider`, `Button`, `CodeBlock`) are shared cleanly, while **release-defining behavior** (available console modules, solver rules, code-generation templates, and workspace composition) lives in immutable release modules. Modifying `V3` cannot regress `V1` or `V2`.

---

## 3. Version Manifest Schema

```typescript
export type ReleaseId = "v1" | "v2" | "v3";

export interface ReleaseManifest {
  id: ReleaseId;
  semver: string;                   // "1.0.0" | "2.0.0" | "3.0.0-lab"
  codename: string;
  stability: "stable" | "experimental";
  releasedAt: string;               // ISO date
  gitTag: string;                   // "release/v1.0.0" etc.
  summary: string;
  changelog: {
    added: string[];
    changed: string[];
    excludedOrExperimental: string[];
  };
  capabilities: {
    physicsLab: boolean;
    easingStudio: boolean;
    playgroundTriggers: readonly ("hover" | "click" | "drag" | "magnetic" | "elastic")[];
    timelineEditor: boolean;
    motionComparison: boolean;
    exportTargets: readonly ("motion-react" | "css-linear" | "css-bezier" | "waapi")[];
    feelAssistantMode: "deterministic-chips" | "ai-optional";
    experimentalChoreography: boolean;
  };
}
```

---

## 4. Data Compatibility & Non-Destructive Coexistence

### 4.1 Canonical Storage Envelope (`IndexedDB` via `idb-keyval`)
All releases read from and write to a single origin IndexedDB store (`motionforge:experiments:v1`) using a canonical, forward-compatible envelope:

```typescript
export interface ExperimentEnvelope {
  id: string;
  name: string;
  tags: string[];
  createdInRelease: ReleaseId;
  lastEditedInRelease: ReleaseId;
  schemaVersion: 3;
  updatedAt: string;

  // V1 Core Payload (always present)
  core: {
    activeTab: "physics" | "easing" | "playground";
    targetObject: "puck" | "button" | "card" | "toggle" | "drawer";
    spring: {
      mode: "physical" | "perceptual";
      mass: number;
      stiffness: number;
      damping: number;
      velocity: number;
      visualDuration: number;
      bounce: number;
      restSpeed: number;
      restDelta: number;
    };
    easing: {
      points: [number, number, number, number];
      durationMs: number;
    };
    triggers: ("hover" | "click" | "drag" | "magnetic" | "elastic")[];
  };

  // V2+ Optional Extensions (preserved untouched by V1!)
  v2?: {
    comparisonConfigB?: ExperimentEnvelope["core"];
    timelineTracks?: {
      id: string;
      label: string;
      target: string;
      property: string;
      startMs: number;
      durationMs: number;
    }[];
  };

  // V3+ Optional Extensions (preserved untouched by V1 & V2!)
  v3?: {
    lastPrompt?: string;
    aiReasoning?: string;
  };
}
```

### 4.2 Partial-Merge Write Rule
When `V1` edits and saves an experiment originally created in `V2` or `V3`, the storage service **reads the existing envelope first, merges only `core` + `updatedAt` + `lastEditedInRelease: "v1"`, and writes back `v2` and `v3` blocks verbatim**. Zero data loss across downward switches.

---

## 5. Version Comparison, Validation & Rollback Strategy

- **Version Comparison (`/versions`):** Renders an automated feature-comparison table directly from `RELEASE_REGISTRY` (`v1.capabilities` vs `v2.capabilities` vs `v3.capabilities`) alongside each release's changelog and Git tag reference.
- **Release Validation Check:** Running `Validate Releases` (and Playwright CI checks) verifies:
  1. Every `ReleaseManifest` points to an existing frozen entry component and solver.
  2. Sample `V1`, `V2`, and `V3` JSON fixtures pass downward read projection and partial-merge round-trips without losing `v2`/`v3` fields.
- **Rollback Strategy:**
  - **User-level rollback:** Click `V1` or `V2` in the header selector (`< 50ms`) or click `"Restore Pre-Switch Draft"` in `/versions`.
  - **Engineering rollback:** Deployments are tagged (`release/v1.0.0`, `release/v2.0.0`, `release/v3.0.0-lab`), allowing clean source rollback via `git checkout release/v1.0.0` without confusing user runtime switching with Git commands.
