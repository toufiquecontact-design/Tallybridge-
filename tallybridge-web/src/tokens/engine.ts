import primitivesRaw from '@tokens/primitives.json';
import brandsRaw from '@tokens/brands.json';
import semanticColorRaw from '@tokens/semantic-color.json';
import semanticLayoutRaw from '@tokens/semantic-layout-type.json';

export interface PrimitiveToken {
  name: string;
  type: string;
  values: { Value: string | number };
}

export interface BrandToken {
  name: string;
  type: string;
  desc?: string;
  values: Record<'Platform' | 'Harbourside FC' | 'Unifold' | 'Shiftmates', string>;
}

export interface SemanticToken {
  name: string;
  type: string;
  desc?: string;
  codeSyntax?: { WEB?: string; ANDROID?: string; iOS?: string };
  values: Record<string, string | number>;
}

export type BrandId = 'Platform' | 'Harbourside FC' | 'Unifold' | 'Shiftmates' | 'Custom';
export type ColorMode = 'Light' | 'Dark';
export type LayoutMode = 'Mobile' | 'Tablet' | 'Desktop';
export type RadiusPreset = 'sharp' | 'soft' | 'round';
export type HeadingFont = 'Inter' | 'Manrope' | 'Space Grotesk';

export interface CustomBrandConfig {
  partnerName: string;
  baseHex: string;
  headingFont: HeadingFont;
  radiusPreset: RadiusPreset;
}

export const PRIMITIVES = primitivesRaw as PrimitiveToken[];
export const BRAND_TOKENS = brandsRaw as BrandToken[];
export const SEMANTIC_COLOR_TOKENS = semanticColorRaw as SemanticToken[];
export const SEMANTIC_LAYOUT_TOKENS = semanticLayoutRaw as SemanticToken[];

export const PRESET_BRANDS: Exclude<BrandId, 'Custom'>[] = [
  'Platform',
  'Harbourside FC',
  'Unifold',
  'Shiftmates',
];

export const BRAND_METADATA: Record<
  Exclude<BrandId, 'Custom'>,
  {
    tagline: string;
    audience: string;
    primaryHex: string;
    font: string;
    radius: string;
    defaultMode: ColorMode;
    currencyDefault: 'GBP' | 'EUR';
  }
> = {
  Platform: {
    tagline: 'Neutral platform default',
    audience: 'Shared Tallybridge core infrastructure',
    primaryHex: '#2B3FD6',
    font: 'Inter',
    radius: 'Soft (8 / 12px)',
    defaultMode: 'Light',
    currencyDefault: 'GBP',
  },
  'Harbourside FC': {
    tagline: 'Championship supporter banking',
    audience: 'Match-day rewards · Dark-first club navy & gold',
    primaryHex: '#0B1F3A',
    font: 'Manrope',
    radius: 'Sharp (4 / 8px)',
    defaultMode: 'Dark',
    currencyDefault: 'GBP',
  },
  Unifold: {
    tagline: 'Student neobank · Dublin & Vilnius',
    audience: 'Aiste · Bill splitting · Auto-derived AA yellow',
    primaryHex: '#FFD23F',
    font: 'Manrope',
    radius: 'Round (16 / 24px)',
    defaultMode: 'Light',
    currencyDefault: 'EUR',
  },
  Shiftmates: {
    tagline: 'Gig-worker union banking · Manchester',
    audience: 'Callum · High-legibility payouts & 200% dynamic type',
    primaryHex: '#1D2B96',
    font: 'Inter',
    radius: 'Soft (8 / 12px)',
    defaultMode: 'Light',
    currencyDefault: 'GBP',
  },
};

const primMap = new Map(PRIMITIVES.map((t) => [t.name, t.values.Value]));
const brandMap = new Map(BRAND_TOKENS.map((t) => [t.name, t.values]));

// ── WCAG Color Math ──────────────────────────────────────────────────────────

export function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return `#${clean.toUpperCase()}`;
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return `#${clean
      .split('')
      .map((c) => c + c)
      .join('')
      .toUpperCase()}`;
  }
  return '#2B3FD6';
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r: r0, g: g0, b: b0 } = hexToRgb(hex);
  const r = r0 / 255;
  const g = g0 / 255;
  const b = b0 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h: number, s: number, l: number): string {
  const hh = ((h % 360) + 360) % 360;
  const ss = Math.max(0, Math.min(100, s)) / 100;
  const ll = Math.max(0, Math.min(100, l)) / 100;
  const a = ss * Math.min(ll, 1 - ll);
  const f = (n: number) => {
    const k = (n + hh / 30) % 12;
    const color = ll - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color);
  };
  return rgbToHex(f(0), f(8), f(4));
}

