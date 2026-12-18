import React from 'react';
import { CheckCircle2, Lock, Unlock } from 'lucide-react';

export function GovernanceDocsView() {
  const decisions = [
    {
      badge: 'DECISION 1 · 4 COLLECTIONS',
      title: 'Headless Mode Architecture',
      body: '1 · Primitives (164) → 2 · Brand Themes (4 partner modes) → 3 · Semantic · Color (Light/Dark) → 4 · Semantic · Layout & Type (Mobile/Tablet/Desktop). One fix ships to every partner without forks.',
    },
    {
      badge: 'DECISION 2 · WCAG 2.2 AA',
      title: 'Derived Safe Brand Tokens',
      body: 'Unifold yellow (#FFD23F) stays on button/card fills with #151A22 ink while text/brand and focus borders auto-derive #856600. Harbourside navy (#0B1F3A) lifts to #2466BC in Dark mode.',
    },
    {
      badge: 'DECISION 3 · ERGONOMICS',
      title: 'Shared 4pt Spacing & 48px Touch Targets',
      body: 'Spacing, 48px tap targets (tap-area/min), and Inter body/amount typography are platform-locked so gig workers like Callum can freeze a card outdoors in rain reliably.',
    },
    {
      badge: 'DECISION 4 · LOCKED SAFETY',
      title: 'FCA & Card-Freeze Guardrails',
      body: 'Regulatory Notice Block (legal/* + radius/none), security icons (icon/security-locked), frozen cards (bank-card/frozen-*), and 0ms money-flow motion bypass Brand Themes completely.',
    },
    {
      badge: 'DECISION 5 · GOVERNANCE',
      title: 'Slot Composition Over Forks',
      body: 'Partner-only requests (such as Harbourside match-day discounts or Shiftmates fuel rebates) compose inside Card content slots rather than forking shared components.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Before vs After Banner */}
      <div className="wb-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca6ec' }}>BEFORE → AFTER IMPACT</div>
          <h2 style={{ margin: '4px 0 6px', fontSize: 22 }}>Shared Core Across All Partners</h2>
          <p style={{ margin: 0, fontSize: 13, color: '#9aa3b2' }}>
            Consolidated three forked partner repositories into one tokenized codebase across 9. Documentation and Page 15.
          </p>
        </div>
        {[
          { metric: '10 wks -> < 2 wks', label: 'Partner launch time target' },
          { metric: '3 -> 1', label: 'Forked repositories consolidated' },
          { metric: '1,900+ -> 0', label: 'Hard-coded hex values in UI' },
          { metric: '160 / 160 AA', label: 'Automated Light + Dark build gate' },
        ].map((m) => (
          <div
            key={m.label}
            style={{
              background: '#171d28',
              border: '1px solid #242d3d',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: '#a1e8c4' }}>
              {m.metric}
            </div>
            <div style={{ fontSize: 12, color: '#9aa3b2', marginTop: 4 }}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* 5 Architectural Decisions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
        {decisions.map((d) => (
          <div key={d.badge} className="wb-panel">
            <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: '#9ca6ec' }}>
              {d.badge}
            </div>
            <h3 style={{ margin: '6px 0', fontSize: 16 }}>{d.title}</h3>
            <p style={{ margin: 0, fontSize: 13, color: '#cdd2da', lineHeight: 1.5 }}>{d.body}</p>
          </div>
        ))}
      </div>

      {/* What Partners Can vs Cannot Change */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <div className="wb-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 16, marginBottom: 12, color: '#a1e8c4' }}>
            <Unlock size={17} /> What Partners CAN Customize
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: '#d0d6e0' }}>
            <li>
              <strong>Brand color palette (16 slots):</strong> Fill <code className="mono">2 · Brand Themes</code>; contrast gate enforces &ge; 4.5:1 text &amp; &ge; 3:1 borders across Light &amp; Dark.
            </li>
            <li>
              <strong>Heading typeface (1 slot):</strong> Display &amp; H1–H3 via <code className="mono">font/heading</code> (Inter, Manrope, or Space Grotesk).
            </li>
            <li>
              <strong>Corner radius preset:</strong> Choose <code className="mono">sharp</code> (4/8px), <code className="mono">soft</code> (8/12px), or <code className="mono">round</code> (16/24px) for controls &amp; cards.
            </li>
            <li>
              <strong>Logo &amp; Partner Perk Slot:</strong> Supply SVG mark + compose partner perks inside shared Card slots.
            </li>
          </ul>
        </div>

        <div className="wb-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 16, marginBottom: 12, color: '#f29d97' }}>
            <Lock size={17} /> What Is Platform LOCKED
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: '#d0d6e0' }}>
            <li>
              <strong>Body &amp; currency amounts font:</strong> Always Inter (<code className="mono">font/body</code>) so £/€ figures &amp; Lithuanian diacritics stay legible up to 200%.
            </li>
            <li>
              <strong>Spacing, ergonomics &amp; responsive grid:</strong> Shared 4pt scale, 48px minimum tap area, and 4/6/12-column grids.
            </li>
            <li>
              <strong>FCA regulatory &amp; freeze surfaces:</strong> <code className="mono">legal/*</code>, <code className="mono">radius/none</code> (0px), <code className="mono">icon/security-locked</code>, and <code className="mono">bank-card/frozen-*</code>.
            </li>
            <li>
              <strong>Money-movement motion:</strong> <code className="mono">animation/money-locked</code> stays <code className="mono">0ms</code> with reduced-motion fallback.
            </li>
          </ul>
        </div>
      </div>

      {/* Mentor Defense Q&A + Brief F3 Audit */}
      <div className="wb-panel">
        <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Brief F3 Completion Audit &amp; Mentor Q&amp;A Readiness</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
          {[
            '4 Token Collections (336 variables, 0 broken aliases)',
            '12 Text Styles + Responsive Grid + WEB/iOS/Android syntax',
            'Page 15 Tallybridge/* Masters (15 Sets · 71+ States) Synced to Page 8',
            'Page 15 Journeys & Senior Extensions Synced to Page 10 Visual Design',
            'Localisation (EN-GB £, LT €, EN-IE €) + 200% Type + 60-char stress',
            'Style Dictionary Build + 160/160 WCAG AA Contrast Gate',
          ].map((item) => (
            <div
              key={item}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 12px',
                borderRadius: 10,
                background: '#171d28',
                border: '1px solid #242d3d',
                fontSize: 13,
              }}
            >
              <CheckCircle2 size={15} color="#3fcf87" style={{ flexShrink: 0 }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4 synced from 9. Documentation */}
      <div className="wb-panel">
        <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca6ec' }}>
          SECTION 4 · CROSS-PAGE FIGMA &amp; WEB WORKBENCH SYNC
        </div>
        <h3 style={{ margin: '4px 0 12px', fontSize: 16 }}>
          Page 15 Component Parity Across Pages 8, 9, 10 &amp; Live App
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {[
            {
              tag: '8. COMPONENTS (1:11)',
              text: 'Embeds live INSTANCE nodes of all 15 Page 15 Tallybridge/* ComponentSets with zero duplicated master components.',
            },
            {
              tag: '9. DOCUMENTATION (1:12)',
              text: 'Tracks Decisions 1–5, CAN vs LOCKED guardrails, 9,833 verified local variable bindings (0 missing), and live React parity.',
            },
            {
              tag: '10. VISUAL DESIGN (1:13)',
              text: 'Mirrors Page 15 Partner Studio, Payout -> Pot, Card Freeze, Dark Themes, 200% Type, Combined Safety & Senior Extensions.',
            },
            {
              tag: 'LIVE WEB (tallybridge-web)',
              text: 'Left-sidebar workbench UX consuming tallybridge-tokens/tokens/*.json directly with real-time WCAG 2.2 AA derivation.',
            },
          ].map((c) => (
            <div
              key={c.tag}
              style={{
                padding: 12,
                borderRadius: 10,
                background: '#171d28',
                border: '1px solid #242d3d',
              }}
            >
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: '#a1e8c4' }}>
                {c.tag}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: '#cdd2da', lineHeight: 1.45 }}>
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
