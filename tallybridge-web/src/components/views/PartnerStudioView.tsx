import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import { Check, CheckCircle2, Copy, Download, Film, ShieldAlert, Wand2 } from 'lucide-react';
import { TallybridgeReel } from '../../remotion/TallybridgeReel';
import {
  buildThemeCssProperties,
  ColorMode,
  contrastRatio,
  CustomBrandConfig,
  deriveCustomBrandTokens,
  evaluateContrast,
  HeadingFont,
  normalizeHex,
  RadiusPreset,
  resolveSemanticColors,
} from '../../tokens/engine';
import {
  DSAlert,
  DSButton,
  DSCard,
  DSPayeeTransferForm,
  DSRegulatoryNoticeBlock,
  DSTransactionRow,
  DSVirtualDebitCard,
  resolveBrandCardArtwork,
} from '../ds/DesignSystemComponents';

interface Props {
  customConfig: CustomBrandConfig;
  onChangeCustom: (next: CustomBrandConfig) => void;
  onActivateCustomBrand: () => void;
}

const PRESETS: Array<{ label: string; hex: string; font: HeadingFont; radius: RadiusPreset }> = [
  { label: 'Unifold Yellow (Raw Fail Test)', hex: '#FFD23F', font: 'Manrope', radius: 'round' },
  { label: 'Harbourside Navy (Dark-First)', hex: '#0B1F3A', font: 'Manrope', radius: 'sharp' },
  { label: 'Verve Coral (Mid-Tone Test)', hex: '#FF5A5F', font: 'Space Grotesk', radius: 'round' },
  { label: 'Emerald Coop (Union Green)', hex: '#10B981', font: 'Inter', radius: 'soft' },
  { label: 'Obsidian Neo (Near-Black)', hex: '#090D16', font: 'Space Grotesk', radius: 'sharp' },
];

