# Tallybridge (ISUC) — White-Label Fintech Design System & Banking Workbench

> **One shared banking foundation. Infinite partner brands. Zero regulatory drift.**

Tallybridge powers accounts, debit cards, and a ready-made banking app for community brands (**Shiftmates**, **Harbourside FC**, **Unifold**). This repository documents the UX audit, 3-tier token governance system, accessibility fixes, and live interactive workbench built with **React**, **Vite**, **TypeScript**, and **Remotion**.

- **Role:** Product Designer & Design System Architect (Audit, UX Strategy, Interaction Refinement, Implementation & Figma Handoff)
- **Live Demo:** [tallybridge-one.vercel.app](https://tallybridge-one.vercel.app/?tab=app&brand=Unifold&mode=Light&type=100&locale=en-GB)
- **Full Case Study:** [PORTFOLIO_CASE_STUDY.md](./PORTFOLIO_CASE_STUDY.md)

---

## Architecture Highlights

- **3-Tier Token Architecture:** `Primitive Tokens (164)` → `Partner Brand Overrides (19 × 4)` → `Semantic Tokens (60)`
- **Platform-Locked Regulatory Layer:** `0px` radius and `0ms` motion lock on compliance-critical FCA Safeguarding / Electronic Money Regulations & Confirmation of Payee surfaces
- **Accessibility & Responsive QA:** WCAG 2.2 AA contrast verification, Dynamic Type (`100%–200%`), `prefers-reduced-motion` handling, and responsive fixes across `360px`, `390px`, `768px`, and `1440px`

---

## Key UX Improvements Shipped

| Priority | Issue | Resolution |
| :---: | :--- | :--- |
| **P0** | Sticky mobile/tablet workbench bar occluded `Home` header below `960px` | Realigned sticky geometry (`56px`) with zero horizontal overflow |
| **P1** | Dead `Claim campus reward` / `Learn more` Partner Perk CTAs | Wired dedicated `PARTNER PERK` activation sheet & governance alert |
| **P1** | `Reset Simulator State` left empty-state toggle and simulated items dirty | Made simulator reset atomic |
| **P1** | Custom Partner Studio theme reverted on reload | Persisted custom brand config in `localStorage` |
| **P1** | `See all ›` routed to aggregate `Insights` instead of transactions | Added searchable/filterable Transaction History sheet |
| **P2** | `CoP: mismatch` allowed 1-tap transfer without explicit friction | Added mandatory recipient-verification confirmation gate |

---

## Repository Map

```text
Tallybridge-/
├── README.md
├── PORTFOLIO_CASE_STUDY.md       # End-to-end case study & outcomes
├── BEFORE_AFTER_EVIDENCE.md      # Before/after audit evidence
├── COMPLETED_UX_IMPROVEMENTS.md  # Verified P0–P3 fixes
├── DEFERRED_ITEMS.md             # Explicitly deferred scope
├── FINAL_QA_REPORT.md            # Cross-viewport & accessibility QA
├── IMPLEMENTATION_CHANGELOG.md   # Engineering change log
├── research/                     # Product discovery & benchmarking
├── tallybridge-tokens/           # 3-tier design tokens & brand overrides
└── tallybridge-web/              # React + Vite + TypeScript workbench
```

---

*See [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md) and [PORTFOLIO_CASE_STUDY.md](./PORTFOLIO_CASE_STUDY.md) for verified details and evidence.*
