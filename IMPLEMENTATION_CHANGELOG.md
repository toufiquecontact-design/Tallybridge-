# IMPLEMENTATION_CHANGELOG.md — Tallybridge UX Refinement Changelog

**Project:** Tallybridge (`tallybridge-web`)  
**Path:** `/Users/toufiquealam/Documents/Toufique Projects/Antigravity Projects/Tallybridge/tallybridge-web`  
**Build Verification:** `tsc -b && vite build` passed in `1.74s` with `0` errors.  
**Browser QA:** Verified on `http://localhost:4173/` with `0` console errors.

---

## Modified Files

| File | Changes Made | Audit Priority |
|---|---|---|
| `src/styles/app.css` | Hid `.wb-topbar` below `960px`; aligned `.wb-mobile-bar` (`min-height: 56px`) with `.wb-mobile-filter-strip` / `.wb-sidebar` / `.wb-mobile-backdrop` (`top: 56px`) so sticky header no longer occludes mobile/tablet preview; updated `.mini-phone-frame` from fixed `height: 460px; max-height: 460px` to `min-height: 460px; height: auto` to eliminate storyboard clipping. | `P0-1`, `P2-1` |
| `src/App.tsx` | Persisted `customConfig` (`tb_custom_brand_v1`), `canvasMode` (`tb_canvas_mode_v1`), and `reducedMotion` (`tb_reduced_motion_v1`) in `localStorage`; added `window.scrollTo({ top: 0, behavior: 'auto' })` in `selectTab`. | `P1-3`, `P2-5`, `P3-1` |
| `src/tokens/locales.ts` | Added `greeting`, `seeAll`, and `quickActions` (`send`, `save`, `freeze`, `split`) to `LocaleBundle` with full `lt-LT` Lithuanian translations (`Sveiki,`, `Visi`, `Siųsti`, `Taupyti`, `Užšaldyti`, `Dalintis`). | `P1-6` |
| `src/components/views/MobileAppSimulator.tsx` | Added dedicated Partner Perk confirmation sheet (`perkSheetOpen`, `perkActivated`); wired `Recent activity → See all ›` to a searchable/filterable Transaction History sheet (`historySheetOpen`, `historyQuery`, `historyFilter`); fixed `Reset Simulator State` to reset `txs`, card controls, all 4 edge-case switches, and perk/balance flags with a `Simulator Reset ✓` confirmation; wired `layoutMode` (`Mobile`/`Tablet`/`Desktop`) width adaptation on `.iphone-shell`; added `10%` and `20%` quick-split presets in `Gig Payout Detail`. | `P1-1`, `P1-2`, `P1-4`, `P1-6`, `P2-4`, `P2-6` |
| `src/components/ds/DesignSystemComponents.tsx` | Added `greeting` prop and elevated muted greeting/brand label color to `var(--text-sub)` in `DSGlassGreetingBar` for Dark Unifold `200%` contrast; added `whiteSpace: 'nowrap'` and `clamp(13px, 1.3vw, 17px)` on PAN in `DSVirtualDebitCard`; added explicit risk-confirmation checkbox gate when `CoP === 'mismatch'` in `DSPayeeTransferForm`; added `e.stopPropagation()` on `DSCardView` `Reveal`. | `P1-5`, `P1-6`, `P2-3`, `P2-6` |
| `src/components/views/VisualDesignWallView.tsx` | Added missing `5 · Connection Failure` storyboard frame under `Card Freeze` (`Retry freeze` / `Cancel · keep card active`). | `P2-1` |
| `src/components/views/PartnerStudioView.tsx` | Added `Copy Audit Summary` button (`copiedAudit` state) formatting WCAG 2.2 AA contrast metrics to clipboard alongside `Export Token JSON`. | `P3-2` |
| `src/components/views/ComponentCatalogView.tsx` | Wired `Learn more` button in `OPTIONAL · PARTNER PERK SLOT` to toggle inline `Partner slot governance` alert (`perkInfoOpen`). | `P1-1` |
| `src/components/ui/3d-card-carousel.tsx` | Added `onPointerDown={(e) => e.stopPropagation()}` and `zIndex: 10` on active card `Reveal` button, and in PR #2 (`task/TASK-20270102-01`) added a dedicated `Reveal` / `Hide` action pill outside `preserve-3d` below the 3D stack for reliable first-click and keyboard flipping. | `P2-3` |
