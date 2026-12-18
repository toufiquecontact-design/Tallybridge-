# DEFERRED_ITEMS.md — Deferred Items & Known Limitations

1. **`Cards -> Reveal` Button Direct Click Under CSS `preserve-3d` (`P2-3`)**
   - **Observed Behavior:** Clicking the card body on `Cards` flips the 3D card and reveals PAN/CVV (`4532 8910 2241 4821` / `08/29 · 714`), and clicking `Hide` flips it back. However, clicking the `Reveal` button directly inside the `preserve-3d` card face in automated browser testing still focused `Cards 3D stack` without flipping on first click (`step_55.png`).
   - **Why Deferred:** Requires refactoring the 3D card front/back pointer-event architecture in `src/components/ui/3d-card-carousel.tsx` (e.g., moving `Reveal`/`Hide` outside the `preserve-3d` transformed face or flattening `transform-style` during idle state), which risks altering the 3D tilt/warp animation behavior.
   - **Recommended Next Step:** Place a dedicated `Reveal / Hide card details` action pill immediately below the 3D stack (alongside `Freeze card` / `View PIN`) or decouple the button layer from `preserve-3d`.

2. **Full `lt-LT` Copy Translation for Partner Perk Cards & Transaction Seed Data (`P1-6`)**
   - **Observed Behavior:** Core chrome (`Sveiki,`, `Likutis sąskaitoje`, `Visi ›`, `Siųsti / Taupyti / Užšaldyti / Dalintis`, `Jūsų kortelės`, `Paskutinės operacijos`, bottom tabs, and FCA/Lietuvos bankas notice) is localized in `lt-LT`, while sample merchant names and Partner Perk marketing strings remain English.
   - **Why Deferred:** Sample partner perks are brand-specific demo copy; full CMS-style per-locale perk dictionaries are out of scope for client-side prototype refinement.

3. **Backend Persistence & Live Banking APIs**
   - **Limitation:** Tallybridge is a client-side design-system workbench and simulator (`localStorage` + URL query params). Real Faster Payments/SEPA execution, biometric OS prompts, and multi-user partner publishing require backend APIs not present in this repository.
