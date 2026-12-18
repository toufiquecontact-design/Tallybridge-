# Tallybridge Design Token Pipeline (Brief F3)

Multi-brand, multi-mode token pipeline exported from Figma (`TLyQ0ddQEdzSSxkWu8K4cJ`), compiling **`1 · Primitives` → `2 · Brand Themes` → `3 · Semantic · Color` & `4 · Semantic · Layout & Type`** into Web CSS, Android XML, and iOS Swift with an automated WCAG 2.2 AA contrast gate.

## Commands

```bash
npm run check:contrast   # Fails non-zero if any brand × mode pair fails WCAG 2.2 AA
npm run build            # Runs contrast gate, then compiles CSS, Android XML, and Swift
```

## Outputs

- `dist/css/{platform,harbourside-fc,unifold,shiftmates}.css`
- `dist/android/values-{brand}-{light,dark}/colors.xml` + `dist/android/dimens.xml`
- `dist/ios/TallybridgeTokens.swift`
