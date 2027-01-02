# DEFERRED_ITEMS.md — Deferred Items & Known Limitations

1. **`Cards -> Reveal` Button Direct Click Under CSS `preserve-3d` (`P2-3`) — RESOLVED (`task/TASK-20270102-01`)**
   - **Resolution:** Added a dedicated `Reveal` / `Hide` action pill immediately below the 3D stack (outside `preserve-3d`) in `src/components/ui/3d-card-carousel.tsx`, preserving 3D tilt/warp behavior while enabling reliable single-click and keyboard (Tab + Enter/Space) card flipping.

2. **Full `lt-LT` Copy Translation for Partner Perk Cards & Transaction Seed Data (`P1-6`)**
   - **Observed Behavior:** Core chrome (`Sveiki,`, `Likutis sąskaitoje`, `Visi ›`, `Siųsti / Taupyti / Užšaldyti / Dalintis`, `Jūsų kortelės`, `Paskutinės operacijos`, bottom tabs, and FCA/Lietuvos bankas notice) is localized in `lt-LT`, while sample merchant names and Partner Perk marketing strings remain English.
   - **Why Deferred:** Sample partner perks are brand-specific demo copy; full CMS-style per-locale perk dictionaries are out of scope for client-side prototype refinement.

3. **Backend Persistence & Live Banking APIs**
   - **Limitation:** Tallybridge is a client-side design-system workbench and simulator (`localStorage` + URL query params). Real Faster Payments/SEPA execution, biometric OS prompts, and multi-user partner publishing require backend APIs not present in this repository.
