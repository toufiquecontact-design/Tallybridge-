import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Coins,
  Compass,
  Component,
  LayoutGrid,
  Menu,
  Moon,
  Paintbrush,
  PanelLeftClose,
  PanelLeftOpen,
  Smartphone,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import {
  BRAND_METADATA,
  BrandId,
  buildThemeCssProperties,
  ColorMode,
  CustomBrandConfig,
  evaluateContrast,
  LayoutMode,
  PRESET_BRANDS,
  resolveSemanticColors,
} from './tokens/engine';
import { LOCALES, LocaleCode } from './tokens/locales';
import { MobileAppSimulator } from './components/views/MobileAppSimulator';
import { VisualDesignWallView } from './components/views/VisualDesignWallView';
import { PartnerStudioView } from './components/views/PartnerStudioView';
import { ComponentCatalogView } from './components/views/ComponentCatalogView';
import { TokenExplorerView } from './components/views/TokenExplorerView';
import { GovernanceDocsView } from './components/views/GovernanceDocsView';
import { DesignRationaleView } from './components/views/DesignRationaleView';

type MainTab = 'app' | 'visual' | 'studio' | 'components' | 'tokens' | 'docs' | 'rationale';

function AppleSegmentedControl<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<{ value: T; label: React.ReactNode }>;
  value: T;
  onChange: (next: T) => void;
}) {
  const activeIdx = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );
  const [isSliding, setIsSliding] = useState(false);

  useEffect(() => {
    setIsSliding(true);
    const t = window.setTimeout(() => setIsSliding(false), 480);
    return () => window.clearTimeout(t);
  }, [activeIdx]);

  return (
    <div
      className="apple-seg"
      role="group"
      aria-label={label}
      style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}
    >
      <span
        aria-hidden="true"
        className={`apple-seg-indicator ${isSliding ? 'is-sliding' : ''}`}
        style={{
          width: `calc((100% - 6px) / ${options.length})`,
          transform: `translateX(${activeIdx * 100}%) ${
            isSliding ? 'scaleY(1.14) scaleX(1.04)' : 'scaleY(1) scaleX(1)'
          }`,
        }}
      />
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`apple-seg-btn ${active ? 'active' : ''}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function App() {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initBrand = (params?.get('brand') as BrandId) || 'Unifold';
  const initMode = (params?.get('mode') as ColorMode) || 'Light';
  const initType = Number(params?.get('type')) || 100;
  const initLocale = (params?.get('locale') as LocaleCode) || 'en-GB';
  const initTab = (params?.get('tab') as MainTab) || 'app';

  const [activeTab, setActiveTab] = useState<MainTab>(
    ['app', 'visual', 'studio', 'components', 'tokens', 'docs', 'rationale'].includes(initTab) ? initTab : 'app'
  );
  const [canvasMode, setCanvasMode] = useState<'spotlight' | 'aura' | 'grid'>(() => {
    try {
      const saved = localStorage.getItem('tb_canvas_mode_v1');
      if (saved === 'spotlight' || saved === 'aura' || saved === 'grid') return saved;
    } catch {
      /* ignore storage errors */
    }
    return 'spotlight';
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [brand, setBrand] = useState<BrandId>(
    ['Platform', 'Harbourside FC', 'Unifold', 'Shiftmates', 'Custom'].includes(initBrand)
      ? initBrand
      : 'Unifold'
  );
  const [colorMode, setColorMode] = useState<ColorMode>(
    initMode === 'Dark' ? 'Dark' : 'Light'
  );
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('Mobile');
  const [dynamicTypePct, setDynamicTypePct] = useState<number>(
    [100, 150, 200].includes(initType) ? initType : 100
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      return localStorage.getItem('tb_reduced_motion_v1') === 'true';
    } catch {
      return false;
    }
  });
  const [locale, setLocale] = useState<LocaleCode>(
    ['en-GB', 'lt-LT', 'en-IE'].includes(initLocale) ? initLocale : 'en-GB'
  );

  useEffect(() => {
    const next = new URLSearchParams();
    next.set('tab', activeTab);
    next.set('brand', brand);
    next.set('mode', colorMode);
    next.set('type', String(dynamicTypePct));
    next.set('locale', locale);
    window.history.replaceState(null, '', `?${next.toString()}`);
  }, [activeTab, brand, colorMode, dynamicTypePct, locale]);

  const [customConfig, setCustomConfig] = useState<CustomBrandConfig>(() => {
    try {
      const raw = localStorage.getItem('tb_custom_brand_v1');
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CustomBrandConfig>;
        if (parsed.partnerName && parsed.baseHex && parsed.headingFont && parsed.radiusPreset) {
          return parsed as CustomBrandConfig;
        }
      }
    } catch {
      /* ignore storage errors */
    }
    return {
      partnerName: 'Verve Coral',
      baseHex: '#FF5A5F',
      headingFont: 'Space Grotesk',
      radiusPreset: 'round',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('tb_custom_brand_v1', JSON.stringify(customConfig));
    } catch {
      /* ignore storage errors */
    }
  }, [customConfig]);

  useEffect(() => {
    try {
      localStorage.setItem('tb_canvas_mode_v1', canvasMode);
    } catch {
      /* ignore storage errors */
    }
  }, [canvasMode]);

  useEffect(() => {
    try {
      localStorage.setItem('tb_reduced_motion_v1', String(reducedMotion));
    } catch {
      /* ignore storage errors */
    }
  }, [reducedMotion]);

  function handleSelectBrand(nextBrand: BrandId) {
    setBrand(nextBrand);
    if (nextBrand !== 'Custom') {
      const meta = BRAND_METADATA[nextBrand];
      setColorMode(meta.defaultMode);
      if (nextBrand === 'Unifold') setLocale('en-IE');
      else setLocale('en-GB');
    }
  }

  const themeStyle = useMemo(
    () =>
      buildThemeCssProperties(
        brand,
        colorMode,
        layoutMode,
        dynamicTypePct,
        reducedMotion,
        customConfig
      ) as React.CSSProperties,
    [brand, colorMode, layoutMode, dynamicTypePct, reducedMotion, customConfig]
  );

  const contrastSummary = useMemo(() => {
    const colors = resolveSemanticColors(brand, colorMode, customConfig);
    const results = evaluateContrast(colors);
    const passed = results.filter((r) => r.pass).length;
    return { passed, total: results.length, allPass: passed === results.length };
  }, [brand, colorMode, customConfig]);

  const navItems: Array<{ id: MainTab; label: string; pill: string; Icon: typeof Smartphone }> = [
    { id: 'app', label: 'Live App & Journeys', pill: 'P15', Icon: Smartphone },
    { id: 'visual', label: 'Visual Design Wall', pill: 'P10', Icon: LayoutGrid },
    { id: 'studio', label: 'Partner Studio', pill: 'Hex', Icon: Paintbrush },
    { id: 'components', label: 'Components', pill: '15+6', Icon: Component },
    { id: 'tokens', label: 'Tokens & WCAG', pill: '336', Icon: Coins },
    { id: 'docs', label: 'Governance & Docs', pill: 'P9', Icon: BookOpen },
    { id: 'rationale', label: 'Design Rationale', pill: 'Case', Icon: Compass },
  ];

  const selectTab = (id: MainTab) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const activeNavIdx = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeTab)
  );
  const [navSliding, setNavSliding] = useState(false);
  useEffect(() => {
    setNavSliding(true);
    const t = window.setTimeout(() => setNavSliding(false), 480);
    return () => window.clearTimeout(t);
  }, [activeNavIdx]);

  const allBrands: BrandId[] = [...PRESET_BRANDS, 'Custom'];
  const activeBrandIdx = Math.max(0, allBrands.indexOf(brand));
  const [brandSliding, setBrandSliding] = useState(false);
  useEffect(() => {
    setBrandSliding(true);
    const t = window.setTimeout(() => setBrandSliding(false), 480);
    return () => window.clearTimeout(t);
  }, [activeBrandIdx]);

  const activeCanvasAccent =
    brand === 'Custom' ? customConfig.baseHex : BRAND_METADATA[brand].primaryHex;

  return (
    <div
      className="wb-layout"
      data-canvas={canvasMode}
      style={{ '--canvas-accent': activeCanvasAccent } as React.CSSProperties}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
        e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
      }}
    >
      {/* Slim Mobile Drawer Header (< 960px only) */}
      <div className="wb-mobile-bar">
        <div className="studio-brand-pill">
          <button
            type="button"
            aria-label="Toggle controls sidebar"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="ctrl-btn"
            style={{ padding: 8, minWidth: 40, minHeight: 40, border: '1px solid #262e3d' }}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
          <span style={{ fontWeight: 700, fontSize: 14 }}>Tallybridge Workbench</span>
        </div>
        <span className={`aa-badge ${contrastSummary.allPass ? 'pass' : 'fail'}`}>
          {contrastSummary.allPass ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
          AA {contrastSummary.passed}/{contrastSummary.total}
        </span>
      </div>

      {/* Mobile Horizontal Scrollable Filter & Brand Bar (<= 960px only) */}
      <div className="wb-mobile-filter-strip" aria-label="Mobile quick theme and accessibility filters">
        {(
          [
            { id: 'Platform', label: 'Platform', dot: '#2B3FD6' },
            { id: 'Harbourside FC', label: 'Harbourside', dot: '#0B1F3A' },
            { id: 'Unifold', label: 'Unifold', dot: '#FFD23F' },
            { id: 'Shiftmates', label: 'Shiftmates', dot: '#1D2B96' },
            { id: 'Custom', label: customConfig.partnerName || 'Verve Coral', dot: customConfig.baseHex },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            className={`wb-mobile-chip ${brand === b.id ? 'active' : ''}`}
            onClick={() => handleSelectBrand(b.id)}
          >
            <span className="brand-dot" style={{ background: b.dot }} />
            {b.label}
          </button>
        ))}

        <span className="wb-mobile-chip-sep" aria-hidden="true" />

        <button
          type="button"
          className={`wb-mobile-chip ${colorMode === 'Light' ? 'active' : ''}`}
          onClick={() => setColorMode('Light')}
        >
          <Sun size={12} /> Light
        </button>
        <button
          type="button"
          className={`wb-mobile-chip ${colorMode === 'Dark' ? 'active' : ''}`}
          onClick={() => setColorMode('Dark')}
        >
          <Moon size={12} /> Dark
        </button>

        <span className="wb-mobile-chip-sep" aria-hidden="true" />

        {[100, 150, 200].map((pct) => (
          <button
            key={pct}
            type="button"
            className={`wb-mobile-chip ${dynamicTypePct === pct ? 'active' : ''}`}
            onClick={() => setDynamicTypePct(pct)}
          >
            {pct}%
          </button>
        ))}

        <span className="wb-mobile-chip-sep" aria-hidden="true" />

        {(
          [
            { code: 'en-GB', label: 'EN-GB (£)' },
            { code: 'lt-LT', label: 'LT (€)' },
            { code: 'en-IE', label: 'EN-IE (€)' },
          ] as const
        ).map((loc) => (
          <button
            key={loc.code}
            type="button"
            className={`wb-mobile-chip ${locale === loc.code ? 'active' : ''}`}
            onClick={() => setLocale(loc.code)}
          >
            {loc.label}
          </button>
        ))}
      </div>

      {/* Mobile drawer outside-click backdrop */}
      {mobileMenuOpen && (
        <div
          className="wb-mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar Control Rail */}
      <aside
        className={`wb-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${
          mobileMenuOpen ? 'mobile-open' : ''
        }`}
        aria-label="Design System Navigation & Controls"
      >
        <div className="sb-header">
          {!sidebarCollapsed && (
            <div className="studio-brand-pill">
              <div className="studio-brand-mark">TB</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '-0.01em' }}>
                  Tallybridge
                </div>
                <div style={{ fontSize: 11, color: '#8f99ab' }}>Design System Live</div>
              </div>
            </div>
          )}

          <button
            type="button"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebarCollapsed((c) => !c)}
            className="ctrl-btn sb-collapse-btn"
            style={{ padding: 6, border: '1px solid #242c3b' }}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>
        </div>

        {/* Workspace Navigation (Apple Settings Grouped List + Liquid Glass Slider) */}
        <nav className="sb-section" aria-label="Workspace Views">
          {!sidebarCollapsed && <div className="sb-section-title">Workspace Views</div>}
          <div className={sidebarCollapsed ? 'sb-nav-track' : 'apple-inset-group'}>
            <div className="sb-nav-track">
              {!sidebarCollapsed && (
                <span
                  aria-hidden="true"
                  className={`sb-nav-indicator ${navSliding ? 'is-sliding' : ''}`}
                  style={{
                    height: 35,
                    transform: `translateY(${activeNavIdx * 35}px) ${
                      navSliding ? 'scaleX(1.02) scaleY(1.06)' : 'scaleX(1) scaleY(1)'
                    }`,
                  }}
                />
              )}
              {navItems.map(({ id, label, pill, Icon }) => (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-current={activeTab === id ? 'page' : undefined}
                  onClick={() => selectTab(id)}
                  className={`sb-nav-btn ${activeTab === id ? 'active' : ''}`}
                  style={sidebarCollapsed ? { justifyContent: 'center', padding: '8px 6px' } : undefined}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <span className="apple-icon-badge">
                      <Icon size={13} />
                    </span>
                    {!sidebarCollapsed && (
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {label}
                      </span>
                    )}
                  </span>
                  {!sidebarCollapsed && <span className="sb-pill">{pill}</span>}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {!sidebarCollapsed && (
          <>
            {/* Theme & Brand (Apple Settings Inset Group) */}
            <div className="sb-section">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 8px',
                }}
              >
                <span className="sb-section-title" style={{ padding: 0 }}>
                  Brand &amp; Theme
                </span>
                <span
                  className={`aa-badge ${contrastSummary.allPass ? 'pass' : 'fail'}`}
                  title="Live WCAG 2.2 AA validation across 20 semantic pairs"
                >
                  {contrastSummary.allPass ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  AA {contrastSummary.passed}/{contrastSummary.total}
                </span>
              </div>

              <div className="apple-inset-group">
                <div className="apple-setting-row" style={{ padding: '2px 2px 4px' }}>
                  <div className="sb-nav-track" role="group" aria-label="Brand theme switcher">
                    <span
                      aria-hidden="true"
                      className={`sb-nav-indicator ${brandSliding ? 'is-sliding' : ''}`}
                      style={{
                        height: 30,
                        transform: `translateY(${activeBrandIdx * 30}px) ${
                          brandSliding ? 'scaleX(1.02) scaleY(1.08)' : 'scaleX(1) scaleY(1)'
                        }`,
                      }}
                    />
                    {allBrands.map((b) => {
                      const isCustom = b === 'Custom';
                      const dotColor = isCustom
                        ? customConfig.baseHex
                        : BRAND_METADATA[b].primaryHex;
                      const labelText = isCustom
                        ? `Custom: ${customConfig.partnerName || 'Partner'}`
                        : b;
                      const active = brand === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectBrand(b)}
                          className={`sb-brand-btn ${active ? 'active' : ''}`}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                            <span
                              style={{
                                width: 18,
                                height: 18,
                                borderRadius: 5,
                                background: dotColor,
                                border: '1px solid rgba(255, 255, 255, 0.25)',
                                flexShrink: 0,
                              }}
                            />
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {labelText}
                            </span>
                          </span>
                          <span className="mono" style={{ fontSize: 10, opacity: active ? 0.95 : 0.6 }}>
                            {isCustom ? customConfig.baseHex : BRAND_METADATA[b].primaryHex}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="apple-setting-row">
                  <AppleSegmentedControl
                    label="Color mode"
                    value={colorMode}
                    onChange={setColorMode}
                    options={[
                      {
                        value: 'Light',
                        label: (
                          <>
                            <Sun size={12} /> Light
                          </>
                        ),
                      },
                      {
                        value: 'Dark',
                        label: (
                          <>
                            <Moon size={12} /> Dark
                          </>
                        ),
                      },
                    ]}
                  />
                </div>
              </div>
            </div>

            {/* Accessibility, Locale & Layout (Apple Settings Inset Group) */}
            <div className="sb-section">
              <div className="sb-section-title">Accessibility &amp; Locale</div>
              <div className="apple-inset-group">
                <div className="apple-setting-row">
                  <div style={{ fontSize: 11, color: '#9aa3b4', paddingLeft: 2 }}>
                    Dynamic Type Scale
                  </div>
                  <AppleSegmentedControl
                    label="Dynamic Type Scale"
                    value={dynamicTypePct}
                    onChange={setDynamicTypePct}
                    options={[
                      { value: 100, label: '100%' },
                      { value: 150, label: '150%' },
                      { value: 200, label: '200%' },
                    ]}
                  />
                </div>

                <div className="apple-setting-row">
                  <div style={{ fontSize: 11, color: '#9aa3b4', paddingLeft: 2 }}>
                    Localisation
                  </div>
                  <AppleSegmentedControl
                    label="Locale"
                    value={locale}
                    onChange={setLocale}
                    options={(Object.keys(LOCALES) as LocaleCode[]).map((code) => ({
                      value: code,
                      label: LOCALES[code].label,
                    }))}
                  />
                </div>

                <div className="apple-setting-row">
                  <div style={{ fontSize: 11, color: '#9aa3b4', paddingLeft: 2 }}>
                    Layout Mode
                  </div>
                  <AppleSegmentedControl
                    label="Layout Mode"
                    value={layoutMode}
                    onChange={setLayoutMode}
                    options={(['Mobile', 'Tablet', 'Desktop'] as LayoutMode[]).map((lm) => ({
                      value: lm,
                      label: lm,
                    }))}
                  />
                </div>

                <div className="apple-setting-row-inline">
                  <span style={{ fontSize: 12, color: '#e2e6ee', fontWeight: 500 }}>
                    Reduced motion (0ms)
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reducedMotion}
                    aria-label="Reduced motion (0ms)"
                    onClick={() => setReducedMotion((v) => !v)}
                    className="apple-switch"
                  >
                    <span className="apple-switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </aside>

      {/* Main Content Canvas */}
      <div className="wb-main-wrap">
        <header className="wb-topbar">
          <h1 className="wb-topbar-title">
            {navItems.find((item) => item.id === activeTab)?.label ?? 'Tallybridge'}
          </h1>
          <div className="wb-topbar-meta">
            <div className="ctrl-group" role="group" aria-label="Showcase canvas backdrop" style={{ padding: 2 }}>
              {(
                [
                  { id: 'spotlight', label: 'Spotlight' },
                  { id: 'aura', label: 'Brand Aura' },
                  { id: 'grid', label: 'Grid' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={canvasMode === c.id}
                  onClick={() => setCanvasMode(c.id)}
                  className={`ctrl-btn ${canvasMode === c.id ? 'active' : ''}`}
                  style={{ fontSize: 11, padding: '4px 8px' }}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <span className="sb-pill">{brand === 'Custom' ? customConfig.partnerName || 'Custom' : brand}</span>
            <span className="sb-pill">{colorMode}</span>
            <span className="sb-pill">{dynamicTypePct}% type</span>
            <span className="sb-pill">{locale}</span>
            <span className={`aa-badge ${contrastSummary.allPass ? 'pass' : 'fail'}`}>
              {contrastSummary.allPass ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
              AA {contrastSummary.passed}/{contrastSummary.total}
            </span>
          </div>
        </header>
        <main className="wb-main">
          <div key={activeTab} className="wb-view-stage">
            {activeTab === 'app' && (
            <MobileAppSimulator
              brand={brand}
              colorMode={colorMode}
              layoutMode={layoutMode}
              dynamicTypePct={dynamicTypePct}
              reducedMotion={reducedMotion}
              locale={locale}
              customConfig={customConfig}
              themeStyle={themeStyle}
            />
          )}
          {activeTab === 'visual' && (
            <VisualDesignWallView
              brand={brand}
              colorMode={colorMode}
              layoutMode={layoutMode}
              dynamicTypePct={dynamicTypePct}
              reducedMotion={reducedMotion}
              locale={locale}
              customConfig={customConfig}
              themeStyle={themeStyle}
            />
          )}
          {activeTab === 'studio' && (
            <PartnerStudioView
              customConfig={customConfig}
              onChangeCustom={setCustomConfig}
              onActivateCustomBrand={() => {
                setBrand('Custom');
                setActiveTab('app');
              }}
            />
          )}
          {activeTab === 'components' && (
            <ComponentCatalogView locale={locale} themeStyle={themeStyle} />
          )}
          {activeTab === 'tokens' && (
            <TokenExplorerView
              brand={brand}
              colorMode={colorMode}
              layoutMode={layoutMode}
              customConfig={customConfig}
            />
          )}
          {activeTab === 'docs' && <GovernanceDocsView />}
          {activeTab === 'rationale' && (
            <DesignRationaleView onJumpToTab={(t) => selectTab(t)} />
          )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