export function PartnerStudioView({
  customConfig,
  onChangeCustom,
  onActivateCustomBrand,
}: Props) {
  const [previewMode, setPreviewMode] = useState<ColorMode>('Light');
  const [approved, setApproved] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const normalized = normalizeHex(customConfig.baseHex);
  const rawVsWhite = contrastRatio(normalized, '#FFFFFF');
  const rawVsDark = contrastRatio(normalized, '#151A22');
  const rawTextFailsWhite = rawVsWhite < 4.5;

  const derived = useMemo(() => deriveCustomBrandTokens(customConfig), [customConfig]);
  const semanticColors = useMemo(
    () => resolveSemanticColors('Custom', previewMode, customConfig),
    [previewMode, customConfig]
  );
  const checks = useMemo(() => evaluateContrast(semanticColors), [semanticColors]);
  const passCount = checks.filter((c) => c.pass).length;
  const previewCss = useMemo(
    () => buildThemeCssProperties('Custom', previewMode, 'Mobile', 100, false, customConfig) as React.CSSProperties,
    [previewMode, customConfig]
  );

  const [copiedAudit, setCopiedAudit] = useState(false);

  function handleCopyAuditSummary() {
    const lines = [
      `# ${customConfig.partnerName || 'Custom'} — WCAG 2.2 AA Audit Summary`,
      `- Mode: ${previewMode} | Base Hex: ${normalized}`,
      `- Raw vs White: ${rawVsWhite.toFixed(2)}:1 | Raw vs Ink: ${rawVsDark.toFixed(2)}:1`,
      `- Derived Safe Link: ${derived.safeLinkHex} | Approval Gate: ${passCount}/${checks.length} PASS`,
    ].join('\n');
    navigator.clipboard?.writeText(lines);
    setCopiedAudit(true);
    window.setTimeout(() => setCopiedAudit(false), 2000);
  }

  function handleDownloadJson() {
    const payload = {
      partner: customConfig.partnerName,
      generatedAt: new Date().toISOString(),
      wcagGate: `${passCount}/${checks.length} PASS`,
      brandTokens: derived,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${customConfig.partnerName.toLowerCase().replace(/\s+/g, '-')}-brand-tokens.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="wb-panel" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div>
          <div style={{ fontSize: 12, color: '#9ca6ec', fontWeight: 600 }}>
            PARTNER STUDIO · PRIYANKA&apos;S ONBOARDING WORKFLOW (10 WEEKS → &lt; 2 WEEKS)
          </div>
          <h2 style={{ margin: '4px 0', fontSize: 22 }}>
            Test any partner hex with Light and Dark contrast checks
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: '#9aa3b2' }}>
            Enter a failing bright yellow (#FFD23F) or near-black (#090D16) color. The token engine checks contrast and derives passing links, borders, and Dark-mode button fills.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="ctrl-btn active" onClick={onActivateCustomBrand}>
            <Wand2 size={14} /> Preview in Phone Simulator
          </button>
          <button
            type="button"
            className="ctrl-btn"
            style={{ border: '1px solid #333b49' }}
            onClick={handleDownloadJson}
          >
            <Download size={14} /> Export Token JSON
          </button>
          <button
            type="button"
            className="ctrl-btn"
            style={{ border: '1px solid #333b49' }}
            onClick={handleCopyAuditSummary}
          >
            {copiedAudit ? 'Copied Audit ✓' : 'Copy Audit Summary'}
          </button>
        </div>
      </div>

      <div className="wb-grid-2">
        {/* Partner Brand Kit Input & Auto-Derivation */}
        <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>Partner Brand Kit</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, color: '#9aa3b2' }}>Partner Name</label>
            <input
              value={customConfig.partnerName}
              onChange={(e) => onChangeCustom({ ...customConfig, partnerName: e.target.value })}
              style={{
                padding: '9px 12px',
                borderRadius: 8,
                background: '#0b0e14',
                border: '1px solid #2e3748',
                color: '#ffffff',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, color: '#9aa3b2' }}>Supplied Brand Hex</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <input
                type="color"
                value={normalized}
                onChange={(e) => onChangeCustom({ ...customConfig, baseHex: e.target.value.toUpperCase() })}
                style={{ width: 46, height: 38, borderRadius: 8, border: 0, background: 'transparent', cursor: 'pointer' }}
              />
              <input
                className="mono"
                value={customConfig.baseHex}
                onChange={(e) => onChangeCustom({ ...customConfig, baseHex: e.target.value })}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: '#0b0e14',
                  border: '1px solid #2e3748',
                  color: '#ffffff',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() =>
                  onChangeCustom({
                    ...customConfig,
                    partnerName: p.label.split(' (')[0],
                    baseHex: p.hex,
                    headingFont: p.font,
                    radiusPreset: p.radius,
                  })
                }
                className="ctrl-btn"
                style={{ border: '1px solid #293244', fontSize: 11 }}
              >
                <span className="brand-dot" style={{ background: p.hex }} />
                {p.label.split(' (')[0]}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ fontSize: 12, color: '#9aa3b2', display: 'block', marginBottom: 5 }}>
                Heading Font (1 slot)
              </label>
              <select
                value={customConfig.headingFont}
                onChange={(e) =>
                  onChangeCustom({ ...customConfig, headingFont: e.target.value as HeadingFont })
                }
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: '#0b0e14',
                  border: '1px solid #2e3748',
                  color: '#ffffff',
                }}
              >
                <option value="Inter">Inter</option>
                <option value="Manrope">Manrope</option>
                <option value="Space Grotesk">Space Grotesk</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#9aa3b2', display: 'block', marginBottom: 5 }}>
                Radius Preset
              </label>
              <select
                value={customConfig.radiusPreset}
                onChange={(e) =>
                  onChangeCustom({ ...customConfig, radiusPreset: e.target.value as RadiusPreset })
                }
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: '#0b0e14',
                  border: '1px solid #2e3748',
                  color: '#ffffff',
                }}
              >
                <option value="sharp">Sharp (4/8px)</option>
                <option value="soft">Soft (8/12px)</option>
                <option value="round">Round (16/24px)</option>
              </select>
            </div>
          </div>

          {/* Contrast Diagnosis Box */}
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: rawTextFailsWhite ? '#311a08' : '#102d20',
              border: `1px solid ${rawTextFailsWhite ? '#ab6f07' : '#248f59'}`,
              fontSize: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
              {rawTextFailsWhite ? <ShieldAlert size={15} color="#f5a519" /> : <CheckCircle2 size={15} color="#3fcf87" />}
              Raw Hex Contrast Audit ({normalized})
            </div>
            <div style={{ marginTop: 6, color: '#d0d6e0', lineHeight: 1.5 }}>
              • vs White (#FFFFFF): <strong>{rawVsWhite.toFixed(2)}:1</strong> {rawTextFailsWhite ? '(Fails 4.5:1 text)' : '(Passes 4.5:1)'}
              <br />• vs Ink (#151A22): <strong>{rawVsDark.toFixed(2)}:1</strong>
              <br />• Auto-derived safe link: <strong className="mono">{String(derived['brand/link-light'])}</strong>
              <br />• Auto-derived dark accent: <strong className="mono">{String(derived['brand/main-dark'])}</strong>
            </div>
          </div>

          {/* 03 Release Sign-off */}
          <div style={{ borderTop: '1px solid #232b3a', paddingTop: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
              Release Approval Gate
            </div>
            <div style={{ fontSize: 12, color: '#a1e8c4', marginBottom: 10 }}>
              WCAG 2.2 AA Automated Check: {passCount}/{checks.length} pairs passed in {previewMode} mode
            </div>
            <button
              type="button"
              className="ctrl-btn active"
              style={{ width: '100%', justifyContent: 'center', padding: '10px 14px' }}
              onClick={() => setApproved(true)}
            >
              {approved ? '✓ Partner Package Signed Off (Single Codebase Ready)' : 'Approve & Publish Partner Theme'}
            </button>
          </div>
        </div>

        {/* Right: Step 02 Six Shared Surfaces Preview */}
        <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>
                Validate &amp; Preview ({customConfig.partnerName} · 6 shared surfaces)
              </div>
              <div style={{ fontSize: 12, color: '#9aa3b2' }}>
                Body & figures stay locked on Inter · Security & FCA regulatory blocks never inherit partner tint
              </div>
            </div>
            <div className="ctrl-group">
              {(['Light', 'Dark'] as ColorMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPreviewMode(m)}
                  className={`ctrl-btn ${previewMode === m ? 'active' : ''}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div
            className="tb-themed"
            style={{
              ...previewCss,
              borderRadius: 14,
              padding: 16,
              border: '1px solid var(--border-light)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 14,
              overflow: 'hidden',
            }}
          >
            {/* Surface 1: Home */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-brand)' }}>Home</div>
              <div className="tb-heading tabular" style={{ fontSize: 24, fontWeight: 700 }}>
                £1,284.50
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Body text & figures locked on Inter</div>
              <DSButton size="sm" fullWidth>
                Send money
              </DSButton>
            </DSCard>

            {/* Surface 2: Virtual Card */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-brand)' }}>Cards</div>
              <DSVirtualDebitCard
                partnerName={customConfig.partnerName || 'Partner'}
                cardholderName="PRIYANKA SHAH"
                state="active"
                backgroundImage={resolveBrandCardArtwork('Platform', previewMode)}
                lightSurface={previewMode === 'Light'}
              />
            </DSCard>

            {/* Surface 3: Freeze Safety */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-brand)' }}>Freeze Safety</div>
              <DSAlert
                tone="info"
                title="Biometric lock ready"
                body="Confirm freeze in 1 tap with zero custom motion."
              />
              <DSButton variant="destructive" size="sm" fullWidth>
                Freeze card
              </DSButton>
            </DSCard>

            {/* Surface 4: Activity */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-brand)' }}>Activity</div>
              <DSTransactionRow
                tx={{
                  id: 'p1',
                  merchant: 'Deliveroo Payout',
                  category: 'Gig payout',
                  timestamp: '09:41',
                  amount: 186.5,
                  status: 'settled',
                }}
                locale="en-GB"
              />
              <DSTransactionRow
                tx={{
                  id: 'p2',
                  merchant: 'Tesco Express',
                  category: 'Groceries',
                  timestamp: 'Pending',
                  amount: -24.8,
                  status: 'pending',
                }}
                locale="en-GB"
              />
            </DSCard>

            {/* Surface 5: Payments */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-brand)', paddingLeft: 4 }}>
                Payments
              </div>
              <DSPayeeTransferForm locale="en-GB" onSubmit={() => {}} />
            </div>

            {/* Surface 6: Locked FCA Protection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <DSCard>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-brand)', marginBottom: 6 }}>
                  Locked Regulatory Surface
                </div>
                <DSRegulatoryNoticeBlock locale="en-GB" />
              </DSCard>
            </div>
          </div>
        </div>
      </div>

      {/* Remotion Multi-Brand Release Reel Player */}
      <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Film size={16} color="#9ca6ec" />
              15-Second Multi-Brand Walkthrough ({customConfig.partnerName || 'Custom'} Included Live)
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2' }}>
              Cycles through Platform, Harbourside FC (Dark), Unifold, Shiftmates, and your custom brand config using live token values.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="sb-pill">960×540 · 30fps · 450 frames</span>
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => {
                const payload = JSON.stringify({ customConfig }, null, 2);
                const blob = new Blob([payload], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'tallybridge-reel-props.json';
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              <Download size={13} /> Props JSON
            </button>
            <button
              type="button"
              className="ctrl-btn active"
              onClick={() => {
                const cmd = 'npx remotion render src/remotion/index.ts TallybridgeReel out/tallybridge-reel.mp4 --props=./tallybridge-reel-props.json';
                navigator.clipboard?.writeText(cmd);
                setCopiedCmd(true);
                window.setTimeout(() => setCopiedCmd(false), 1800);
              }}
            >
              {copiedCmd ? <Check size={13} /> : <Copy size={13} />}
              {copiedCmd ? 'Copied CLI Command' : 'Copy MP4 Render Command'}
            </button>
          </div>
        </div>

        <div
          style={{
            borderRadius: 12,
            overflow: 'hidden',
            border: '1px solid #262e3d',
            background: '#0b0e14',
            maxWidth: 960,
            width: '100%',
            margin: '0 auto',
          }}
        >
          <Player
            component={TallybridgeReel}
            inputProps={{ customConfig }}
            durationInFrames={450}
            compositionWidth={960}
            compositionHeight={540}
            fps={30}
            initialFrame={15}
            controls
            loop
            style={{ width: '100%', aspectRatio: '16 / 9' }}
          />
        </div>
      </div>
    </div>
  );
}
