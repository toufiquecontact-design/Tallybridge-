import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import {
  DESIGN_DECISIONS,
  EDGE_CASES,
  MENTOR_QA,
  MentorQAItem,
  PERSONAS,
  PROBLEM_FRAMEWORK,
  PROBLEM_TO_SOLUTION,
} from '../../data/rationaleData';

type RationaleSection =
  | 'product'
  | 'discovery'
  | 'users'
  | 'decisions'
  | 'architecture'
  | 'a11y'
  | 'journeys'
  | 'edges'
  | 'outcomes'
  | 'demoday';

interface Props {
  onJumpToTab?: (tab: 'app' | 'visual' | 'studio' | 'components' | 'tokens' | 'docs') => void;
}

const SECTIONS: Array<{ id: RationaleSection; label: string }> = [
  { id: 'product', label: '1. The Product' },
  { id: 'discovery', label: '2. Problem Discovery' },
  { id: 'users', label: '3. Users & Context' },
  { id: 'decisions', label: '4. Design Decisions' },
  { id: 'architecture', label: '5. The Architecture' },
  { id: 'a11y', label: '6. Accessibility & Compliance' },
  { id: 'journeys', label: '7. User Journeys' },
  { id: 'edges', label: '8. Edge Cases & Risk' },
  { id: 'outcomes', label: '9. Outcomes & Validation' },
  { id: 'demoday', label: '10. Demo Day Prep' },
];

const QA_CATEGORIES: Array<'All' | MentorQAItem['category']> = [
  'All',
  'Product Strategy',
  'Design Foundations',
  'Accessibility',
  'Components & Architecture',
  'Security & Governance',
  'User Experience',
  'Evaluation & Reflection',
];

