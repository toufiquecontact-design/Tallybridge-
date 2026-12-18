# COMPLETED_UX_IMPROVEMENTS.md — Documented UX & Engineering Refinements

> All **Verified** outcomes below were directly observed in the running preview (`http://localhost:4173/`); **Expected Outcomes** are product hypotheses awaiting production analytics or user testing.

---

## 1. Responsive Sticky Header Occlusion Fix (`P0-1`)
- **Original Problem:** Below `960px` (`768×1024`, `390×844`, `360×800`), the sticky `Tallybridge Workbench` bar overlapped `.wb-mobile-filter-strip` (`top: 52px` on a `60px` bar) and `.wb-topbar` remained visible, occluding `9:41`, `Hello, Aiste`, `Available balance`, `Spending insights`, and `Notifications`.
- **Solution:** Hid `.wb-topbar` at `<= 960px` and aligned `.wb-mobile-bar` (`min-height: 56px`) with `.wb-mobile-filter-strip`, `.wb-sidebar`, and `.wb-mobile-backdrop` (`top: 56px`).
- **Affected Screens:** All 7 workspace tabs at `768×1024`, `390×844`, and `375×812`.
- **Verified Outcome:** Workbench bar ends at `y=110` while phone header begins at `y=139`; zero clipping and zero horizontal overflow across `1440×960`, `768×1024`, `390×844`, and `375×812`.
- **Expected User Benefit & Business Metric:** Mobile/tablet reviewers and hiring managers can immediately interact with the app without occluded headers (expected lower mobile bounce rate).

## 2. Functional Partner Perk CTAs & Component Governance Preview (`P1-1`)
- **Original Problem:** `Claim campus reward` / `Activate perk` on `Home` and `Learn more` in `Components` (`OPTIONAL · PARTNER PERK SLOT`) failed to deliver perk-specific feedback.
- **Solution:** Added a dedicated `DSBottomSheet` (`perkSheetOpen` + `perkActivated`) on `Home` and wired `Learn more` in `ComponentCatalogView.tsx` to toggle an inline `Partner slot governance` alert.
- **Affected Screens:** `?tab=app` (`Home`), `?tab=components`.
- **Verified Outcome:** Clicking `Claim campus reward` opens the perk sheet and toggles `Activated ✓ (Tap to pause)`; clicking `Learn more` opens the governance alert.
- **Expected User Benefit & Business Metric:** Eliminates dead-click frustration and proves optional partner-slot monetization readiness.

## 3. Atomic `Reset Simulator State` (`P1-2`)
- **Original Problem:** `Reset Simulator State` left `Empty state (0 transactions)` toggled ON and retained simulated transactions (`Rainy Day Savings Pot`, `Sam Taylor`).
- **Solution:** Restored `txs` to `initialTxs`, reset all 4 edge-case switches, card controls, perk state, and balance (`£1,284.50`), returned to `Home`, and displayed `Simulator Reset ✓`.
- **Affected Screens:** `?tab=app`.
- **Verified Outcome:** Verified after Journey 1 + `Empty state` toggle that single-click reset restores clean default state.
- **Expected User Benefit & Business Metric:** Faster, error-free live demos and QA cycles.

## 4. Partner Studio Custom Brand Persistence & Audit Copy (`P1-3`, `P3-2`)
- **Original Problem:** Custom brands built in `?tab=studio` reverted to `Verve Coral #FF5A5F` on reload (`?brand=Custom`), and sharing WCAG results required manual copying.
- **Solution:** Persisted `customConfig` (plus `canvasMode` and `reducedMotion`) in `localStorage`, and added `Copy Audit Summary` in `PartnerStudioView.tsx`.
- **Affected Screens:** `?tab=studio`, `?tab=app&brand=Custom`.
- **Verified Outcome:** Created `Verify Bank` (`#00A86B`), copied audit summary (`Copied Audit ✓`), and reloaded `?tab=app&brand=Custom` — `Verify Bank` persisted.
- **Expected User Benefit & Business Metric:** Enables shareable/reloadable partner brand demos and faster cross-functional compliance sign-off.

## 5. Searchable & Filterable Transaction History Sheet (`P1-4`)
- **Original Problem:** `Recent activity → See all ›` routed to `Spending Insights` aggregate totals instead of a transaction list.
- **Solution:** Wired `See all ›` to a dedicated Transaction History `DSBottomSheet` with merchant/category search, status filter chips (`all`, `settled`, `pending`, `declined`), and empty-search state.
- **Affected Screens:** `?tab=app` (`Home`).
- **Verified Outcome:** Verified opening `Recent activity` sheet, searching `Tesco`, and filtering `declined`.
- **Expected User Benefit & Business Metric:** Faster time-to-find-transaction and fewer support inquiries.

## 6. Dark Unifold Contrast, `LT (€)` Localisation & `CoP: mismatch` Gate (`P1-5`, `P1-6`, `P2-6`)
- **Original Problem:** Dark Unifold `200%` subtitle used lower-contrast `--text-hint`; `LT (€)` left greeting, `See all ›`, and quick actions in English; `CoP: mismatch` allowed 1-tap `Send`.
- **Solution:** Upgraded `DSGlassGreetingBar` secondary text to `var(--text-sub)`, added `greeting` / `seeAll` / `quickActions` to `locales.ts`, added `10%` / `20%` split presets in `Gig Payout Detail`, and added a mandatory confirmation checkbox under `CoP: mismatch`.
- **Affected Screens:** `?tab=app` (`Home`, `Payments`, `Gig Payout Detail`).
- **Verified Outcome:** `LT (€)` renders `Sveiki,`, `Visi ›`, `Siųsti / Taupyti / Užšaldyti / Dalintis`; `CoP: mismatch` disables `Send £45.00` until risk checkbox is checked.
- **Expected User Benefit & Business Metric:** Stronger WCAG 2.2 AA compliance, European localisation parity, and reduced misdirected-payment risk.

## 7. `Visual Design Wall` Clipping Fix & `Connection Failure` Frame (`P2-1`)
- **Original Problem:** `.mini-phone-frame` fixed `460px` height clipped `Confirm Freeze` / `Card Frozen` and omitted `5 · Connection Failure`.
- **Solution:** Switched `.mini-phone-frame` to `min-height: 460px; height: auto;` and added `5 · Connection Failure`.
- **Affected Screens:** `?tab=visual`.
- **Verified Outcome:** All 5 Card Freeze frames render cleanly without bottom clipping.
