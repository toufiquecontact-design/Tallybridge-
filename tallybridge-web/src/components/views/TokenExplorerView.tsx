import React, { useMemo, useState } from 'react';
import { CheckCircle2, Search, XCircle } from 'lucide-react';
import {
  BRAND_TOKENS,
  BrandId,
  ColorMode,
  CustomBrandConfig,
  evaluateContrast,
  LayoutMode,
  PRESET_BRANDS,
  PRIMITIVES,
  resolveAliasChain,
  resolveBrandLayer,
  resolveSemanticColors,
  resolveSemanticLayout,
  SEMANTIC_COLOR_TOKENS,
  SEMANTIC_LAYOUT_TOKENS,
} from '../../tokens/engine';

interface Props {
  brand: BrandId;
  colorMode: ColorMode;
  layoutMode: LayoutMode;
  customConfig: CustomBrandConfig;
}

export function TokenExplorerView({ brand, colorMode, layoutMode, customConfig }: Props) {
  const [collectionTab, setCollectionTab] = useState<'all' | 'primitives' | 'brands' | 'color' | 'layout' | 'contrast'>(
    'color'
  );
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const resolvedColorsLight = useMemo(
    () => resolveSemanticColors(brand, 'Light', customConfig),
    [brand, customConfig]
  );
  const resolvedColorsDark = useMemo(
    () => resolveSemanticColors(brand, 'Dark', customConfig),
    [brand, customConfig]
  );
  const resolvedLayout = useMemo(
    () => resolveSemanticLayout(brand, layoutMode, customConfig),
    [brand, layoutMode, customConfig]
  );
  const resolvedBrand = useMemo(() => resolveBrandLayer(brand, customConfig), [brand, customConfig]);

  // Full 160-check matrix across all 4 preset brands × Light & Dark
  const fullContrastMatrix = useMemo(() => {
    const out: Array<{
      brand: string;
      mode: ColorMode;
      passed: number;
      total: number;
      minActual: number;
      checks: ReturnType<typeof evaluateContrast>;
    }> = [];
    for (const b of PRESET_BRANDS) {
      for (const m of ['Light', 'Dark'] as ColorMode[]) {
        const colors = resolveSemanticColors(b, m);
        const checks = evaluateContrast(colors);
        out.push({
          brand: b,
          mode: m,
          passed: checks.filter((c) => c.pass).length,
          total: checks.length,
          minActual: Math.min(...checks.map((c) => c.actualRatio)),
          checks,
        });
      }
    }
    return out;
  }, []);

  const totalPassed160 = fullContrastMatrix.reduce((acc, r) => acc + r.passed, 0);
  const totalChecks160 = fullContrastMatrix.reduce((acc, r) => acc + r.total, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="wb-panel" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
        <div>
          <div style={{ fontSize: 12, color: '#9ca6ec', fontWeight: 600 }}>
            7. TOKENS · LIVE SINGLE SOURCE OF TRUTH ({PRIMITIVES.length + BRAND_TOKENS.length + SEMANTIC_COLOR_TOKENS.length + SEMANTIC_LAYOUT_TOKENS.length} VARIABLES)
          </div>
          <h2 style={{ margin: '4px 0', fontSize: 22 }}>
            4-Collection Headless Token Explorer &amp; Multi-Platform Code Syntax
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: '#9aa3b2' }}>
            Loaded directly from <span className="mono">tallybridge-tokens/tokens/*.json</span> matching Figma collections 1–4.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#0b0e14', border: '1px solid #2b3446', borderRadius: 10, padding: '7px 12px' }}>
          <Search size={15} color="#9aa3b2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tokens (e.g. button, bank-card, legal)..."
            style={{ background: 'transparent', border: 0, outline: 0, color: '#ffffff', fontSize: 13, width: 240 }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {[
          { id: 'color', label: `3 · Semantic Color (${SEMANTIC_COLOR_TOKENS.length})` },
          { id: 'layout', label: `4 · Layout & Type (${SEMANTIC_LAYOUT_TOKENS.length})` },
          { id: 'brands', label: `2 · Brand Themes (${BRAND_TOKENS.length} × 4)` },
          { id: 'primitives', label: `1 · Primitives (${PRIMITIVES.length})` },
          { id: 'contrast', label: `WCAG 2.2 AA Matrix (${totalPassed160}/${totalChecks160} PASS)` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            className={`nav-tab-btn ${collectionTab === t.id ? 'active' : ''}`}
            onClick={() => setCollectionTab(t.id as typeof collectionTab)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {collectionTab === 'color' && (
        <div className="wb-panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#9aa3b2', borderBottom: '1px solid #252d3d' }}>
                <th style={{ padding: '10px 8px' }}>Semantic Token</th>
                <th style={{ padding: '10px 8px' }}>Light ({brand})</th>
                <th style={{ padding: '10px 8px' }}>Dark ({brand})</th>
                <th style={{ padding: '10px 8px' }}>Alias Chain ({colorMode})</th>
                <th style={{ padding: '10px 8px' }}>Web / iOS / Android</th>
              </tr>
            </thead>
            <tbody>
              {SEMANTIC_COLOR_TOKENS.filter(
                (t) => !q || t.name.toLowerCase().includes(q) || (t.desc || '').toLowerCase().includes(q)
              ).map((t) => {
                const lHex = resolvedColorsLight[t.name];
                const dHex = resolvedColorsDark[t.name];
                const chain = resolveAliasChain(t.name, 'semantic-color', brand, colorMode, customConfig);
                return (
                  <tr key={t.name} style={{ borderBottom: '1px solid #1b2230' }}>
                    <td style={{ padding: '10px 8px' }}>
                      <div className="mono" style={{ fontWeight: 600, color: '#fafbfc' }}>
                        {t.name}
                      </div>
                      <div style={{ fontSize: 11, color: '#8490a3' }}>{t.desc}</div>
                    </td>
                    <td style={{ padding: '10px 8px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 18, height: 18, borderRadius: 5, background: lHex, border: '1px solid #445066' }} />
                        <span className="mono" style={{ fontSize: 12 }}>{lHex}</span>
                      </span>
                    </td>
                    <td style={{ padding: '10px 8px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 18, height: 18, borderRadius: 5, background: dHex, border: '1px solid #445066' }} />
                        <span className="mono" style={{ fontSize: 12 }}>{dHex}</span>
                      </span>
                    </td>
                    <td className="mono" style={{ padding: '10px 8px', fontSize: 11, color: '#9ca6ec' }}>
                      {chain.join(' → ')}
                    </td>
                    <td className="mono" style={{ padding: '10px 8px', fontSize: 11, color: '#9aa3b2' }}>
                      {t.codeSyntax?.WEB} · {t.codeSyntax?.iOS} · {t.codeSyntax?.ANDROID}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {collectionTab === 'layout' && (
        <div className="wb-panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#9aa3b2', borderBottom: '1px solid #252d3d' }}>
                <th style={{ padding: '10px 8px' }}>Layout &amp; Type Token</th>
                <th style={{ padding: '10px 8px' }}>Resolved ({layoutMode})</th>
                <th style={{ padding: '10px 8px' }}>CSS / iOS / Android</th>
                <th style={{ padding: '10px 8px' }}>Governance</th>
              </tr>
            </thead>
            <tbody>
              {SEMANTIC_LAYOUT_TOKENS.filter((t) => !q || t.name.toLowerCase().includes(q)).map((t) => {
                const isPartnerOverridable = t.name === 'font/heading' || t.name === 'radius/button' || t.name === 'radius/card';
                return (
                  <tr key={t.name} style={{ borderBottom: '1px solid #1b2230' }}>
                    <td className="mono" style={{ padding: '9px 8px', fontWeight: 600 }}>
                      {t.name}
                    </td>
                    <td className="mono" style={{ padding: '9px 8px', color: '#a1e8c4' }}>
                      {String(resolvedLayout[t.name])}
                    </td>
                    <td className="mono" style={{ padding: '9px 8px', fontSize: 11, color: '#9aa3b2' }}>
                      {t.codeSyntax?.WEB} · {t.codeSyntax?.iOS} · {t.codeSyntax?.ANDROID}
                    </td>
                    <td style={{ padding: '9px 8px', fontSize: 12 }}>
                      {isPartnerOverridable ? (
                        <span style={{ color: '#fad38e' }}>Partner slot</span>
                      ) : (
                        <span style={{ color: '#9ca6ec' }}>Platform locked</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {collectionTab === 'brands' && (
        <div className="wb-panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#9aa3b2', borderBottom: '1px solid #252d3d' }}>
                <th style={{ padding: '10px 8px' }}>Brand Slot (19 vars)</th>
                <th style={{ padding: '10px 8px' }}>Platform</th>
                <th style={{ padding: '10px 8px' }}>Harbourside FC</th>
                <th style={{ padding: '10px 8px' }}>Unifold</th>
                <th style={{ padding: '10px 8px' }}>Shiftmates</th>
                {brand === 'Custom' && <th style={{ padding: '10px 8px' }}>Custom Derived</th>}
              </tr>
            </thead>
            <tbody>
              {BRAND_TOKENS.filter((t) => !q || t.name.toLowerCase().includes(q)).map((t) => (
                <tr key={t.name} style={{ borderBottom: '1px solid #1b2230' }}>
                  <td className="mono" style={{ padding: '9px 8px', fontWeight: 600 }}>
                    {t.name}
                  </td>
                  {PRESET_BRANDS.map((pb) => {
                    const resolved = resolveBrandLayer(pb)[t.name];
                    return (
                      <td key={pb} className="mono" style={{ padding: '9px 8px', fontSize: 12 }}>
                        {t.type === 'COLOR' && (
                          <span
                            style={{
                              display: 'inline-block',
                              width: 12,
                              height: 12,
                              borderRadius: 3,
                              background: String(resolved),
                              marginRight: 6,
                              verticalAlign: 'middle',
                              border: '1px solid #445066',
                            }}
                          />
                        )}
                        {String(resolved)}
                      </td>
                    );
                  })}
                  {brand === 'Custom' && (
                    <td className="mono" style={{ padding: '9px 8px', fontSize: 12, color: '#a1e8c4' }}>
                      {String(resolvedBrand[t.name])}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {collectionTab === 'primitives' && (
        <div className="wb-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10 }}>
          {PRIMITIVES.filter((p) => !q || p.name.toLowerCase().includes(q)).map((p) => (
            <div
              key={p.name}
              style={{
                padding: 10,
                borderRadius: 10,
                background: '#171d28',
                border: '1px solid #242d3d',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {p.type === 'COLOR' && (
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    background: String(p.values.Value),
                    border: '1px solid #445066',
                    flexShrink: 0,
                  }}
                />
              )}
              <div style={{ minWidth: 0 }}>
                <div className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</div>
                <div className="mono" style={{ fontSize: 11, color: '#9aa3b2' }}>{String(p.values.Value)}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {collectionTab === 'contrast' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
            {fullContrastMatrix.map((row) => (
              <div key={`${row.brand}-${row.mode}`} className="wb-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>
                    {row.brand} · {row.mode}
                  </strong>
                  <span className={`aa-badge ${row.passed === row.total ? 'pass' : 'fail'}`}>
                    {row.passed}/{row.total}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#9aa3b2', marginTop: 6 }}>
                  Lowest contrast pair: <strong className="mono">{row.minActual.toFixed(2)}:1</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="wb-panel">
            <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>
              Active Theme Pair Breakdown ({brand} · {colorMode})
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 8 }}>
              {evaluateContrast(colorMode === 'Light' ? resolvedColorsLight : resolvedColorsDark).map((c) => (
                <div
                  key={`${c.fg}-${c.bg}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '8px 12px',
                    borderRadius: 8,
                    background: '#171d28',
                    border: '1px solid #242d3d',
                    fontSize: 12,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.label}</div>
                    <div className="mono" style={{ fontSize: 11, color: '#9aa3b2' }}>
                      {c.fg} ({c.fgHex}) on {c.bg} ({c.bgHex})
                    </div>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: c.pass ? '#a1e8c4' : '#f29d97' }}>
                    {c.pass ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {c.actualRatio.toFixed(2)}:1
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