export function DesignRationaleView({ onJumpToTab }: Props) {
  const [section, setSection] = useState<RationaleSection>('product');
  const [selectedPersona, setSelectedPersona] = useState(0);
  const [qaCategory, setQaCategory] = useState<'All' | MentorQAItem['category']>('All');
  const [demoChecks, setDemoChecks] = useState<Record<number, boolean>>({});

  const filteredQA = useMemo(
    () => (qaCategory === 'All' ? MENTOR_QA : MENTOR_QA.filter((q) => q.category === qaCategory)),
    [qaCategory]
  );

  const demoSteps = [
    'Introduce the shared product foundation on Live App & Journeys.',
    'Switch between Shiftmates, Harbourside FC (Dark), and Unifold (en-IE / lt-LT).',
    'Open Partner Studio and show how one hex config re-themes 6 shared surfaces.',
    'Toggle Light and Dark mode previews side-by-side.',
    'Test Unifold Yellow (#FFD23F) in the Contrast Audit to show auto-derived safe links.',
    'Return to Live App and inspect the Home balance vs pending clarity.',
    'Demonstrate freezing a lost card through biometric confirmation and replacement order.',
    'Tap Deliveroo Rider Payout to inspect clearing status and move £50 to Emergency Pot.',
    'Switch to Partner Studio Remotion Player and export Props JSON / CLI command.',
    'Conclude on how semantic tokens + locked compliance surfaces scale partner launches.',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Editorial Header */}
      <div className="wb-panel" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
        <div style={{ maxWidth: 740 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#9ca6ec', marginBottom: 4 }}>
            <Compass size={14} /> Capstone Case Study &amp; Product Rationale
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: 22 }}>
            Tallybridge: Scaling White-Label Banking Without Code Forks
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: '#9aa3b2', lineHeight: 1.55 }}>
            Evidence-grounded product strategy, three-tier token architecture, user research synthesis, edge-case engineering, and Demo Day preparation. Every claim below distinguishes brief baselines from implemented prototype capabilities.
          </p>
        </div>

        {onJumpToTab && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="ctrl-btn active" onClick={() => onJumpToTab('app')}>
              <ExternalLink size={13} /> Open Live App
            </button>
            <button type="button" className="ctrl-btn" style={{ border: '1px solid #2e3748' }} onClick={() => onJumpToTab('studio')}>
              Partner Studio
            </button>
            <button type="button" className="ctrl-btn" style={{ border: '1px solid #2e3748' }} onClick={() => onJumpToTab('tokens')}>
              Tokens &amp; WCAG
            </button>
          </div>
        )}
      </div>

      {/* Internal Sub-Navigation */}
      <nav
        aria-label="Design Rationale Sections"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          padding: '8px 10px',
          borderRadius: 12,
          background: '#111620',
          border: '1px solid #222938',
        }}
      >
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            className={`ctrl-btn ${section === s.id ? 'active' : ''}`}
            style={{ fontSize: 12, padding: '6px 11px' }}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* 1. THE PRODUCT */}
      {section === 'product' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="wb-panel">
            <h3 style={{ margin: '0 0 8px', fontSize: 18 }}>What Tallybridge Is &amp; Why It Matters</h3>
            <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#cdd2da', lineHeight: 1.65 }}>
              Tallybridge is a B2B2C white-label debit card and mobile banking platform. Partner organisations issue branded cards and accounts to their members—such as gig-worker unions, football clubs, and student neobanks—while Tallybridge provides the regulated banking core, card rails, and ready-made mobile application.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
              {[
                { stat: '3 live partners', note: 'Shiftmates (Manchester), Harbourside FC, Unifold (Dublin & Vilnius)' },
                { stat: '410,000 cardholders', note: 'Active end users relying on daily balance, card freeze, and payouts' },
                { stat: '9 pipeline partners', note: 'Waiting to launch against a board target of < 2 weeks per partner' },
                { stat: '10 wks / ~£85k', note: 'Current baseline launch time and engineering cost per partner' },
              ].map((item) => (
                <div key={item.stat} style={{ padding: 14, borderRadius: 10, background: '#171d28', border: '1px solid #242d3d' }}>
                  <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: '#a1e8c4' }}>{item.stat}</div>
                  <div style={{ fontSize: 12.5, color: '#9aa3b2', marginTop: 4, lineHeight: 1.45 }}>{item.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="wb-panel">
            <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>Evidence &amp; Analytical Boundaries</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, fontSize: 13 }}>
              <div style={{ padding: 12, borderRadius: 10, background: '#0e131b', border: '1px solid #232b3a' }}>
                <strong style={{ color: '#9ca6ec' }}>Brief-Supplied Evidence</strong>
                <p style={{ margin: '6px 0 0', color: '#cdd2da', lineHeight: 1.5 }}>
                  3 forked repos, 1,900+ hard-coded hex values, 11-day security patch delay, 410k cardholders, £85k/10-week launch baseline, and 3 persona briefs.
                </p>
              </div>
              <div style={{ padding: 12, borderRadius: 10, background: '#0e131b', border: '1px solid #232b3a' }}>
                <strong style={{ color: '#a1e8c4' }}>Implemented in Prototype</strong>
                <p style={{ margin: '6px 0 0', color: '#cdd2da', lineHeight: 1.5 }}>
                  336 tokens across 4 collections, 15 core + 6 senior components, Partner Studio hex contrast derivation, Light/Dark modes, 200% Dynamic Type, and 3 locales.
                </p>
              </div>
              <div style={{ padding: 12, borderRadius: 10, background: '#0e131b', border: '1px solid #232b3a' }}>
                <strong style={{ color: '#f5c469' }}>Hypotheses Requiring Validation</strong>
                <p style={{ margin: '6px 0 0', color: '#cdd2da', lineHeight: 1.5 }}>
                  Production onboarding under 2 weeks, real-world outdoor tap accuracy with gig riders, and moderated usability testing in Lithuanian.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. PROBLEM DISCOVERY */}
      {section === 'discovery' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {PROBLEM_FRAMEWORK.map((item) => (
              <div key={item.lens} className="wb-panel">
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#9ca6ec', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {item.lens}
                </div>
                <h3 style={{ margin: '6px 0', fontSize: 15.5 }}>{item.statement}</h3>
                <p style={{ margin: 0, fontSize: 13, color: '#cdd2da', lineHeight: 1.55 }}>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="wb-panel" style={{ overflowX: 'auto' }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Problem-to-Solution Mapping (Verified Against Codebase)</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #262e3d', textAlign: 'left', color: '#9aa3b2' }}>
                  <th style={{ padding: '8px 10px' }}>Identified Problem</th>
                  <th style={{ padding: '8px 10px' }}>Design / System Response</th>
                  <th style={{ padding: '8px 10px' }}>Status</th>
                  <th style={{ padding: '8px 10px' }}>Codebase Evidence</th>
                </tr>
              </thead>
              <tbody>
                {PROBLEM_TO_SOLUTION.map((row) => (
                  <tr key={row.problem} style={{ borderBottom: '1px solid #1b2230', verticalAlign: 'top' }}>
                    <td style={{ padding: '10px', fontWeight: 600, color: '#f4f5f7' }}>{row.problem}</td>
                    <td style={{ padding: '10px', color: '#cdd2da' }}>{row.response}</td>
                    <td style={{ padding: '10px', whiteSpace: 'nowrap' }}>
                      <span className="sb-pill" style={{ color: row.status === 'Implemented in prototype' ? '#a1e8c4' : '#9ca6ec' }}>
                        {row.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px', color: '#9aa3b2' }}>{row.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. USERS & CONTEXT */}
      {section === 'users' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PERSONAS.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setSelectedPersona(idx)}
                className={`ctrl-btn ${selectedPersona === idx ? 'active' : ''}`}
                style={{ border: '1px solid #262e3d', padding: '8px 14px' }}
              >
                <Users size={14} /> {p.name}, {p.age} · {p.brand}
              </button>
            ))}
          </div>

          {(() => {
            const p = PERSONAS[selectedPersona];
            return (
              <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: 19 }}>{p.name}, {p.age}</h3>
                    <div style={{ fontSize: 13, color: '#9ca6ec', fontWeight: 600 }}>{p.role} · {p.brand}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
                  <div style={{ padding: 14, borderRadius: 10, background: '#0e131b', border: '1px solid #232b3a' }}>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>Real-World Context</div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#cdd2da' }}>
                      {p.context.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                  <div style={{ padding: 14, borderRadius: 10, background: '#0e131b', border: '1px solid #232b3a' }}>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>Core Needs</div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#cdd2da' }}>
                      {p.needs.map((n) => <li key={n}>{n}</li>)}
                    </ul>
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Scenario &amp; Stress Analysis</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
                    {p.scenarios.map((s) => (
                      <div key={s.question} style={{ padding: 12, borderRadius: 10, background: '#171d28', border: '1px solid #242d3d' }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: '#ffffff', marginBottom: 4 }}>{s.question}</div>
                        <div style={{ fontSize: 12.5, color: '#9aa3b2', lineHeight: 1.5 }}>{s.response}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 4. DESIGN DECISIONS */}
      {section === 'decisions' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 14 }}>
          {DESIGN_DECISIONS.map((d) => (
            <div key={d.id} className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#f4f5f7' }}>
                {d.id}. {d.question}
              </div>
              <div style={{ fontSize: 12.5, color: '#cdd2da', lineHeight: 1.5 }}>
                <strong style={{ color: '#9ca6ec' }}>Problem:</strong> {d.originalProblem}
              </div>
              <div style={{ fontSize: 12.5, color: '#cdd2da', lineHeight: 1.5 }}>
                <strong style={{ color: '#9ca6ec' }}>Need:</strong> {d.need}
              </div>
              <div style={{ fontSize: 12.5, color: '#cdd2da', lineHeight: 1.5 }}>
                <strong style={{ color: '#a1e8c4' }}>Solution:</strong> {d.solution}
              </div>
              <div style={{ fontSize: 12.5, color: '#9aa3b2', lineHeight: 1.5 }}>
                <strong>Without it:</strong> {d.withoutIt}
              </div>
              <div style={{ fontSize: 12, color: '#f5c469', lineHeight: 1.45, paddingTop: 4, borderTop: '1px solid #222938' }}>
                <strong>Trade-off:</strong> {d.tradeOff}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. THE ARCHITECTURE */}
      {section === 'architecture' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="wb-panel">
            <h3 style={{ margin: '0 0 10px', fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layers size={17} color="#9ca6ec" /> Primitive → Partner / Brand → Semantic Token Pipeline
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
              {[
                {
                  tier: 'Tier 1 · 1 · Primitives (164 tokens)',
                  desc: 'Raw colour ramps, type families, 4pt spacing, radii, and stroke widths. Never referenced directly by themed UI components.',
                },
                {
                  tier: 'Tier 2 · 2 · Brand Themes (19 tokens × 4 brands)',
                  desc: 'Declarative partner slots (primary, hover, soft tint, heading font, radius preset). Replaced per partner without touching component code.',
                },
                {
                  tier: 'Tier 3 · 3 · Semantic Color (60) + 4 · Layout & Type (93)',
                  desc: 'Intent-driven tokens (page/bg, text/brand, button/primary-bg, tap-area/min) compiled to Web CSS, iOS Swift, and Android Kotlin.',
                },
              ].map((box) => (
                <div key={box.tier} style={{ padding: 14, borderRadius: 10, background: '#171d28', border: '1px solid #242d3d' }}>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: '#a1e8c4', marginBottom: 6 }}>{box.tier}</div>
                  <div style={{ fontSize: 13, color: '#cdd2da', lineHeight: 1.5 }}>{box.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="wb-panel">
            <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>Why Slot Composition Prevents Code Forks</h3>
            <p style={{ margin: 0, fontSize: 13, color: '#cdd2da', lineHeight: 1.6 }}>
              Components in <code className="mono">DesignSystemComponents.tsx</code> read semantic CSS variables (<code className="mono">var(--button-primary-bg)</code>) rather than brand names. When Harbourside FC needs match-day rewards or Shiftmates needs fuel rebates, those features mount inside a shared <code className="mono">DSCard</code> slot instead of branching component code.
            </p>
          </div>
        </div>
      )}

      {/* 6. ACCESSIBILITY & COMPLIANCE */}
      {section === 'a11y' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
          {[
            {
              icon: <ShieldCheck size={16} color="#a1e8c4" />,
              title: 'WCAG 2.2 AA Contrast Gate',
              body: 'Every brand and mode is evaluated across 20 foreground/background pairs: >= 4.5:1 for normal text and >= 3:1 for borders, icons, and focus outlines.',
            },
            {
              icon: <Lock size={16} color="#f29d97" />,
              title: 'Locked Regulatory & Security Surfaces',
              body: 'FCA safeguarding notices bind legal/* tokens with 0px radius and Inter. Frozen card states and biometric freeze confirmations never inherit partner branding.',
            },
            {
              icon: <Sparkles size={16} color="#9ca6ec" />,
              title: 'Dynamic Type 200% & 48px Targets',
              body: 'Interactive controls maintain a 48px minimum tap area (tap-area/min). At 200% type scale, two-column action bars stack vertically (.is-200pct).',
            },
            {
              icon: <Target size={16} color="#f5c469" />,
              title: 'Central Motion & 0ms Money Flows',
              body: 'Non-monetary sheets use 150ms–220ms easing; money-movement surfaces stay at 0ms (.tb-money-surface) and respect OS reduced-motion.',
            },
          ].map((c) => (
            <div key={c.title} className="wb-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15, marginBottom: 6 }}>
                {c.icon} {c.title}
              </div>
              <p style={{ margin: 0, fontSize: 13, color: '#cdd2da', lineHeight: 1.55 }}>{c.body}</p>
            </div>
          ))}
        </div>
      )}

      {/* 7. USER JOURNEYS */}
      {section === 'journeys' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            {
              title: 'Journey 1: Onboarding a New Partner (Priyanka)',
              intent: 'Configure a partner theme from a raw brand kit and validate Light + Dark accessibility without touching component code.',
              steps: 'Enter partner name & base hex -> Choose audited heading font & radius preset -> Review Raw Hex Contrast Audit -> Preview 6 shared surfaces in Light & Dark -> Export Token JSON / Remotion reel.',
              feedback: 'Live 20/20 AA pass badge, derived safe link & dark accent readouts, and immediate phone simulator preview.',
              boundary: 'Simulated: exports downloadable JSON & Remotion CLI props rather than committing directly to production CI.',
            },
            {
              title: 'Journey 2: Freezing a Lost Card (Aiste / Callum)',
              intent: 'Stop card spend immediately under high anxiety without accidental taps or losing Direct Debits.',
              steps: 'Open Cards tab -> Tap Freeze card -> Confirm via biometric prompt in DSBottomSheet -> View unmistakable Frozen card state -> Order replacement card if needed.',
              feedback: 'Biometric confirmation prevents accidental freeze; network failure toggle shows inline retry; Direct Debits reassurance stays visible.',
              boundary: 'Simulated: card state and network failure toggle run locally in React state.',
            },
            {
              title: 'Journey 3: Receiving a Gig Payout (Callum)',
              intent: 'Verify available vs pending funds between delivery shifts and move £50 to an Emergency Tax Pot.',
              steps: 'Open Home -> Compare Available balance vs Pending holds -> Tap Deliveroo Rider Payout row to verify settled status -> Move £50 to Emergency Tax Pot with 0ms motion.',
              feedback: 'Instant balance update, settled transaction detail sheet, and clear £300 pot confirmation.',
              boundary: 'Simulated: Faster Payments / SEPA balances and pot transfers are prototype state.',
            },
          ].map((j) => (
            <div key={j.title} className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>{j.title}</h3>
              <div style={{ fontSize: 13, color: '#cdd2da' }}><strong>Intent:</strong> {j.intent}</div>
              <div style={{ fontSize: 13, color: '#cdd2da' }}><strong>Steps:</strong> {j.steps}</div>
              <div style={{ fontSize: 13, color: '#a1e8c4' }}><strong>System Feedback:</strong> {j.feedback}</div>
              <div style={{ fontSize: 12, color: '#9aa3b2' }}><strong>Prototype Boundary:</strong> {j.boundary}</div>
            </div>
          ))}
        </div>
      )}

      {/* 8. EDGE CASES & RISK ANALYSIS */}
      {section === 'edges' && (
        <div className="wb-panel" style={{ overflowX: 'auto' }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertTriangle size={16} color="#f5c469" /> Brief Edge-Case Matrix (All 8 Cases)
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #262e3d', textAlign: 'left', color: '#9aa3b2' }}>
                <th style={{ padding: '8px' }}>Edge Case</th>
                <th style={{ padding: '8px' }}>Trigger &amp; Risk</th>
                <th style={{ padding: '8px' }}>System Action &amp; UI</th>
                <th style={{ padding: '8px' }}>Recovery</th>
              </tr>
            </thead>
            <tbody>
              {EDGE_CASES.map((e) => (
                <tr key={e.id} style={{ borderBottom: '1px solid #1b2230', verticalAlign: 'top' }}>
                  <td style={{ padding: '10px 8px', fontWeight: 600 }}>
                    {e.id}. {e.title}
                    <div style={{ fontSize: 11.5, color: '#9ca6ec', fontWeight: 500, marginTop: 2 }}>{e.affected}</div>
                  </td>
                  <td style={{ padding: '10px 8px', color: '#cdd2da' }}>
                    <div>{e.trigger}</div>
                    <div style={{ color: '#f29d97', marginTop: 2 }}>Risk: {e.risk}</div>
                  </td>
                  <td style={{ padding: '10px 8px', color: '#cdd2da' }}>
                    <div>{e.systemAction}</div>
                    <div style={{ color: '#9aa3b2', marginTop: 2 }}>{e.interfaceMessage}</div>
                  </td>
                  <td style={{ padding: '10px 8px', color: '#a1e8c4' }}>{e.recovery}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 9. OUTCOMES & VALIDATION */}
      {section === 'outcomes' && (
        <div className="wb-panel" style={{ overflowX: 'auto' }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>Outcomes Framework: Baselines vs Verified Prototype vs Future Targets</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #262e3d', textAlign: 'left', color: '#9aa3b2' }}>
                <th style={{ padding: '8px' }}>Dimension</th>
                <th style={{ padding: '8px' }}>Brief Baseline</th>
                <th style={{ padding: '8px' }}>Prototype Demonstration</th>
                <th style={{ padding: '8px' }}>Future Target / Validation</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Partner launch time', '10 weeks per partner (~4/year)', 'Partner Studio theme + 6-surface preview in minutes', 'Measure production onboarding toward < 2 weeks'],
                ['Engineering cost', '~£85,000 per partner launch', 'Zero component-code edits for new partner themes', 'Track engineering hours per launch post-migration'],
                ['Security patch rollout', '11 days across 3 forked repos', 'Single shared component implementation for freeze & FCA', 'Measure patch lead time across all live apps'],
                ['Hard-coded styling', '1,900+ hard-coded hex values', '336 tokens across 4 collections', 'Enforce lint/CI token checks in production'],
                ['WCAG 2.2 AA contrast', 'Dark mode in 1 app; Unifold yellow fails', '20/20 AA semantic check verified in Light & Dark', 'Run moderated usability tests with Callum & Aiste cohorts'],
              ].map(([dim, base, proto, target]) => (
                <tr key={dim} style={{ borderBottom: '1px solid #1b2230', verticalAlign: 'top' }}>
                  <td style={{ padding: '10px 8px', fontWeight: 600 }}>{dim}</td>
                  <td style={{ padding: '10px 8px', color: '#f29d97' }}>{base}</td>
                  <td style={{ padding: '10px 8px', color: '#a1e8c4' }}>{proto}</td>
                  <td style={{ padding: '10px 8px', color: '#cdd2da' }}>{target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 10. DEMO DAY PREPARATION */}
      {section === 'demoday' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Rubric + 5-min Script + 5-min Live Checklist */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14 }}>
            <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 16 }}>
                <Mic size={16} color="#9ca6ec" /> 5-Minute Problem &amp; Solution Script
              </div>
              <div style={{ fontSize: 12, color: '#9ca6ec', fontWeight: 600 }}>
                Judging Weight: Foundations 30% · Components 30% · Case Study 40%
              </div>
              <ol style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12.5, color: '#cdd2da', lineHeight: 1.5 }}>
                <li><strong>What Tallybridge is:</strong> B2B2C white-label cards &amp; banking for 3 partners and 410,000 cardholders.</li>
                <li><strong>Why it is a business problem:</strong> 9 pipeline partners waiting, 10 weeks and £85k per launch, capped at ~4 launches/year.</li>
                <li><strong>Why it does not scale:</strong> 3 forked repos, 1,900+ hard-coded hexes, and an 11-day security fix delay.</li>
                <li><strong>Three key users:</strong> Callum (outdoors/200% type), Aiste (Dark mode/Lithuanian), Priyanka (onboarding without forks).</li>
                <li><strong>Central insight:</strong> Partner identity should be declarative token data, not forked application code.</li>
                <li><strong>Token architecture:</strong> Primitives (164) → Brand Themes (19) → Semantic Color (60) &amp; Layout/Type (93).</li>
                <li><strong>Accessibility &amp; security:</strong> Live 20-pair AA contrast derivation + locked FCA &amp; 0ms money surfaces.</li>
                <li><strong>Why better than another app:</strong> One fix ships everywhere while preserving each partner’s distinct identity.</li>
              </ol>
            </div>

            <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: 16 }}>5-Minute Live Demo Sequence</span>
                <span className="sb-pill">{Object.values(demoChecks).filter(Boolean).length}/{demoSteps.length}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {demoSteps.map((step, i) => (
                  <label
                    key={step}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontSize: 12.5,
                      color: demoChecks[i] ? '#a1e8c4' : '#cdd2da',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(demoChecks[i])}
                      onChange={(e) => setDemoChecks((prev) => ({ ...prev, [i]: e.target.checked }))}
                    />
                    <span>{i + 1}. {step}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* 30 Mentor Questions & Strong Answers */}
          <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>
                Mentor Q&amp;A Bank ({MENTOR_QA.length} Questions Across 7 Categories)
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {QA_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQaCategory(cat)}
                    className={`ctrl-btn ${qaCategory === cat ? 'active' : ''}`}
                    style={{ fontSize: 11.5, padding: '5px 10px', border: '1px solid #262e3d' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 12 }}>
              {filteredQA.map((item) => (
                <div
                  key={item.question}
                  style={{
                    padding: 14,
                    borderRadius: 10,
                    background: '#171d28',
                    border: '1px solid #242d3d',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca6ec' }}>{item.category}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#ffffff' }}>{item.question}</div>
                  <div style={{ fontSize: 12, color: '#9aa3b2' }}>
                    <strong>Testing:</strong> {item.testing}
                  </div>
                  <div style={{ fontSize: 12.5, color: '#e2e6ee', lineHeight: 1.5 }}>{item.answer}</div>
                  <div style={{ fontSize: 12, color: '#a1e8c4' }}>
                    <strong>Evidence:</strong> {item.evidence}
                  </div>
                  <div style={{ fontSize: 12, color: '#cdd2da', paddingTop: 6, borderTop: '1px solid #242d3d' }}>
                    <strong>Follow-up:</strong> {item.followUpQuestion} <ArrowRight size={11} style={{ display: 'inline', verticalAlign: 'middle' }} /> {item.followUpAnswer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
