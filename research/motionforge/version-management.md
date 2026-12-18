# MotionForge — Application Version Management Architecture (V1 / V2 / V3)

## 1. Non-Negotiable Conceptual Boundaries

1. **A Motion Preset ≠ An Application Version:** Saving *"Bouncy Button"* creates user data; switching `V1 ↔ V2 ↔ V3` changes the **actual capabilities, UI surfaces, and behavior of the MotionForge application itself**.
2. **A Git Branch ≠ An In-App Version Selector:** Git branches exist for developer source control. Clicking `V1` inside MotionForge **must never** run `git checkout` or alter the developer's active Git working tree.
3. **Immutable Recoverability:** `V1` must continue to work deterministically after `V2` and `V3` are shipped.
4. **Non-Destructive Switching:** Switching from `V3` down to `V1` must **never** delete or corrupt experiments created in `V2` or `V3`.

---

## 2. Recommended In-App Release Architecture

### Option Evaluation
- **Option A — Separate Subdomains / Deployments per Version (`v1.motionforge.app`, `v2...`):** High operational overhead, breaks shared IndexedDB origin storage across versions! *Rejected.*
- **Option B — Multi-Worktree Dev Ports (`:3000`, `:3001`, `:3002`):** Great for developer environment testing during build, poor for end-users on a single deployed URL because `localStorage` and `IndexedDB` are scoped per port/origin! *Rejected as the primary user-facing version selector (useful only for internal dev comparison).*
- **Option C — Immutable In-App Release Registry + Versioned Modules on a Single Origin (RECOMMENDED):**
  All releases (`V1`, `V2`, `V3`) are shipped cleanly inside a single origin (`releases/v1`, `releases/v2`, `releases/v3` capability manifests + frozen snapshot components where behavior differs) backed by **one shared origin IndexedDB store with versioned schema adapters**.

---

## 3. Release Manifest & Snapshot Structure

Each release has an immutable definition in `src/releases/`:

```typescript
export type AppReleaseId = "v1" | "v2" | "v3";

export interface ReleaseManifest {
  id: AppReleaseId;
  semver: string;               // "1.0.0" | "2.0.0" | "3.0.0-lab"
  codename: string;             // "Physics Core" | "Timeline & Compare" | "AI Feel Lab"
  stability: "stable" | "experimental";
  gitTag: string;               // "release/v1.0.0" | "release/v2.0.0" | "release/v3.0.0-lab"
  releasedAt: string;
  capabilities: {
    physicsLab: boolean;
    easingStudio: boolean;
    playgroundModes: ("hover" | "click" | "drag" | "magnetic" | "elastic")[];
    timelineEditor: boolean;
    abComparison: boolean;
    exportTargets: ("motion-react" | "css-linear" | "css-bezier" | "waapi")[];
    feelAssistant: "local-chips" | "ai-optional";
  };
  highlights: string[];
}
```

### Freezing & Snapshot Integrity
- **Shared Core Math:** Deterministic physics solver (`spring()`) lives in a stable versioned module (`src/engine/v1/`, etc.). If `V2` or `V3` changes curve sampling or adds solver behaviors, `V1` continues calling its frozen `v1` solver rules so saved `V1` benchmarks behave identically forever.
- **Git Tags for Source-Level Auditability:** Every completed phase creates an annotated Git tag (`git tag -a release/v1.0.0 -m "..."`) matching the in-app manifest's `gitTag`, allowing engineers to verify any release build independently while keeping the user-facing selector 100% runtime-safe in the browser.

---

## 4. Non-Destructive Persistence Across V1 / V2 / V3

### The Downward-Compatibility Problem
Suppose a user creates an experiment in **V2** containing a multi-step `timeline` and a `Config B` comparison setup, and then clicks **V1** in the version selector. If `V1` overwrites the IndexedDB record with only `V1` fields, the `timeline` and `Config B` data would be lost!

### The Solution: Envelope Preservation + Schema Adapters
1. **Canonical Storage Envelope (`schemaVersion: 3` at rest in IndexedDB):**
   Every saved experiment is stored in an extensible envelope:
   ```typescript
   interface StoredExperiment {
     id: string;
     name: string;
     createdInRelease: AppReleaseId;
     schemaVersion: number;
     updatedAt: string;
     coreConfig: SpringOrBezierConfig;        // Universal V1+ payload
     comparisonConfigB?: SpringOrBezierConfig; // V2+ optional payload
     timelineTracks?: TimelineTrack[];         // V2+ optional payload
     aiNotes?: string;                         // V3+ optional payload
   }
   ```
2. **Read Adapter (Projecting Downward):** When `V1` loads a `V2` or `V3` experiment, it reads `coreConfig` cleanly and displays a subtle pill (`"V2 timeline steps preserved in background"`).
3. **Write Patching (Merge, Never Clobber):** When `V1` saves edits to `coreConfig`, the persistence layer performs a **partial field merge** on the existing IndexedDB record — updating `coreConfig` and `updatedAt` while leaving `comparisonConfigB`, `timelineTracks`, and `aiNotes` untouched!
4. **Release Validation Gate:** `/versions` includes a built-in diagnostic check that validates all stored experiments against each release adapter and lets users export a full `.json` backup before restoring or resetting.

---

## 5. Visible Version Selector UX Specification

- **Placement:** Persistent pill in the global top bar (`[ V1 | V2 | V3 ]`), plus dedicated `/versions` hub for detailed changelog & feature matrix comparison.
- **Visual Cues:**
  - `V1` (`1.0.0`): Stable badge (Ink/Cream).
  - `V2` (`2.0.0`): Current Recommended badge (Vermilion `#FF4D00`).
  - `V3` (`3.0.0-lab`): Experimental amber badge (`#FBBF24` + `"LAB"` tag) clearly communicating that experimental features will not overwrite V1/V2 stability.
- **Switching Behavior:** Instant client-side release transition (`< 50ms`) with a crisp status toast (`"Switched to V1.0.0 (Physics Core) — your V2/V3 saved data remains intact"`).
