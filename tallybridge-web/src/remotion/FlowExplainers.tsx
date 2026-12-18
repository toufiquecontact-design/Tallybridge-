import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface CursorKeyframe {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

function interpolateCursor(
  frame: number,
  keys: CursorKeyframe[],
): { x: number; y: number; clickProgress: number } {
  if (!keys.length) return { x: 480, y: 270, clickProgress: 0 };
  if (frame <= keys[0].frame) return { x: keys[0].x, y: keys[0].y, clickProgress: 0 };
  const last = keys[keys.length - 1];
  if (frame >= last.frame) {
    const dt = frame - last.frame;
    return {
      x: last.x,
      y: last.y,
      clickProgress: last.click && dt < 18 ? dt / 18 : 0,
    };
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = (frame - a.frame) / Math.max(1, b.frame - a.frame);
      const ease = t * t * (3 - 2 * t);
      const dt = frame - a.frame;
      return {
        x: a.x + (b.x - a.x) * ease,
        y: a.y + (b.y - a.y) * ease,
        clickProgress: a.click && dt < 18 ? dt / 18 : 0,
      };
    }
  }
  return { x: last.x, y: last.y, clickProgress: 0 };
}

function CursorOverlay({ x, y, clickProgress }: { x: number; y: number; clickProgress: number }) {
  const rippleScale = interpolate(clickProgress, [0, 1], [0.4, 2.6]);
  const rippleOpacity = clickProgress > 0 ? interpolate(clickProgress, [0, 1], [0.85, 0]) : 0;
  const tapScale = clickProgress > 0 && clickProgress < 0.35 ? 0.86 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 50,
        transform: `translate(-4px, -4px) scale(${tapScale})`,
      }}
    >
      {rippleOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -14,
            top: -14,
            width: 34,
            height: 34,
            borderRadius: 999,
            border: '2.5px solid #FFD23F',
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 3L19 11L12.5 13L10 19.5L5 3Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function WhyWhatHowBar({
  frame,
  why,
  what,
  how,
}: {
  frame: number;
  why: string;
  what: string;
  how: string;
}) {
  const active = frame < 80 ? 'WHY' : frame < 160 ? 'WHAT' : 'HOW';
  const text = active === 'WHY' ? why : active === 'WHAT' ? what : how;
  const badgeColor =
    active === 'WHY' ? '#F59E0B' : active === 'WHAT' ? '#38BDF8' : '#34D399';

  return (
    <div
      style={{
        position: 'absolute',
        left: 24,
        right: 24,
        top: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 14px',
        borderRadius: 12,
        background: 'rgba(11, 15, 25, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        backdropFilter: 'blur(12px)',
        zIndex: 40,
      }}
    >
      <span
        style={{
          padding: '4px 10px',
          borderRadius: 999,
          background: badgeColor,
          color: '#0B0F19',
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: '0.06em',
          flexShrink: 0,
        }}
      >
        {active}
      </span>
      <span style={{ fontSize: 13.5, fontWeight: 500, color: '#F1F5F9', lineHeight: 1.35 }}>
        {text}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* FLOW 1: Brand Switching + 85% Home Warp Carousel + Liquid Glass Dock       */
/* -------------------------------------------------------------------------- */
export const Flow1BrandWarp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cursor = interpolateCursor(frame, [
    { frame: 0, x: 140, y: 120 },
    { frame: 36, x: 130, y: 245, click: true }, // Click Shiftmates
    { frame: 108, x: 480, y: 255, click: true }, // Click Warp Card
    { frame: 178, x: 432, y: 428, click: true }, // Click Cards in Liquid Glass dock
    { frame: 240, x: 432, y: 428 },
  ]);

  // Smooth click-zoom camera: zooms toward sidebar on Shiftmates click, then zooms onto Phone
  const zoomToSidebar =
    frame >= 32 && frame < 95
      ? interpolate(frame, [32, 48, 82, 95], [1, 1.48, 1.48, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;
  const zoomToPhone =
    frame >= 104 && frame < 210
      ? interpolate(frame, [104, 124, 192, 210], [1, 1.34, 1.34, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;
  const camScale = Math.max(zoomToSidebar, zoomToPhone);
  const camX = frame >= 32 && frame < 95 ? interpolate(frame, [32, 48, 82, 95], [0, 210, 210, 0]) : 0;
  const camY = frame >= 104 && frame < 210 ? interpolate(frame, [104, 124, 192, 210], [0, -18, -18, 0]) : 0;

  const isShiftmates = frame >= 44;
  const brandHex = isShiftmates ? '#1D2B96' : '#FFD23F';
  const brandName = isShiftmates ? 'Shiftmates' : 'Unifold';
  const cardTextColor = isShiftmates ? '#FFFFFF' : '#111827';
  const activeTab = frame >= 186 ? 'Cards' : 'Home';
  const cardSwipe = spring({ frame: Math.max(0, frame - 115), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ background: '#0B0F17', fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden' }}>
      <Audio src={staticFile('audio/flow-1.m4a')} />
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          paddingTop: 54,
          paddingBottom: 14,
        }}
      >
        {/* Left Brand Switcher */}
        <div
          style={{
            width: 220,
            padding: 16,
            borderRadius: 18,
            background: '#131823',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.06em' }}>
            BRAND & THEME (336 TOKENS)
          </div>
          {[
            ['Unifold', '#FFD23F', !isShiftmates],
            ['Shiftmates', '#1D2B96', isShiftmates],
            ['Verve Coral', '#FF5A5F', false],
          ].map(([name, hex, active]) => (
            <div
              key={String(name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 12px',
                borderRadius: 10,
                background: active ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)',
                border: active ? `1.5px solid ${hex}` : '1px solid rgba(255,255,255,0.07)',
                color: '#F8FAFC',
                fontSize: 12.5,
                fontWeight: active ? 700 : 500,
              }}
            >
              <span>{String(name)}</span>
              <span style={{ width: 10, height: 10, borderRadius: 99, background: String(hex) }} />
            </div>
          ))}
        </div>

        {/* 360x800 Scaled iPhone Screen */}
        <div
          style={{
            width: 256,
            height: 416,
            borderRadius: 30,
            background: '#F8FAFC',
            border: '6px solid #1E293B',
            padding: '16px 12px 10px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>Available balance</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>
              {isShiftmates ? '£1,284.50' : '€1,284.50'}
            </div>
          </div>

          {/* 85% Width Warp Card + 16px Gap */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
            <div
              style={{
                width: 204,
                height: 118,
                borderRadius: 14,
                background: `linear-gradient(135deg, ${brandHex}, #0F172A)`,
                color: cardTextColor,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `translateX(${interpolate(cardSwipe, [0, 1], [0, -14])}px) rotateY(${interpolate(cardSwipe, [0, 1], [0, -8])}deg)`,
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 800 }}>
                <span>{brandName.toUpperCase()}</span>
                <span>VISA</span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>
                Everyday Debit · •••• {isShiftmates ? '4821' : '8160'}
              </div>
            </div>
            <div
              style={{
                width: 28,
                height: 108,
                borderRadius: 10,
                background: brandHex,
                opacity: 0.45,
                flexShrink: 0,
              }}
            />
          </div>

          {/* Brand-matched dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 5 }}>
            <div style={{ width: 16, height: 5, borderRadius: 99, background: brandHex }} />
            <div style={{ width: 5, height: 5, borderRadius: 99, background: '#CBD5E1' }} />
            <div style={{ width: 5, height: 5, borderRadius: 99, background: '#CBD5E1' }} />
          </div>

          {/* Restored Liquid Glass 5-Tab Dock */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '6px 8px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.85)',
              border: '1px solid #E2E8F0',
              fontSize: 9.5,
              fontWeight: 700,
            }}
          >
            {['Home', 'Cards', 'Pay', 'Pots', 'Stats'].map((t) => (
              <span
                key={t}
                style={{
                  padding: '4px 7px',
                  borderRadius: 999,
                  background: activeTab === t ? '#EBF0FF' : 'transparent',
                  color: activeTab === t ? '#1D2B96' : '#64748B',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <CursorOverlay x={cursor.x} y={cursor.y} clickProgress={cursor.clickProgress} />
      <WhyWhatHowBar
        frame={frame}
        why="3 forked codebases & 1,900+ hard-coded colours took 10 weeks per launch."
        what="1 shared foundation with 85%-width brand-tinted Warp cards & Liquid Glass dock."
        how="Switching Unifold → Shiftmates updates tokens, card tint & dots with zero code forks."
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* FLOW 2: Cards Tab 3D Flip-to-Reveal (Pause-on-Reveal) & Biometric Freeze   */
/* -------------------------------------------------------------------------- */
export const Flow2CardsRevealFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cursor = interpolateCursor(frame, [
    { frame: 0, x: 480, y: 120 },
    { frame: 48, x: 565, y: 158, click: true }, // Click Reveal
    { frame: 158, x: 418, y: 342, click: true }, // Click Freeze Card
    { frame: 240, x: 418, y: 342 },
  ]);

  const zoomFlip =
    frame >= 44 && frame < 145
      ? interpolate(frame, [44, 62, 128, 145], [1, 1.48, 1.48, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;
  const zoomFreeze =
    frame >= 152 && frame < 225
      ? interpolate(frame, [152, 168, 210, 225], [1, 1.36, 1.36, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;
  const camScale = Math.max(zoomFlip, zoomFreeze);

  const flipProg = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 16, stiffness: 110 } });
  const isFlipped = frame >= 52 && frame < 160;
  const isFrozen = frame >= 166;
  const rotX = isFlipped ? interpolate(flipProg, [0, 1], [0, 180]) : 0;

  return (
    <AbsoluteFill style={{ background: '#0B0F17', fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden' }}>
      <Audio src={staticFile('audio/flow-2.m4a')} />
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${camScale})`,
          transformOrigin: 'center 42%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 54,
          paddingBottom: 14,
        }}
      >
        <div
          style={{
            width: 270,
            height: 416,
            borderRadius: 30,
            background: '#F8FAFC',
            border: '6px solid #1E293B',
            padding: '18px 14px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>Your cards</span>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: '#1D2B96' }}>
              {isFlipped ? 'Scroll Paused' : '2-Finger Scroll'}
            </span>
          </div>

          {/* 3D Flip Card */}
          <div style={{ perspective: 900 }}>
            <div
              style={{
                width: '100%',
                height: 150,
                borderRadius: 16,
                background: isFrozen
                  ? 'linear-gradient(140deg, #1E2430, #11151E)'
                  : isFlipped
                  ? '#111827'
                  : 'linear-gradient(135deg, #FFD23F, #F8FAFC)',
                color: isFrozen || isFlipped ? '#F1F5F9' : '#0F172A',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `rotateX(${rotX > 90 ? rotX - 180 : rotX}deg)`,
              }}
            >
              {isFlipped ? (
                <>
                  <div style={{ height: 22, background: '#020617', margin: '-14px -14px 0', borderRadius: '14px 14px 0 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 700, color: '#FFD23F' }}>
                    <span>CARD DETAILS · PAUSED</span>
                    <span>HIDE</span>
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, letterSpacing: '0.08em' }}>
                    4916  3402  7781  8160
                  </div>
                  <div style={{ fontSize: 10, opacity: 0.85 }}>AISTE PETRAUSKAITE · EXP 12/28 · CVV 392</div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 800 }}>
                    <span>{isFrozen ? 'FROZEN · LOCKED' : 'SINGLE-USE SAFE'}</span>
                    <span style={{ padding: '2px 8px', borderRadius: 99, background: '#FFD23F', color: '#0F172A' }}>
                      Reveal
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                    {isFrozen ? 'Card spend paused · #F1F5F9' : 'Virtual · •••• 8160 · VISA'}
                  </div>
                </>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <div
              style={{
                flex: 1,
                padding: '9px 0',
                borderRadius: 99,
                textAlign: 'center',
                fontSize: 11.5,
                fontWeight: 700,
                background: isFrozen ? '#1D2B96' : '#DC2626',
                color: '#FFFFFF',
              }}
            >
              {isFrozen ? 'Unfreeze card' : 'Freeze card'}
            </div>
            <div
              style={{
                flex: 1,
                padding: '9px 0',
                borderRadius: 99,
                textAlign: 'center',
                fontSize: 11.5,
                fontWeight: 700,
                background: '#FFFFFF',
                border: '1px solid #CBD5E1',
                color: '#0F172A',
              }}
            >
              View PIN
            </div>
          </div>
        </div>
      </div>

      <CursorOverlay x={cursor.x} y={cursor.y} clickProgress={cursor.clickProgress} />
      <WhyWhatHowBar
        frame={frame}
        why="1-finger drag hijacked scrolling & frozen cards failed dark-on-dark contrast."
        what="Two-finger-only 3D stack + 180° flip-to-reveal + high-contrast frozen state."
        how="Tapping Reveal flips to PAN/CVV and pauses scroll; Freeze locks spend in 1 tap."
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* FLOW 3: Callum's Gig Payout -> £50 Pot & 360x800 Fixed Viewport            */
/* -------------------------------------------------------------------------- */
export const Flow3GigPayoutViewport: React.FC = () => {
  const frame = useCurrentFrame();

  const cursor = interpolateCursor(frame, [
    { frame: 0, x: 200, y: 120 },
    { frame: 44, x: 485, y: 245, click: true }, // Inspect Payout
    { frame: 138, x: 485, y: 318, click: true }, // Click Save £50
    { frame: 240, x: 485, y: 318 },
  ]);

  const zoomPayout =
    frame >= 40 && frame < 120
      ? interpolate(frame, [40, 56, 104, 120], [1, 1.44, 1.44, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;
  const zoomPot =
    frame >= 134 && frame < 220
      ? interpolate(frame, [134, 150, 204, 220], [1, 1.42, 1.42, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;
  const camScale = Math.max(zoomPayout, zoomPot);
  const movedToPot = frame >= 146;

  return (
    <AbsoluteFill style={{ background: '#0B0F17', fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden' }}>
      <Audio src={staticFile('audio/flow-3.m4a')} />
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${camScale})`,
          transformOrigin: 'center 46%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 54,
          paddingBottom: 14,
        }}
      >
        <div
          style={{
            width: 270,
            height: 416,
            borderRadius: 30,
            background: '#F8FAFC',
            border: '6px solid #1E293B',
            padding: '18px 14px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#64748B', fontWeight: 600 }}>
              <span>Available balance</span>
              <span>360 × 800 Fixed</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>
                {movedToPot ? '£1,234.50' : '£1,284.50'}
              </span>
              <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 99, background: '#E2E8F0', color: '#334155' }}>
                £24.80 pending
              </span>
            </div>
          </div>

          {/* Payout Card */}
          <div
            style={{
              padding: 12,
              borderRadius: 14,
              background: '#FFFFFF',
              border: '1px solid #CBD5E1',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 700, color: '#0F172A' }}>
              <span>Deliveroo Rider Payout</span>
              <span style={{ color: '#16A34A' }}>+£84.50</span>
            </div>
            <div style={{ fontSize: 10.5, color: '#64748B' }}>Cleared · Shiftmates Union Account</div>
          </div>

          {/* Move £50 to Tax Pot (0ms Money-Locked) */}
          <div
            style={{
              padding: 12,
              borderRadius: 14,
              background: movedToPot ? '#ECFDF5' : '#FFFFFF',
              border: movedToPot ? '1.5px solid #16A34A' : '1px solid #CBD5E1',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 700, color: '#0F172A' }}>
              <span>Emergency Tax Pot</span>
              <span>{movedToPot ? '£300.00' : '£250.00'}</span>
            </div>
            <div
              style={{
                padding: '8px 0',
                borderRadius: 99,
                textAlign: 'center',
                fontSize: 11.5,
                fontWeight: 700,
                background: movedToPot ? '#16A34A' : '#1D2B96',
                color: '#FFFFFF',
              }}
            >
              {movedToPot ? '£50 Saved · 0ms Locked' : 'Save £50 to Tax Pot'}
            </div>
          </div>

          <div style={{ fontSize: 10, color: '#64748B', textAlign: 'center' }}>
            Internal vertical scroll · 0px scrollbar gutter
          </div>
        </div>
      </div>

      <CursorOverlay x={cursor.x} y={cursor.y} clickProgress={cursor.clickProgress} />
      <WhyWhatHowBar
        frame={frame}
        why="Duplicated balances & unbounded height cluttered Callum's outdoor payout check."
        what="Fixed 360×800 scrollable shell + single header balance + 0ms money-locked pot transfer."
        how="Inspects cleared payout and moves £50 cleanly with zero decorative money-flow motion."
      />
    </AbsoluteFill>
  );
};
