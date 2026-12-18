# MotionForge — Visual Design System Specification

## 1. Design Philosophy & Relationship to Two26 Studio

MotionForge translates Two26 Studio's warmth, confidence, and tactile metaphors into an original creative-software design system — **without copying Two26's logos, ribbons, cats, walking signs, or layouts**.

- **Creative Workspace (Light Editorial):** Warm alabaster `#FAF7F2` & blush `#F6E3DF` surfaces, bold condensed landmarks, crisp `#111111` ink outlines, vermilion `#FF4D00` kinetic accents, and generous whitespace.
- **Technical Testing Console (Dark Precision):** Deep graphite `#0E1014` instrument housing framed inside the light workspace, `tabular-nums` monospace telemetry, high-contrast `#FF6B2C` / `#22D3EE` SVG plots, and zero decorative clutter.

---

## 2. Typography Validation (`Inter` & `Urbanist` vs. Two26 Reference)

Phase 02 requested validating **`Inter`** and **`Urbanist`** as typography candidates against the approved visual direction:

| Candidate | Validation Result | Architectural Verdict |
| :--- | :--- | :--- |
| **`Inter`** | **VALIDATED (Strong Fit).** Exceptional optical clarity at `11px–16px`, built-in `tabular-nums` (`font-feature-settings: "tnum"`), crisp weight steps (`400`–`700`). Ideal for the Dark Testing Console, parameter labels, inspector tabs, and readable body descriptions. | **Adopt** as `--mf-font-sans` (UI, body, and dense Testing Console). |
| **`Urbanist`** | **PARTIALLY VALIDATED (Needs Pairing or Explicit Scope Choice).** Clean geometric proportions with modern friendliness (`700`/`800` tight-tracked `-0.03em`) work very well for editorial manifesto blocks and mid-scale section titles (similar to Two26's grotesk statement *"We believe creative work needs focus"*). **However**, `Urbanist` is significantly wider than Two26's ultra-condensed uppercase display headlines (`LOOKING SUSPICIOUSLY GOOD`), so `Urbanist` alone softens the high-impact condensed editorial silhouette. | **Adopt `Urbanist` (700/800) for Editorial Lead Statements**, and pair with **`Barlow Condensed` (800)** (or `Anton`) for oversized uppercase landmarks (`--mf-font-display`). *(Flagged in Final Review as an explicit confirmable decision if strict 2-sans `Inter + Urbanist` only is preferred.)* |
| **`JetBrains Mono`** | **VALIDATED (Essential).** Crisp distinction between `0`/`O` and `1`/`l` for live physics counters, Bézier coordinates, and exported TypeScript/CSS snippets. | **Adopt** as `--mf-font-mono`. |

---

## 3. Semantic Color Tokens

### 3.1 Light Editorial Workspace Tokens
```css
:root {
  --mf-bg-paper: #FAF7F2;          /* Primary warm workspace canvas */
  --mf-bg-blush: #F6E3DF;          /* Hero & Gallery editorial header band */
  --mf-bg-sand: #EFE8DE;           /* Secondary surface wells & inactive pills */
  --mf-bg-elevated: #FFFFFF;       /* Crisp foreground cards & modals */

  --mf-text-ink: #111111;          /* Primary headlines & high-contrast ink */
  --mf-text-muted: #57534E;        /* Secondary descriptions & subtitles */

  --mf-accent-primary: #FF4D00;    /* Vermilion CTA, active mode, brand spark */
  --mf-accent-hover: #E04400;      /* Hover darken step */
  --mf-accent-cobalt: #1D4ED8;     /* Blueprint / TypeScript / A11y info badge */

  --mf-border-subtle: #E2D9CE;     /* Hairline light divider */
  --mf-border-strong: #111111;     /* Tactile editorial card border (2px) */
}
```

### 3.2 Dark Testing Console Tokens
```css
.mf-console {
  --mf-console-bg: #0E1014;        /* Stage & console root surface */
  --mf-console-panel: #15181F;     /* Inspector rail & bottom dock */
  --mf-console-well: #1C2029;      /* Input wells, slider tracks, stage grid */
  --mf-console-border: #2A303C;    /* 1px precision instrument divider */

  --mf-console-text: #F3F4F6;      /* Primary console copy & code */
  --mf-console-muted: #9CA3AF;     /* Axis ticks, ms labels, inactive tabs */

  --mf-curve-a: #FF6B2C;           /* Config A spring/Bézier path & playhead */
  --mf-curve-b: #22D3EE;           /* Config B comparison curve & velocity */
  --mf-status-pass: #34D399;       /* Settled, 60/120fps pass, A11y verified */
  --mf-status-warn: #FBBF24;       /* V3 experimental / fidelity warning */
  --mf-status-err: #F87171;        /* Undamped / invalid input alert */
}
```

---

## 4. Typography Scale (`rem` + Fluid `clamp`)

| Role | Font Family | Size / Line-Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :-: |
| `--mf-type-landmark` | `Barlow Condensed` (or `Urbanist`) | `clamp(3.25rem, 8vw, 6.75rem)` / `0.90` | `-0.02em` | `800` |
| `--mf-type-statement` | `Urbanist` | `clamp(1.75rem, 3.4vw, 2.75rem)` / `1.12` | `-0.03em` | `700` |
| `--mf-type-h2` | `Urbanist` | `1.5rem–2rem` / `1.15` | `-0.025em` | `700` |
| `--mf-type-h3` | `Inter` | `1.125rem` / `1.30` | `-0.015em` | `600` |
| `--mf-type-body` | `Inter` | `0.9375rem` (`15px`) / `1.55` | `0em` | `400/500` |
| `--mf-type-ui` | `Inter` | `0.8125rem` (`13px`) / `1.35` | `0em` | `500/600` |
| `--mf-type-telemetry` | `JetBrains Mono` (`tnum`) | `0.75rem` (`12px`) / `1.40` | `+0.02em` | `500/700` |

---

## 5. Spacing, Grid, Radius & Elevation

- **Spacing Scale (`4px` base unit):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (`--mf-space-1` through `--mf-space-32`).
- **Editorial Grid:** `max-width: 1380px`, `12` columns, `24px` desktop gutter (`16px` mobile), generous section padding (`80px–112px` vertical rhythm in Light Workspace).
- **Console Split Layout:**
  - Desktop (`>= 1024px`): Left/Center Interactive Stage (`minmax(0, 1.75fr)`) + Right Precision Inspector (`380px–420px` fixed rail) + Collapsible Bottom Dock (`220px–280px`).
  - Tablet (`768px–1023px`): Top Stage (`55vh`) + Bottom Inspector Rail (`2-column` internal layout).
  - Mobile (`< 768px`): Playable Touch Stage (`48vh`) + Bottom Tabbed Parameter Drawer (`Parameters`, `Curve`, `Export`, `A11y`).
- **Border Radius Tokens:**
  - `--mf-radius-pill`: `9999px` (Nav links, V1/V2/V3 selector, CTA buttons, feel chips)
  - `--mf-radius-console`: `24px` (Framed dark studio shell inside light workspace)
  - `--mf-radius-card`: `16px` (Preset cards, stage UI targets)
  - `--mf-radius-control`: `8px` (Console inputs, code blocks, timeline tracks)
- **Elevation:** Flat tactile geometry — Light Workspace uses crisp `2px solid #111111` + subtle offset shadows (`4px 4px 0 #111111` reserved strictly for interactive tactile cards/CTAs, never passive containers); Dark Console relies purely on `1px` surface contrast (`#0E1014` → `#15181F` → `#1C2029`) and `#2A303C` hairlines.

---

## 6. Responsive Breakpoints

- `sm`: `640px` (compact single-column controls, touch slider height `44px` min)
- `md`: `768px` (tablet stacked stage + 2-col inspector)
- `lg`: `1024px` (full desktop split stage + right inspector rail)
- `xl`: `1280px` (expanded dual-lane A/B comparison stage & full timeline labels)

---

## 7. Motion Principles (Product Self-Consistency)

1. MotionForge's own UI transitions must use the exact spring & curve quality the product teaches (`stiffness: 380, damping: 28` for drawers/tabs; zero sluggish `500ms ease-in-out` defaults).
2. **UI Motion Never Competes With Stage Motion:** Keep chrome transitions subtle and brief (`< 220ms`) so the user's eye stays locked on the stage animation they are testing.
3. **Global Reduced Motion Compliance:** Respect OS `prefers-reduced-motion: reduce` automatically for app chrome while allowing explicit stage A11y testing inside the console.
