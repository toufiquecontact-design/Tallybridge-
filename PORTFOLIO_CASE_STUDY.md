# Tallybridge (ISUC): Scaling White-Label Community Banking Without Forked Codebases

> **30-Second Summary:** Tallybridge powers accounts, debit cards, and a ready-made banking app for community brands (**Shiftmates**, **Harbourside FC**, **Unifold**). When partner launches stalled at ~10 weeks due to forked codebases and broken accessibility, I audited the live product, unified a 3-tier token & governance architecture, shipped P0–P3 UX fixes to production, and documented the complete end-to-end system.

---

## 01 · Hero & Project Metadata
- **Project:** Tallybridge (ISUC) — White-Label Fintech Design System & Live Banking Workbench
- **Positioning:** *One shared banking foundation. Infinite partner brands. Zero regulatory drift.*
- **Role:** Product Designer & Design System Architect (Audit, UX Strategy, Interaction Refinement, Implementation & Figma Handoff)
- **Platform:** Responsive Web Workbench (`React` + `Vite` + `TypeScript` + `Remotion`) & Mobile Banking Experience (`360px`–`1440px`)
- **Live Production:** `https://tallybridge-one.vercel.app/?tab=app&brand=Unifold&mode=Light&type=100&locale=en-GB`

---

## 02 · Executive Summary
- **What it is:** A dual-surface B2B2C platform combining a consumer mobile banking app (`Home`, `Cards`, `Payments`, `Pots`, `Insights`) with a self-serve Partner Studio & Token Governance workbench.
- **Who it serves:** (1) End-user community members (gig workers, football fans, students), (2) Brand partners launching community banking, and (3) Platform product, design, and compliance teams.
- **What changed:** Conducted a full read-only UX audit (scoring **3.7/5** baseline), resolved a **P0** mobile/tablet header occlusion defect, wired dead Partner Perk CTAs, made simulator reset atomic, persisted custom partner brands across reloads, added searchable transaction history and Confirmation of Payee (CoP) mismatch safety friction, and shipped everything to production with **0 console errors**.

---

## 03 · Product Context & Business Background
- **Business Model:** Partners pay a platform fee plus a share of card interchange. Revenue scales only when new partners can launch quickly and cheaply.
- **Core Constraint:** Financial regulation (FCA Safeguarding / Electronic Money Regulations 2011, EU EMD2, Confirmation of Payee) cannot be compromised by partner branding.
- **Ecosystem Architecture:** `Primitive Tokens (164)` → `Partner Brand Overrides (19 × 4)` → `Semantic Tokens (60)` + **Platform-Locked Regulatory Layer** (`0px` radius, `0ms` motion lock).

---

## 04 · Understanding the Users
*(Derived strictly from product architecture and observed journeys — no fabricated interviews.)*

| Segment | Primary Goal | Key Friction Observed | Core Need |
|---|---|---|---|
| **End Users (e.g., Callum, Aiste)** | Check balance, ring-fence gig payouts into pots, freeze lost cards, verify payees | Dead perk CTAs, `See all ›` routing to Insights instead of transactions, low Dark Unifold `200%` contrast | Trustworthy, 1-tap actions with clear error recovery |
| **Brand Partners (e.g., Unifold, Harbourside FC)** | Preview brand hex in Light/Dark modes and export compliant tokens fast | Custom brand reverted to Verve Coral on reload; PAN wrapped onto 2 lines | Self-serve contrast validation & shareable previews |
| **Product / QA / Reviewers** | Evaluate journeys across desktop, tablet, and mobile | Sticky header occluded top of phone preview on `768px` / `390px` / `360px`; `Reset` left dirty state | Reliable responsive frames & 1-click clean reset |

---

## 05 · The Core Business Problem
1. **Partner Onboarding Bottleneck:** Hard-coded colours and forked codebases slowed launches to ~10 weeks.
2. **Broken Mobile First Impression (`P0`):** Stakeholders opening the live app on phone or tablet saw the sticky workbench bar clipping `9:41`, `Hello, Aiste`, `Available balance`, and header icons.
3. **Trust & Monetisation Leaks (`P1`):** Dead `Claim campus reward` / `Learn more` CTAs undermined partner-slot credibility, while `CoP: mismatch` allowed 1-tap `Send £45.00` without an explicit risk confirmation.

---

## 06 · Research & Discovery
- **Methods Executed:** Full codebase & architecture inspection, live browser audit across all 7 workspace views & 4 viewports (`1440×960`, `768×1024`, `390×844`, `360×800`), WCAG 2.2 AA contrast & Dynamic Type (`100%–200%`) testing, and interaction benchmarking against **PhonePe** (trust/familiarity), **Myntra/AJIO** (discovery/filters), **Swiggy/Zomato** (recovery), and **Blinkit/Zepto** (repeat-action speed).
- **Key Insight → Design Implication → Opportunity:**
  - *Insight:* `See all ›` routed to `Insights` aggregate totals → *Implication:* Users couldn't find past payments → *Opportunity:* Dedicated searchable/filterable Transaction History sheet.
  - *Insight:* Custom Partner Studio themes disappeared on reload → *Implication:* Partners couldn't share live previews → *Opportunity:* Persist custom brand config in `localStorage`.

---

## 07 · UX Audit: What Wasn't Working?
- **P0-1:** Sticky `.wb-mobile-bar` (`60px`) + `.wb-mobile-filter-strip` (`top: 52px`) + visible `.wb-topbar` occluded `Home` header below `960px`.
- **P1-1:** `Claim campus reward` misrouted to `Gig Payout Detail`; `Learn more` in `Components` was a no-op.
- **P1-2:** `Reset Simulator State` left `Empty state (0 transactions)` ON and retained simulated transactions.
- **P1-3:** `?brand=Custom` reverted to `Verve Coral #FF5A5F` on reload.
- **P1-5/6:** Dark Unifold `200%` muted subtitle used `--text-hint`; `LT (€)` left greeting/actions in English.
- **P2-1:** `Visual Design Wall` `.mini-phone-frame` (`height: 460px`) clipped `Confirm Freeze` / `Card Frozen` and omitted `5 · Connection Failure`.

