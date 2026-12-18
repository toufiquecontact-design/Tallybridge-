import { BRANDS, COLOR_MODES, resolveColorsForBrandMode } from './lib/resolve.mjs';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16) / 255,
    g: parseInt(clean.slice(2, 4), 16) / 255,
    b: parseInt(clean.slice(4, 6), 16) / 255
  };
}

function linearize(c) {
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

function contrastRatio(hexA, hexB) {
  const l1 = luminance(hexA);
  const l2 = luminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

// Required WCAG 2.2 AA pairs: 4.5:1 for text, 3.0:1 for non-text UI/icons/borders
const CHECKS = [
  ['text/main', 'page/bg', 4.5, 'Main text on page background'],
  ['text/main', 'card/bg', 4.5, 'Main text on card surface'],
  ['text/sub', 'card/bg', 4.5, 'Secondary text on card surface'],
  ['text/hint', 'card/bg', 4.5, 'Hint/caption text on card surface'],
  ['text/brand', 'card/bg', 4.5, 'Brand link text on card surface'],
  ['text/on-dark', 'dark-box/bg', 4.5, 'Inverse text on dark surface'],
  ['button/primary-text', 'button/primary-bg', 4.5, 'Primary button label on fill'],
  ['button/primary-border', 'card/bg', 3.0, 'Primary button accessible border on card (3:1)'],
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
  ['legal/text', 'legal/bg', 4.5, 'Locked regulatory notice text on background']
];

let failures = 0;
let totalChecks = 0;

for (const brand of BRANDS) {
  for (const mode of COLOR_MODES) {
    const colors = resolveColorsForBrandMode(brand, mode);
    for (const [fg, bg, minRatio, label] of CHECKS) {
      totalChecks++;
      const fgHex = colors[fg].value;
      const bgHex = colors[bg].value;
      const ratio = contrastRatio(fgHex, bgHex);
      if (ratio < minRatio) {
        failures++;
        console.error(`FAIL [${brand} · ${mode}] ${label}: ${fg} (${fgHex}) on ${bg} (${bgHex}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`);
      }
    }
  }
}

if (failures > 0) {
  console.error(`\nContrast gate FAILED: ${failures}/${totalChecks} pairs below WCAG 2.2 AA threshold.`);
  process.exit(1);
}

console.log(`WCAG 2.2 AA Contrast Gate PASSED: ${totalChecks}/${totalChecks} checks across all 4 brands × Light & Dark modes.`);
