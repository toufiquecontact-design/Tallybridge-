import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tokensDir = path.join(__dirname, '..', 'tokens');

export const BRANDS = ['Platform', 'Harbourside FC', 'Unifold', 'Shiftmates'];
export const COLOR_MODES = ['Light', 'Dark'];
export const LAYOUT_MODES = ['Mobile', 'Tablet', 'Desktop'];

export function loadTokenSets() {
  const primitives = JSON.parse(fs.readFileSync(path.join(tokensDir, 'primitives.json'), 'utf8'));
  const brands = JSON.parse(fs.readFileSync(path.join(tokensDir, 'brands.json'), 'utf8'));
  const semanticColor = JSON.parse(fs.readFileSync(path.join(tokensDir, 'semantic-color.json'), 'utf8'));
  const semanticLayout = JSON.parse(fs.readFileSync(path.join(tokensDir, 'semantic-layout-type.json'), 'utf8'));

  return {
    primMap: new Map(primitives.map(t => [t.name, t])),
    brandMap: new Map(brands.map(t => [t.name, t])),
    colorList: semanticColor,
    layoutList: semanticLayout
  };
}

export function resolveRef(val, brandName, primMap, brandMap) {
  if (typeof val !== 'string' || !val.startsWith('{') || !val.endsWith('}')) return val;
  const key = val.slice(1, -1);
  if (brandMap.has(key)) {
    const bVal = brandMap.get(key).values[brandName];
    return resolveRef(bVal, brandName, primMap, brandMap);
  }
  if (primMap.has(key)) {
    return primMap.get(key).values.Value;
  }
  throw new Error(`Unresolved token alias: ${val}`);
}

export function resolveColorsForBrandMode(brandName, colorMode) {
  const { primMap, brandMap, colorList } = loadTokenSets();
  const out = {};
  for (const token of colorList) {
    out[token.name] = {
      value: resolveRef(token.values[colorMode], brandName, primMap, brandMap),
      codeSyntax: token.codeSyntax,
      desc: token.desc
    };
  }
  return out;
}

export function resolveLayoutForBrandMode(brandName, layoutMode) {
  const { primMap, brandMap, layoutList } = loadTokenSets();
  const out = {};
  for (const token of layoutList) {
    out[token.name] = {
      value: resolveRef(token.values[layoutMode], brandName, primMap, brandMap),
      type: token.type,
      codeSyntax: token.codeSyntax,
      desc: token.desc
    };
  }
  return out;
}
