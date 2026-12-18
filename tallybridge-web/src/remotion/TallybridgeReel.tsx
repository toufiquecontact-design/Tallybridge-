import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BrandId,
  ColorMode,
  CustomBrandConfig,
  evaluateContrast,
  resolveBrandLayer,
  resolveSemanticColors,
  resolveSemanticLayout,
} from '../tokens/engine';

export type TallybridgeReelProps = {
  customConfig: CustomBrandConfig;
} & Record<string, unknown>;

interface SceneSpec {
  brand: BrandId;
  mode: ColorMode;
  title: string;
  subtitle: string;
  amount: string;
  cardholder: string;
}

const SCENE_FRAMES = 90; // 3s per scene @ 30fps -> 15s total (450 frames)

function BrandScene({
  spec,
  customConfig,
}: {
  spec: SceneSpec;
  customConfig: CustomBrandConfig;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const colors = resolveSemanticColors(spec.brand, spec.mode, customConfig);
  const layout = resolveSemanticLayout(spec.brand, 'Mobile', customConfig);
  const brandLayer = resolveBrandLayer(spec.brand, customConfig);
  const checks = evaluateContrast(colors);
  const passCount = checks.filter((c) => c.pass).length;

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.2, 0, 0, 1),
  });

  const exitOpacity = interpolate(frame, [SCENE_FRAMES - 10, SCENE_FRAMES], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.8 },
  });

  const cardTranslateY = interpolate(cardSpring, [0, 1], [28, 0]);
  const infoTranslateX = interpolate(frame, [4, 20], [-20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const headingFont = `'${layout['font/heading']}', 'Inter', sans-serif`;
  const cardRadius = Number(layout['radius/card'] ?? 12);
  const btnRadius = Number(layout['radius/button'] ?? 8);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors['page/bg'],
        color: colors['text/main'],
        fontFamily: "'Inter', sans-serif",
        padding: '44px 52px',
        opacity: enterOpacity * exitOpacity,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 44,
      }}
    >
      {/* Left: Brand Story & Token Spec */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          translate: `${infoTranslateX}px 0px`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            alignSelf: 'flex-start',
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: colors['brand-tint/bg'],
            border: `1px solid ${colors['border/focus']}`,
            color: colors['text/brand'],
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          {spec.brand === 'Custom' ? 'CUSTOM SANDBOX' : spec.brand.toUpperCase()} · {spec.mode.toUpperCase()} MODE
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: headingFont,
            fontSize: 40,
            lineHeight: 1.12,
            fontWeight: 700,
            color: colors['text/main'],
            letterSpacing: '-0.02em',
          }}
        >
          {spec.title}
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: 17,
            lineHeight: 1.45,
            color: colors['text/sub'],
          }}
        >
          {spec.subtitle}
        </p>

        {/* Token Swatch Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
          {[
            { label: 'button/primary-bg', hex: colors['button/primary-bg'] },
            { label: 'text/brand', hex: colors['text/brand'] },
            { label: 'card/bg', hex: colors['card/bg'] },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 12px',
                borderRadius: 10,
                backgroundColor: colors['card/bg'],
                border: `1px solid ${colors['border/light']}`,
                fontSize: 12,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  backgroundColor: item.hex,
                  border: `1px solid ${colors['border/strong']}`,
                }}
              />
              <span style={{ fontWeight: 600 }}>{item.label}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", color: colors['text/hint'] }}>
                {item.hex}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 4,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 13,
            fontWeight: 700,
            color: colors['status/success-text'],
          }}
        >
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              backgroundColor: colors['status/success-bg'],
              border: `1px solid ${colors['status/success-border']}`,
            }}
          >
            WCAG 2.2 AA: {passCount}/{checks.length} PASS
          </span>
          <span style={{ color: colors['text/hint'], fontWeight: 500 }}>
            Heading: {String(brandLayer['brand/heading-font'])} · Radius: {cardRadius}px
          </span>
        </div>
      </div>

      {/* Right: Animated Live Banking Surface */}
      <div
        style={{
          width: 340,
          backgroundColor: colors['card/bg'],
          border: `1px solid ${colors['border/light']}`,
          borderRadius: cardRadius,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          translate: `0px ${cardTranslateY}px`,
          boxShadow: spec.mode === 'Light' ? '0 18px 40px rgba(11,14,20,0.08)' : 'none',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 18,
              fontWeight: 700,
              color: colors['text/main'],
            }}
          >
            {spec.brand === 'Custom' ? customConfig.partnerName || 'Partner' : spec.brand}
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, color: colors['text/hint'] }}>
            Single Codebase
          </span>
        </div>

        <div>
          <div style={{ fontSize: 12, color: colors['text/hint'] }}>Available balance</div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              fontVariantNumeric: 'tabular-nums',
              color: colors['text/main'],
            }}
          >
            {spec.amount}
          </div>
        </div>

        {/* Virtual Card */}
        <div
          style={{
            backgroundColor: colors['bank-card/bg'],
            color: colors['bank-card/text'],
            borderRadius: cardRadius,
            border: `1px solid ${colors['border/dark-card']}`,
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ fontFamily: headingFont, fontSize: 15, fontWeight: 700 }}>
            {spec.brand === 'Custom' ? customConfig.partnerName || 'Partner' : spec.brand}
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, letterSpacing: '0.08em' }}>
            •••• •••• •••• 4821
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 600 }}>
            <span>{spec.cardholder}</span>
            <span>VISA</span>
          </div>
        </div>

        <div
          style={{
            height: 44,
            borderRadius: btnRadius,
            backgroundColor: colors['button/primary-bg'],
            color: colors['button/primary-text'],
            border: `1px solid ${colors['button/primary-border']}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Send money
        </div>

        {/* Locked FCA Notice Strip */}
        <div
          style={{
            backgroundColor: colors['legal/bg'],
            border: `1px solid ${colors['legal/border']}`,
            color: colors['legal/text'],
            borderRadius: 0,
            padding: '8px 10px',
            fontSize: 10,
            lineHeight: 1.35,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <strong>FCA Safeguarding Notice:</strong> Locked 0px radius &amp; Inter body across every partner.
        </div>
      </div>
    </AbsoluteFill>
  );
}

export const TallybridgeReel: React.FC<TallybridgeReelProps> = ({ customConfig }) => {
  const scenes: SceneSpec[] = [
    {
      brand: 'Platform',
      mode: 'Light',
      title: 'Platform Default',
      subtitle: 'Neutral electric blue infrastructure shared across every partner app.',
      amount: '£1,284.50',
      cardholder: 'PRIYANKA SHAH',
    },
    {
      brand: 'Harbourside FC',
      mode: 'Dark',
      title: 'Harbourside FC',
      subtitle: 'Dark-first supporter banking with navy lifted for WCAG AA contrast.',
      amount: '£642.80',
      cardholder: 'JORDAN PATEL',
    },
    {
      brand: 'Unifold',
      mode: 'Light',
      title: 'Unifold Student',
      subtitle: 'Bright #FFD23F brand fill paired with #151A22 ink and derived #856600 links.',
      amount: '€342.80',
      cardholder: 'AISTE PETRAUSKAITE',
    },
    {
      brand: 'Shiftmates',
      mode: 'Light',
      title: 'Shiftmates Union',
      subtitle: 'High-contrast union blue with 48px touch targets and Inter figures.',
      amount: '£1,284.50',
      cardholder: 'CALLUM REID',
    },
    {
      brand: 'Custom',
      mode: 'Light',
      title: customConfig.partnerName || 'Custom Partner',
      subtitle: `Auto-derived from ${customConfig.baseHex} with zero component code changes.`,
      amount: '£1,284.50',
      cardholder: 'PARTNER PILOT',
    },
  ];

  return (
    <AbsoluteFill>
      {scenes.map((scene, idx) => (
        <Sequence
          key={`${scene.brand}-${idx}`}
          from={idx * SCENE_FRAMES}
          durationInFrames={SCENE_FRAMES}
        >
          <BrandScene spec={scene} customConfig={customConfig} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
