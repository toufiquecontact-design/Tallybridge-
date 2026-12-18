# MotionForge — User Flows & Journeys

## 1. First-Time User Journey (Maya — Product Designer)

**Goal:** Dial in a crisp, slightly bouncy card-press micro-interaction and hand off working code to an engineer within 3 minutes — with zero account creation.

```text
[1. Land on Home / Workspace]
   │  Sees editorial headline + live mini interactive card right above the fold
   ▼
[2. Grab & Fling the Interactive Stage Object]
   │  Feels immediate spring inertia & sees live spring coil + curve respond
   ▼
[3. Open Physics Lab Inspector (or Preset Gallery)]
   │  Loads "Tactile Card Snap" preset -> tweaks Stiffness (340 → 420) & Damping (26 → 22)
   │  while clicking/dragging mid-flight
   ▼
[4. Switch to Motion Comparison (Config A vs Config B)]
   │  Assigns crisp config to Slot A, softer config to Slot B
   │  Clicks "Replay Both" -> observes side-by-side settle time (310ms vs 520ms) & overshoot
   ▼
[5. Toggle Reduced Motion Check]
   │  Verifies safe opacity/subtle scale fallback under prefers-reduced-motion: reduce
   ▼
[6. Open Code Export Dock & Save Experiment]
   │  Copies Motion for React snippet (with reducedMotion wrapper)
   │  Saves named experiment ("Pricing Card Snap") to local IndexedDB
```

---

## 2. Returning User Journey (Arjun — Design Engineer)

**Goal:** Revisit a previously saved drawer experiment, test a `CSS linear()` export vs `Motion for React`, compare V1 vs V2 release behavior, and run a sanity check.

```text
[1. Open Studio (/studio)]
   │  Last active workspace rehydrates asynchronously from IndexedDB without blocking canvas
   ▼
[2. Open Saved Experiments Drawer]
   │  Filters by tag ("drawer") -> loads "Sheet Slide v2" into Config A
   ▼
[3. Switch Release Version (V2 → V1 → V2) via Top Version Pill]
   │  Verifies V1 Physics Core renders the saved spring faithfully without breaking schema;
   │  switches back to V2 to scrub the multi-step Timeline Editor
   ▼
[4. Scrub Timeline & Inspect Playback]
   │  Reverses sequence at 0.5x speed to inspect backdrop fade vs sheet settle overlap
   ▼
[5. Switch Export Target: Motion React → CSS linear()]
   │  Reviews linear() stop count & fidelity note ("Velocity inheritance requires JS runtime")
   │  Exports clean CSS token + keyframes
```

---

## 3. Optional AI Feel-to-Parameters Flow (Nadia — V3)

**Goal:** Translate a qualitative feel description into an editable starting point without surrendering control.

```text
[1. Open Feel Assistant Tab in Inspector]
   │  Without API key: clicks local Feel Chips ("Heavy + Controlled") -> immediate params
   │  With optional BYOK API key: types "Make this feel heavy, controlled, and slightly elastic"
   ▼
[2. Review Transparent Reasoning Card]
   │  Shows proposed values (mass: 1.8, stiffness: 280, damping: 24, velocity: 0)
   │  + plain-English explanation of why higher mass + moderate damping creates weight
   ▼
[3. Click "Apply to Config B (Compare)"]
   │  Tests AI suggestion side-by-side against manual Config A on the live stage
   ▼
[4. Fine-Tune & Save]
   │  Nudges damping from 24 → 27 directly on the dark console and exports code
```

---

## 4. Version Switch & Rollback Flow

```text
User clicks [V1] in Top Version Pill while running V2/V3
   │
   ├─► Checks current experiment unsaved dirty state (auto-persisted to IndexedDB draft)
   ├─► Loads immutable V1 release manifest & V1 UI/engine capability boundary
   ├─► Applies Schema Adapter (maps V2/V3 experiment fields down to V1-safe properties
   │   without deleting V2/V3 metadata in storage)
   └─► Displays non-intrusive banner: "Viewing V1.0.0 Snapshot — V2 Timeline & Compare hidden; data preserved"
```