---

## 08 · Product Strategy & Design Decisions
- **Preserve Visual Identity, Fix at the Source:** Instead of redesigning components, aligned CSS sticky geometry (`56px`), upgraded semantic token usage (`--text-sub`), and fixed `.mini-phone-frame` sizing (`min-height: 460px; height: auto`).
- **Deliberate Friction Where Risk Exists:** Added a mandatory recipient-verification checkbox under `CoP: mismatch` while keeping `CoP: match` 1-tap fast.
- **Bounded Partner Customisation:** Partner perks live inside `Optional Partner Perk Slot` (`DSCard`) with a dedicated activation sheet, never touching locked `0px` / `0ms` FCA regulatory surfaces.

---

## 09 · The Solutions: Before & After
- **Mobile/Tablet Header (`P0-1`):** *Before:* Occluded `Hello, Aiste` & balance at `768px`/`390px`/`360px` → *After:* Workbench bar ends at `y=110`, phone starts cleanly at `y=139` with 0 horizontal overflow.
- **Partner Perk Slot (`P1-1`):** *Before:* Dead/misrouted CTA → *After:* Dedicated `PARTNER PERK` sheet with `Activated ✓` toggle + `Learn more` governance alert.
- **Transaction Discovery (`P1-4`):** *Before:* `See all ›` opened `Insights` → *After:* Opens searchable/filterable Transaction History sheet (`all`/`settled`/`pending`/`declined`).
- **Partner Studio (`P1-3`, `P3-2`):** *Before:* Lost custom brand on reload → *After:* `localStorage` persistence + 1-click `Copy Audit Summary`.

---

## 10 · Final Mobile Experience
- **Home:** Greeting + balance mask (`£••••`) + 3-card warp carousel + 4 equal-width actions (`Send`, `Save`, `Freeze`, `Split`) + Partner Perk sheet + searchable `Recent activity`.
- **Cards:** 3D stack (`•••• 8160` / `•••• 4821`), tap-to-flip PAN/CVV (`4532 8910 2241 4821` / `08/29 · 714`), biometric `Freeze` with `Retry` / `Cancel` recovery, and channel toggles.
- **Payments:** Faster Payments / SEPA Instant, `CoP` verification (`match` / `close` / `mismatch` risk gate), and locked `0px` / `0ms` FCA Safeguarding notice.
- **Pots & Insights:** `10%` / `20%` / `£50` gig payout splits, `£250` Emergency Tax Pot, `£642.40` category spend, and `Split bill`.

---

## 11 · Interaction Design & Micro-Interactions
- **Purposeful Motion:** `180–250ms` sheet transitions, `280ms` tab enter + `window.scrollTo(0, 0)`, `450ms` biometric freeze processing (`10ms` under Reduced Motion), and strict `0ms` lock on regulatory/transfer actions.
- **Accessibility:** Keyboard `Tab` focus rings verified; `prefers-reduced-motion` + `0ms` workbench toggle respected.

---

## 12 · Design System & Consistency
- **3-Tier Token Architecture:** `164` Primitives → `19 × 4` Brand Themes (`Platform #2B3FD6`, `Unifold #FFD23F`, `Harbourside FC`, `Shiftmates`, `Custom`) → `60` Semantic Colors (`160/160` WCAG 2.2 AA matrix).
- **Governed Library:** `15` Mandatory components + `6+` Optional slots in `Components`.

---

## 13 · Impact & Business Outcomes
*(Clearly separating verified implementation outcomes from post-launch hypotheses.)*
- **Verified Shipped Outcomes:** `tsc -b && vite build` **PASS** (`1654` modules, `0` errors); **`0` console errors** across all 7 workspace views and 4 viewports (`1440px`, `768px`, `390px`, `375px`); all **10/10** checks in [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md) **PASS**; deployed live to `https://tallybridge-one.vercel.app/`.
- **Expected Business Hypotheses (To Measure Post-Launch):**
  - Higher mobile/tablet stakeholder task completion & lower mobile bounce rate.
  - Increased Partner Perk activation & Partner Studio custom-brand share/export reuse.
  - Faster time-to-find-transaction and lower misdirected Faster Payments errors under `CoP: mismatch`.

---

## 14 · Challenges & Trade-Offs
- **`Cards → Reveal` Direct Click (`P2-3`, Resolved in PR #2):** Direct clicks on the `Reveal` button inside CSS `preserve-3d` initially lost hit-testing focus to the 3D stack. Resolved in PR #2 (`task/TASK-20270102-01`) by placing a dedicated `Reveal` / `Hide` action pill outside `preserve-3d` immediately below the 3D card stack, preserving 3D tilt physics while enabling reliable first-click and keyboard flipping.
- **Localisation Scope (`P1-6`):** Core chrome (`Sveiki,`, `Visi ›`, `Siųsti/Taupyti/Užšaldyti/Dalintis`) is localized in `lt-LT`, while sample partner-perk marketing copy remains English pending CMS integration.

---

## 15 · Learnings & What's Next
- **Key Learning:** A design system only scales when governance boundaries (what partners can theme vs. what regulation locks) are enforced in tokens and verified across real edge cases, not just happy-path screens.
- **Next Steps:** Add analytics instrumentation for `CoP: mismatch` & `Partner Perk` funnels, and connect live partner backend APIs.
