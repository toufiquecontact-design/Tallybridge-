# MotionForge — Jobs-To-Be-Done (JTBD)

## 1. Core Functional Jobs

| ID | Job Statement | Current Workaround | MotionForge Solution |
| :--- | :--- | :--- | :--- |
| **JTBD-01** | *When I'm tuning how a UI element feels in motion,* I want to **drag, flick, and interrupt it while adjusting mass, stiffness, and damping live**, so I can dial in natural physical weight in seconds instead of guessing numbers in code. | Edit constants in IDE → save → HMR → click UI → repeat 25 times. | **Physics Lab** with interactive drag/throw stage, live mid-flight parameter tuning, and visual spring coil + curve telemetry. |
| **JTBD-02** | *When two animation feels seem close,* I want to **replay the exact same trigger on Config A and Config B side-by-side**, so I can objectively pick the crisper option with my team. | Screen-record two browser tabs and scrub QuickTime side-by-side. | **Motion Comparison** split stage sharing synchronized playback, deterministic input replay, and parameter diff table. |
| **JTBD-03** | *When a transition uses duration + easing instead of springs,* I want to **sculpt a cubic Bézier or CSS `linear()` curve visually while testing real UI states**, so I avoid boring `ease-in-out` defaults. | `cubic-bezier.com` with two tiny racing dots that look nothing like real UI cards or modals. | **Easing Studio** with draggable Bézier handles, presets, `linear()` stop preview, and real UI targets (button, card, toast, drawer). |
| **JTBD-04** | *When handing off or implementing an interaction,* I want to **export clean `Motion for React`, `CSS`, or `WAAPI` code that matches the preview**, so engineering gets working implementation without translation drift. | Copy Figma screenshots + vague comments (*"make it bouncy, ~400ms"*). | **Code Export** panel with live syntax-highlighted generators, reduced-motion wrapper option, and fidelity notes per target. |
| **JTBD-05** | *When designing interactive controls,* I want to **test hover, click, drag, magnetic pull, and elastic snap on buttons, cards, and toggles**, so micro-interactions feel cohesive across every state. | Cobble together disparate CodePen demos. | **Interaction Playground** with switchable real UI primitives and composable trigger-to-response bindings. |
| **JTBD-06** | *When auditing motion accessibility,* I want to **toggle `prefers-reduced-motion` emulation right inside the stage**, so I verify that critical feedback remains legible without vestibular triggers. | Remember to open Chrome DevTools Rendering tab late in QA. | Built-in **Reduced Motion Toggle** in the Testing Console + automatic safe fallback code export. |
| **JTBD-07** | *When iterating on the product itself or revisiting older tooling capabilities,* I want to **switch between V1, V2, and V3 releases cleanly**, so older workflows remain verifiable and experiments never break stable builds. | Checkout old Git tags manually and risk breaking local storage schemas. | In-app **V1 / V2 / V3 Version Selector** backed by immutable release registries and versioned IndexedDB schemas. |

---

## 2. Emotional & Social Jobs

- **Confidence in Design Critique:** Show stakeholders *why* a spring feels rushed or sluggish with visual displacement curves and side-by-side A/B proof rather than subjective taste arguments.
- **Creative Joy:** Make motion engineering feel like playing with a precision physical instrument (Braun / Teenage Engineering tactile satisfaction) rather than filling out a spreadsheet.
- **Portfolio / Craft Pride:** Ship micro-interactions that feel unmistakably crafted rather than off-the-shelf template defaults.
