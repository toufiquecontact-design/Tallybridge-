# MotionForge — User Personas

## Persona 1: Maya Lin — Product & Interaction Designer ("The Tactile Perfectionist")
- **Role:** Senior Product Designer at a Series B SaaS startup (5 years experience).
- **Tools:** Figma, Jitter (occasionally), Notion, Storybook.
- **Technical Comfort:** Reads CSS and basic React props; does not enjoy writing raw spring differential equations or debugging `useEffect` animation cleanup.
- **Pain Points:**
  - Figma Smart Animate feels fake — springs don't transfer drag velocity or behave like real browser physics.
  - Engineers ask *"What easing and duration?"* and default to `300ms ease-in-out` when she can't give exact numbers.
  - Existing CSS easing editors feel like math utilities rather than interactive UI toys.
- **What She Wants from MotionForge:**
  - Play with a real card or button, feel the weight and bounce, compare two feels side-by-side, save a named preset (*"Drawer Snap — Crisp"*), and hand the engineer a working React/CSS snippet that actually matches what she approved.

---

## Persona 2: Arjun Patel — Design Engineer ("The 60/120fps Craftsman")
- **Role:** Staff Front-End / Design Engineer building a Next.js + Tailwind design system.
- **Tools:** VS Code, Next.js, Motion for React, TypeScript, Playwright, Claude Code.
- **Technical Comfort:** Expert in React, CSS, WAAPI, and performance profiling.
- **Pain Points:**
  - Constantly tweaking `stiffness` / `damping` / `mass` in code, saving, waiting for HMR, and re-triggering gestures 30 times to dial in one toggle or modal.
  - Needs to verify whether a spring can be expressed as zero-JS CSS `linear()` or requires `motion/react` JS interruption.
  - Needs to prove to stakeholders that animations honor `prefers-reduced-motion` without losing clarity.
- **What He Wants from MotionForge:**
  - A dark, precise parameter inspector with `tabular-nums`, live displacement/velocity graphs, interruption testing, A/B comparison, reduced-motion emulation, and clean TypeScript code export he can paste directly into his component library.

---

## Persona 3: Nadia Kouri — Freelance Brand & Creative Developer ("The Expressive Storyteller")
- **Role:** Independent Creative Technologist building boutique agency sites and product launches (inspired by studios like Two26).
- **Tools:** Next.js, Motion, SVG, Canvas, Figma.
- **Technical Comfort:** Comfortable with custom SVG motion, timelines, and visual polish; prioritizes distinctive personality.
- **Pain Points:**
  - Generic UI libraries look identical. She wants custom elastic hover pulls, magnetic pills, and playful sequence choreography without dragging a 200KB runtime or signing up for closed SaaS subscriptions.
  - Wants to showcase and revisit clean versions of her motion experiments when iterating with clients.
- **What She Wants from MotionForge:**
  - Inspiring curated presets, magnetic/elastic interaction playgrounds, compact sequencing timelines (V2), and effortless version snapshots she can compare and reuse across client builds.