function linearize(c: number): number {
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * linearize(r / 255) + 0.7152 * linearize(g / 255) + 0.0722 * linearize(b / 255);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = luminance(hexA);
  const l2 = luminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

/**
 * Automatically derives all 19 brand-layer tokens from a single arbitrary partner hex,
 * guaranteeing WCAG 2.2 AA (4.5:1 text / 3.0:1 border) in BOTH Light and Dark modes.
 */
export function deriveCustomBrandTokens(config: CustomBrandConfig): Record<string, string | number> {
  const base = normalizeHex(config.baseHex);
  const { h, s, l } = hexToHsl(base);

  // Light mode button fill uses exact brand color unless mid-tone fails both white & dark ink;
  // choose whichever ink has higher contrast, and nudge fill if neither hits 4.6:1
  let mainLight = base;
  const cWhite = contrastRatio(mainLight, '#FFFFFF');
  const cDark = contrastRatio(mainLight, '#151A22');
  const useWhiteOnLight = cWhite >= cDark;
  const textOnMainLight = useWhiteOnLight ? '#FFFFFF' : '#151A22';

  if (Math.max(cWhite, cDark) < 4.6) {
    let curL = l;
    while (curL > 10 && contrastRatio(hslToHex(h, s, curL), '#FFFFFF') < 4.7) {
      curL -= 2;
    }
    mainLight = hslToHex(h, s, curL);
  }

  const hoverLight = hslToHex(h, s, useWhiteOnLight ? Math.max(8, l - 6) : Math.max(15, l - 8));
  const pressedLight = hslToHex(h, s, useWhiteOnLight ? Math.max(5, l - 12) : Math.max(12, l - 14));

  // Accessible link/border on white card (#FFFFFF) and light canvas (#F4F5F7)
  let safeLinkLight = base;
  let linkL = l;
  while (linkL > 8 && (contrastRatio(safeLinkLight, '#FFFFFF') < 4.7 || contrastRatio(safeLinkLight, '#F4F5F7') < 4.55)) {
    linkL -= 2;
    safeLinkLight = hslToHex(h, Math.min(95, s), linkL);
  }

  let safeBorderLight = base;
  let bL = l;
  while (bL > 8 && contrastRatio(safeBorderLight, '#FFFFFF') < 3.15) {
    bL -= 2;
    safeBorderLight = hslToHex(h, Math.min(95, s), bL);
  }

  // Dark mode primary fill: lightened pastel-saturated accent that passes >= 4.6:1 with #151A22 ink
  // AND >= 3.1:1 border on #151A22 dark card surface
  let mainDark = base;
  let dL = Math.max(l, 58);
  while (dL < 90 && (contrastRatio(hslToHex(h, Math.min(92, s), dL), '#151A22') < 5.0)) {
    dL += 2;
  }
  mainDark = hslToHex(h, Math.min(92, s), dL);
  const hoverDark = hslToHex(h, Math.min(92, s), Math.min(92, dL + 6));
  const pressedDark = hslToHex(h, Math.min(92, s), Math.min(96, dL + 12));

  const softBgLight = hslToHex(h, Math.min(75, Math.max(20, s)), 96);
  const softBgDark = hslToHex(h, Math.min(60, Math.max(25, s)), 15);

  const radiusMap: Record<RadiusPreset, { btn: number; card: number }> = {
    sharp: { btn: 4, card: 8 },
    soft: { btn: 8, card: 12 },
    round: { btn: 16, card: 24 },
  };

  return {
    // Sleek charcoal-black primary fills with partner hue reserved for brand accents, active menu, and links
    'brand/main-light': '#14161D',
    'brand/hover-light': '#232734',
    'brand/pressed-light': '#0B0C10',
    'brand/text-on-main-light': '#FFFFFF',
    'brand/border-light': safeBorderLight,
    'brand/link-light': safeLinkLight,
    'brand/accent-light': safeLinkLight,
    'brand/soft-bg-light': softBgLight,
    'brand/main-dark': '#F4F6FA',
    'brand/hover-dark': '#E2E6F0',
    'brand/pressed-dark': '#CFD6E6',
    'brand/text-on-main-dark': '#14161D',
    'brand/border-dark': mainDark,
    'brand/link-dark': mainDark,
    'brand/accent-dark': mainDark,
    'brand/soft-bg-dark': softBgDark,
    'brand/button-radius': radiusMap[config.radiusPreset].btn,
    'brand/card-radius': radiusMap[config.radiusPreset].card,
    'brand/heading-font': config.headingFont,
  };
}

function resolveRefValue(
  raw: string | number,
  brand: BrandId,
  customDerived?: Record<string, string | number>
): string | number {
  if (typeof raw !== 'string' || !raw.startsWith('{') || !raw.endsWith('}')) return raw;
  const key = raw.slice(1, -1);

  if (customDerived && key in customDerived) {
    return customDerived[key];
  }
  if (brand !== 'Custom' && brandMap.has(key)) {
    const bVal = brandMap.get(key)![brand];
    return resolveRefValue(bVal, brand, customDerived);
  }
  if (primMap.has(key)) {
    return primMap.get(key)!;
  }
  return raw;
}

export function resolveSemanticColors(
  brand: BrandId,
  colorMode: ColorMode,
  customConfig?: CustomBrandConfig
): Record<string, string> {
  const customDerived = brand === 'Custom' && customConfig ? deriveCustomBrandTokens(customConfig) : undefined;
  const out: Record<string, string> = {};
  for (const t of SEMANTIC_COLOR_TOKENS) {
    out[t.name] = String(resolveRefValue(t.values[colorMode], brand, customDerived));
  }
  return out;
}

export function resolveSemanticLayout(
  brand: BrandId,
  layoutMode: LayoutMode,
  customConfig?: CustomBrandConfig
): Record<string, string | number> {
  const customDerived = brand === 'Custom' && customConfig ? deriveCustomBrandTokens(customConfig) : undefined;
  const out: Record<string, string | number> = {};
  for (const t of SEMANTIC_LAYOUT_TOKENS) {
    out[t.name] = resolveRefValue(t.values[layoutMode], brand, customDerived);
  }
  return out;
}

export function resolveBrandLayer(
  brand: BrandId,
  customConfig?: CustomBrandConfig
): Record<string, string | number> {
  if (brand === 'Custom' && customConfig) {
    return deriveCustomBrandTokens(customConfig);
  }
  const preset = brand === 'Custom' ? 'Platform' : brand;
  const out: Record<string, string | number> = {};
  for (const t of BRAND_TOKENS) {
    out[t.name] = resolveRefValue(t.values[preset], preset);
  }
  return out;
}

export function tokenNameToCssVar(name: string): string {
  return `--${name.replace(/\//g, '-')}`;
}

export function buildThemeCssProperties(
  brand: BrandId,
  colorMode: ColorMode,
  layoutMode: LayoutMode,
  dynamicTypePct: number,
  reducedMotion: boolean,
  customConfig?: CustomBrandConfig
): Record<string, string> {
  const colors = resolveSemanticColors(brand, colorMode, customConfig);
  const layout = resolveSemanticLayout(brand, layoutMode, customConfig);
  const scale = dynamicTypePct / 100;
  const props: Record<string, string> = {};

  for (const [k, v] of Object.entries(colors)) {
    props[tokenNameToCssVar(k)] = v;
  }

  for (const [k, v] of Object.entries(layout)) {
    const cssVar = tokenNameToCssVar(k);
    if (typeof v === 'number') {
      if (k.startsWith('text-size/') || k.startsWith('line-height/')) {
        props[cssVar] = `${Math.round(v * scale * 10) / 10}px`;
      } else if (k.startsWith('font-weight/') || k === 'grid/columns') {
        props[cssVar] = `${v}`;
      } else if (k.startsWith('animation/')) {
        props[cssVar] = k === 'animation/money-locked' || reducedMotion ? '0ms' : `${v}ms`;
      } else {
        props[cssVar] = `${v}px`;
      }
    } else {
      props[cssVar] = String(v);
    }
  }

  // Always enforce body font = Inter regardless of partner overrides
  props['--font-body'] = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
  props['--font-heading'] = `'${layout['font/heading']}', 'Inter', sans-serif`;

  if (brand === 'Custom' && customConfig) {
    const { h, s } = hexToHsl(normalizeHex(customConfig.baseHex));
    props['--card-art-tint'] = hslToHex(h, Math.min(88, Math.max(45, s)), 72);
  } else {
    props['--card-art-tint'] = colors['button/primary-bg'];
  }

  return props;
}

export interface ContrastCheckResult {
  fg: string;
  bg: string;
  fgHex: string;
  bgHex: string;
  minRatio: number;
  actualRatio: number;
  pass: boolean;
  label: string;
}

export const CONTRAST_PAIRS: Array<[string, string, number, string]> = [
  ['text/main', 'page/bg', 4.5, 'Main text on page background'],
  ['text/main', 'card/bg', 4.5, 'Main text on card surface'],
  ['text/sub', 'card/bg', 4.5, 'Secondary text on card surface'],
  ['text/hint', 'card/bg', 4.5, 'Hint/caption text on card surface'],
  ['text/brand', 'card/bg', 4.5, 'Brand link text on card surface'],
  ['text/on-dark', 'dark-box/bg', 4.5, 'Inverse text on dark surface'],
  ['button/primary-text', 'button/primary-bg', 4.5, 'Primary button label on fill'],
  ['button/primary-border', 'card/bg', 3.0, 'Primary button accessible border (3:1)'],
  ['button/secondary-text', 'button/secondary-bg', 4.5, 'Secondary button label on fill'],
  ['button/secondary-border', 'card/bg', 3.0, 'Secondary button border on card (3:1)'],
  ['button/danger-text', 'button/danger-bg', 4.5, 'Danger button label on fill'],
  ['border/input', 'card/bg', 3.0, 'Input border on card (3:1)'],
  ['border/focus', 'card/bg', 3.0, 'Focus ring on card (3:1)'],
  ['bank-card/text', 'bank-card/bg', 4.5, 'Text on active virtual debit card'],
  ['bank-card/frozen-text', 'bank-card/frozen-bg', 4.5, 'Text on frozen virtual debit card'],
  ['status/success-text', 'status/success-bg', 4.5, 'Success text on banner'],
  ['status/warning-text', 'status/warning-bg', 4.5, 'Warning text on banner'],
  ['status/error-text', 'status/error-bg', 4.5, 'Error text on banner'],
  ['status/info-text', 'status/info-bg', 4.5, 'Info text on banner'],
  ['legal/text', 'legal/bg', 4.5, 'Locked regulatory notice text on background'],
];

export function evaluateContrast(colors: Record<string, string>): ContrastCheckResult[] {
  return CONTRAST_PAIRS.map(([fg, bg, minRatio, label]) => {
    const fgHex = colors[fg] ?? '#151A22';
    const bgHex = colors[bg] ?? '#FFFFFF';
    const actualRatio = contrastRatio(fgHex, bgHex);
    return {
      fg,
      bg,
      fgHex,
      bgHex,
      minRatio,
      actualRatio,
      pass: actualRatio >= minRatio,
      label,
    };
  });
}

export function resolveAliasChain(
  tokenName: string,
  collection: 'semantic-color' | 'semantic-layout' | 'brand',
  brand: BrandId,
  mode: string,
  customConfig?: CustomBrandConfig
): string[] {
  const customDerived = brand === 'Custom' && customConfig ? deriveCustomBrandTokens(customConfig) : undefined;
  const chain: string[] = [tokenName];
  let current: string | number | undefined;

  if (collection === 'brand') {
    if (customDerived && tokenName in customDerived) {
      return [tokenName, String(customDerived[tokenName])];
    }
    const preset = brand === 'Custom' ? 'Platform' : brand;
    current = brandMap.get(tokenName)?.[preset];
  } else if (collection === 'semantic-color') {
    current = SEMANTIC_COLOR_TOKENS.find((t) => t.name === tokenName)?.values[mode];
  } else {
    current = SEMANTIC_LAYOUT_TOKENS.find((t) => t.name === tokenName)?.values[mode];
  }

  let depth = 0;
  while (typeof current === 'string' && current.startsWith('{') && current.endsWith('}') && depth++ < 5) {
    const ref = current.slice(1, -1);
    chain.push(ref);
    if (customDerived && ref in customDerived) {
      current = customDerived[ref];
    } else if (brand !== 'Custom' && brandMap.has(ref)) {
      current = brandMap.get(ref)![brand];
    } else if (primMap.has(ref)) {
      current = primMap.get(ref)!;
    } else {
      break;
    }
  }
  if (current !== undefined) chain.push(String(current));
  return chain;
}
