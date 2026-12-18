# MotionForge — Visual Direction & Dual-Environment Design System

## 1. Creative Direction Thesis

MotionForge rejects the two dominant clichés in developer/design tooling: generic dark-mode purple-gradient AI dashboards and sterile gray utility spreadsheets.

Inspired by the editorial clarity and playful confidence extracted from Two26 Studio — yet engineered completely independently for creative software — MotionForge pairs **two deliberate environments** that operate as one cohesive instrument:

1. **Environment A — Creative Workspace (Light Editorial Surface):** Where designers browse presets, understand motion concepts, manage versions, and experience tactile micro-interactions at scale with generous whitespace and expressive typography.
2. **Environment B — Technical Testing Console (Dark Precision Surface):** Where motion engineers and designers grab physical objects, tune `mass` / `stiffness` / `damping` / `velocity`, sculpt Bézier and `linear()` curves, scrub timelines, compare behaviors A vs. B, inspect 60/120fps frame timing, and export production code.

---

## 2. Explicit Anti-Patterns (Banned from MotionForge)

- **No purple/indigo AI gradients** or glowing neon SaaS blobs.
- **No generic admin sidebar + 4-KPI-card template**.
- **No excessive glassmorphism** (`backdrop-blur` slabs over noisy backgrounds that hurt numerical contrast).
- **No floating decorative stickers** that obscure interactive controls, handles, or numbers.
- **No gratuitous rounded cards everywhere** — reserve `rounded-2xl` / pill shapes for tactile physical controls and interactive containers; use crisp hairline dividers inside the dense Testing Console.
- **No un-pausable ambient motion** that interferes with reading code or dragging curve handles.

---

## 3. Color Architecture

### 3.1 Environment A — Creative Workspace (Light Editorial)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--mf-paper` | `#FAF7F2` | Primary warm alabaster workspace background |
| `--mf-blush` | `#F6E3DF` | Hero / Preset Gallery warm editorial header band |
| `--mf-sand` | `#EFE8DE` | Subtle surface pills, inactive tabs, preset cards |
| `--mf-ink` | `#111111` | Primary editorial headlines and sharp borders |
| `--mf-muted` | `#57534E` | Secondary descriptions and metadata labels |
| `--mf-vermilion` | `#FF4D00` | Primary kinetic accent (CTAs, active tabs, highlights) |
| `--mf-cobalt` | `#1D4ED8` | Secondary engineering accent (blueprint mode, diff tags, React/TS badges) |
| `--mf-border` | `#E2D9CE` | Hairline structural separators (`1px`) |

### 3.2 Environment B — Technical Testing Console (Dark Precision)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--mf-console-bg` | `#0E1014` | Primary dark testing console background |
| `--mf-console-panel` | `#15181F` | Inspector rail, timeline dock, and code panel |
| `--mf-console-well` | `#1C2029` | Input wells, scrub track, and stage canvas grid |
| `--mf-console-border` | `#2A303C` | Crisp `1px` instrument dividers |
| `--mf-console-text` | `#F3F4F6` | High-contrast labels and code |
| `--mf-console-muted` | `#9CA3AF` | Axis ticks, ms markers, and secondary labels |
| `--mf-signal-orange` | `#FF6B2C` | Config A spring/Bézier curve, active playhead, primary handle |
| `--mf-signal-cyan` | `#22D3EE` | Config B comparison curve & velocity overlay |
| `--mf-signal-green` | `#34D399` | Pass indicators (60/120fps budget, WCAG reduced-motion safe) |
| `--mf-signal-amber` | `#FBBF24` | Experimental / V3 unstable release warning & rest threshold hint |

### 3.3 How Both Environments Unify as One Product
- **Shared Kinetic Accent:** Vermilion `#FF4D00` (Light) shifts smoothly to calibrated `#FF6B2C` (Dark) so active states feel identical across surfaces.
- **Shared Typography & Pill Geometry:** Both surfaces use the same pill-shaped release selector (`V1` / `V2` / `V3`), condensed section titles, and `JetBrains Mono` `tabular-nums` parameter pills.
- **Explicit Transition Boundary:** Light editorial header/gallery bands frame the dark framed Testing Console (`border: 2px solid #111111`, `rounded-[24px]`), echoing how physical studio hardware (e.g., Teenage Engineering / Ableton / Braun) pairs warm light manuals/housings with high-contrast dark instrument screens.

---

## 4. Typography System

- **Display Condensed (`Anton` or `Barlow Condensed` 800):** Reserved strictly for editorial landmarks in the Creative Workspace (`TANGIBLE MOTION`, `PHYSICS LAB`, `COMPARE`, `EXPORT`), uppercase, tight leading (`0.88–0.94`), never used for small dense UI controls.
- **Interface & Editorial Sans (`Plus Jakarta Sans` / `Inter`):** Used for navigation, preset descriptions, micro-interaction labels, and readable guidance (`400`, `500`, `600`, `700`).
- **Telemetry & Code (`JetBrains Mono`):** Enforced `font-variant-numeric: tabular-nums` across all live physics counters (`stiffness: 320`, `damping: 24`, `t = 412ms`, `60.0 fps`), curve coordinates, timeline frames, and generated code blocks so numbers never jitter horizontally during live scrubbing.

---

## 5. Layout, Rhythm & Component Vocabulary

- **Asymmetric Workspace + Console Split:**
  - **Workspace View:** Editorial header (`Brand`, `Lab`, `Easing`, `Playground`, `Compare`, `Timeline`, `V1/V2/V3 Release Pill`, `Export`).
  - **Studio Split:** Left/Center `65%` interactive dark Physics/Interaction Stage (with subtle `24px` blueprint grid and physical drag boundaries); Right `35%` Precision Inspector (`Physics` / `Easing` / `A11y` tabs + real-time curve plot); Bottom dockable **Timeline + Comparison Strip + Code Export Drawer**.
- **Original Visual Assets (To Be Created in Phase 02):**
  - Custom geometric MotionForge emblem (spring-coil + Bézier node monogram).
  - Live SVG physics spring coil visualizer (compresses and stretches dynamically with real `stiffness` and `mass`!).
  - Live SVG velocity vector arrow & settle envelope plot.
  - Custom blueprint/editorial section dividers (no copied Two26 ribbons, cats, or walking sign-holders).
