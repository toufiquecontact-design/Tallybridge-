import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRANDS,
  COLOR_MODES,
  LAYOUT_MODES,
  resolveColorsForBrandMode,
  resolveLayoutForBrandMode
} from './lib/resolve.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function cssVarName(codeSyntaxWeb, fallbackName) {
  if (codeSyntaxWeb && codeSyntaxWeb.startsWith('var(') && codeSyntaxWeb.endsWith(')')) {
    return codeSyntaxWeb.slice(4, -1);
  }
  return `--${slugify(fallbackName)}`;
}

function androidName(name) {
  return name.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase();
}

function swiftProp(name) {
  return name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part, idx) => (idx === 0 ? part.toLowerCase() : part[0].toUpperCase() + part.slice(1)))
    .join('');
}

// 1. Build CSS per brand (Light default, Dark via [data-theme="dark"], plus Mobile/Tablet/Desktop layout)
const cssDir = path.join(distDir, 'css');
fs.mkdirSync(cssDir, { recursive: true });

for (const brand of BRANDS) {
  const light = resolveColorsForBrandMode(brand, 'Light');
  const dark = resolveColorsForBrandMode(brand, 'Dark');
  const mobile = resolveLayoutForBrandMode(brand, 'Mobile');
  const tablet = resolveLayoutForBrandMode(brand, 'Tablet');
  const desktop = resolveLayoutForBrandMode(brand, 'Desktop');

  const lines = [];
  lines.push(`/* Generated from Figma TLyQ0ddQEdzSSxkWu8K4cJ — Brand: ${brand} */`);
  lines.push(':root {');
  for (const [name, info] of Object.entries(light)) {
    lines.push(`  ${cssVarName(info.codeSyntax?.WEB, name)}: ${info.value};`);
  }
  for (const [name, info] of Object.entries(mobile)) {
    const val = typeof info.value === 'number' && !name.startsWith('font-weight') && !name.startsWith('grid/columns')
      ? (name.startsWith('animation/') && !name.includes('curve') ? `${info.value}ms` : `${info.value}px`)
      : info.value;
    lines.push(`  ${cssVarName(info.codeSyntax?.WEB, name)}: ${val};`);
  }
  lines.push('}\n');

  lines.push('[data-theme="dark"] {');
  for (const [name, info] of Object.entries(dark)) {
    lines.push(`  ${cssVarName(info.codeSyntax?.WEB, name)}: ${info.value};`);
  }
  lines.push('}\n');

  for (const [bp, minWidth, set] of [['Tablet', 600, tablet], ['Desktop', 1024, desktop]]) {
    lines.push(`@media (min-width: ${minWidth}px) {`);
    lines.push('  :root {');
    for (const [name, info] of Object.entries(set)) {
      if (JSON.stringify(info.value) === JSON.stringify(mobile[name].value)) continue;
      const val = typeof info.value === 'number' && !name.startsWith('font-weight') && !name.startsWith('grid/columns')
        ? `${info.value}px`
        : info.value;
      lines.push(`    ${cssVarName(info.codeSyntax?.WEB, name)}: ${val};`);
    }
    lines.push('  }');
    lines.push(`} /* ${bp} */\n`);
  }

  fs.writeFileSync(path.join(cssDir, `${slugify(brand)}.css`), lines.join('\n'));
}

// 2. Build Android XML resources per brand × mode
const androidDir = path.join(distDir, 'android');
fs.mkdirSync(androidDir, { recursive: true });

for (const brand of BRANDS) {
  for (const mode of COLOR_MODES) {
    const colors = resolveColorsForBrandMode(brand, mode);
    const folder = path.join(androidDir, `values-${slugify(brand)}-${mode.toLowerCase()}`);
    fs.mkdirSync(folder, { recursive: true });
    const xml = [
      '<?xml version="1.0" encoding="utf-8"?>',
      `<!-- Generated from Figma — ${brand} (${mode}) -->`,
      '<resources>'
    ];
    for (const [name, info] of Object.entries(colors)) {
      xml.push(`  <color name="${androidName(name)}">${info.value}</color>`);
    }
    xml.push('</resources>\n');
    fs.writeFileSync(path.join(folder, 'colors.xml'), xml.join('\n'));
  }
}

// Shared Android dimens (Mobile baseline)
const mobileDimens = resolveLayoutForBrandMode('Platform', 'Mobile');
const dimXml = [
  '<?xml version="1.0" encoding="utf-8"?>',
  '<!-- Shared platform spacing, sizing & touch-target ergonomics -->',
  '<resources>'
];
for (const [name, info] of Object.entries(mobileDimens)) {
  if (info.type === 'FLOAT' && !name.startsWith('font-weight') && !name.startsWith('grid/columns') && !name.startsWith('animation/')) {
    const unit = name.startsWith('text-size') || name.startsWith('line-height') ? 'sp' : 'dp';
    dimXml.push(`  <dimen name="${androidName(name)}">${info.value}${unit}</dimen>`);
  }
}
dimXml.push('</resources>\n');
fs.writeFileSync(path.join(androidDir, 'dimens.xml'), dimXml.join('\n'));

// 3. Build iOS Swift tokens
const iosDir = path.join(distDir, 'ios');
fs.mkdirSync(iosDir, { recursive: true });

const swift = [
  '// Generated from Figma TLyQ0ddQEdzSSxkWu8K4cJ — Tallybridge Brief F3',
  'import Foundation',
  '',
  'public enum TallybridgeBrand: String, CaseIterable {'
];
for (const brand of BRANDS) {
  swift.push(`    case ${swiftProp(brand)} = "${brand}"`);
}
swift.push('}\n');
swift.push('public struct TallybridgeThemeTokens {');
for (const brand of BRANDS) {
  const light = resolveColorsForBrandMode(brand, 'Light');
  const dark = resolveColorsForBrandMode(brand, 'Dark');
  const layout = resolveLayoutForBrandMode(brand, 'Mobile');
  swift.push(`    public enum ${swiftProp(brand).replace(/^[a-z]/, c => c.toUpperCase())} {`);
  swift.push(`        public static let headingFont = "${layout['font/heading'].value}"`);
  swift.push(`        public static let controlRadius: Double = ${layout['radius/button'].value}`);
  swift.push(`        public static let containerRadius: Double = ${layout['radius/card'].value}`);
  swift.push(`        public static let lightPrimaryBg = "${light['button/primary-bg'].value}"`);
  swift.push(`        public static let lightPrimaryText = "${light['button/primary-text'].value}"`);
  swift.push(`        public static let lightPrimaryBorder = "${light['button/primary-border'].value}"`);
  swift.push(`        public static let lightBrandText = "${light['text/brand'].value}"`);
  swift.push(`        public static let darkPrimaryBg = "${dark['button/primary-bg'].value}"`);
  swift.push(`        public static let darkPrimaryText = "${dark['button/primary-text'].value}"`);
  swift.push(`        public static let darkBrandText = "${dark['text/brand'].value}"`);
  swift.push('    }');
}
swift.push('}\n');
fs.writeFileSync(path.join(iosDir, 'TallybridgeTokens.swift'), swift.join('\n'));

console.log(`Built CSS (${BRANDS.length} files), Android XML (${BRANDS.length * COLOR_MODES.length} color files + dimens.xml), and iOS Swift (TallybridgeTokens.swift) in dist/.`);
