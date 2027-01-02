import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, Snowflake } from 'lucide-react';
import {
  CardArtLayers,
  type CardDesignStyle,
  type CardLifecycleState,
} from '../ds/DesignSystemComponents';

export interface Tallybridge3DCardItem {
  id: string;
  partnerName: string;
  subtitle: string;
  label: string;
  last4: string;
  pan: string;
  expiry: string;
  cvv: string;
  cardholderName: string;
  network: 'VISA' | 'MC';
  state: CardLifecycleState;
  lightSurface?: boolean;
  designStyle?: CardDesignStyle;
  backgroundImage?: string;
}

export interface Tallybridge3DCardCarouselProps {
  cards: Tallybridge3DCardItem[];
  revealedCardId: string | null;
  onToggleReveal: (cardId: string) => void;
  onActiveCardChange?: (card: Tallybridge3DCardItem) => void;
  reducedMotion?: boolean;
}

const THICKNESS_LAYERS = [-1.47, -0.73, 0, 0.73, 1.47];

export function Tallybridge3DCardCarousel({
  cards,
  revealedCardId,
  onToggleReveal,
  onActiveCardChange,
  reducedMotion = false,
}: Tallybridge3DCardCarouselProps) {
  const cardCount = cards.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);

  const progress = useRef<number>(0);
  const targetProgress = useRef<number>(0);
  const lastScrollTime = useRef<number>(0);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const isStopped = Boolean(revealedCardId);
  const isStoppedRef = useRef(isStopped);
  isStoppedRef.current = isStopped;

  const [metrics, setMetrics] = useState({ cardW: 292, cardH: 184 });

  const commitIndex = useCallback(
    (idx: number) => {
      if (!cardCount) return;
      const wrapped = ((idx % cardCount) + cardCount) % cardCount;
      if (wrapped !== activeIdxRef.current) {
        activeIdxRef.current = wrapped;
        setActiveIdx(wrapped);
        onActiveCardChange?.(cards[wrapped]);
      }
    },
    [cardCount, cards, onActiveCardChange],
  );

  // Measure container width so card spans ~88% of phone inner width cleanly
  useEffect(() => {
    const updateSize = () => {
      const w = containerRef.current?.clientWidth || 328;
      const cardW = Math.min(308, Math.max(240, Math.round(w * 0.9)));
      const cardH = Math.round(cardW / 1.5925);
      setMetrics({ cardW, cardH });
    };
    updateSize();
    const ro =
      typeof ResizeObserver !== 'undefined' && containerRef.current
        ? new ResizeObserver(updateSize)
        : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    return () => ro?.disconnect();
  }, []);

  // Lock onto the revealed card when Reveal is active
  useEffect(() => {
    if (!revealedCardId) return;
    const idx = cards.findIndex((c) => c.id === revealedCardId);
    if (idx >= 0) {
      const currentWrapped = ((Math.round(targetProgress.current) % cardCount) + cardCount) % cardCount;
      let delta = idx - currentWrapped;
      if (delta > cardCount / 2) delta -= cardCount;
      if (delta < -cardCount / 2) delta += cardCount;
      targetProgress.current = Math.round(targetProgress.current) + delta;
      commitIndex(idx);
    }
  }, [revealedCardId, cards, cardCount, commitIndex]);

  // Native non-passive wheel listener so two-finger trackpad scroll cycles cards
  // without scrolling the outer phone screen up and down.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      if (isStoppedRef.current || cardCount <= 1) return;
      e.preventDefault();
      e.stopPropagation();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= el.clientHeight || 240;
      if (Math.abs(delta) < 0.01 && Math.abs(e.deltaX) > 0.01) delta = e.deltaX;
      targetProgress.current -= delta * 0.004;
      lastScrollTime.current = performance.now();
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [cardCount]);

  useEffect(() => {
    const renderLoop = () => {
      const now = performance.now();
      const stopped = isStoppedRef.current;

      if (!stopped && now - lastScrollTime.current > 160) {
        const nearest = Math.round(targetProgress.current);
        targetProgress.current += (nearest - targetProgress.current) * 0.12;
        commitIndex(nearest);
      }

      if (reducedMotion) {
        progress.current = Math.round(targetProgress.current);
      } else {
        progress.current += (targetProgress.current - progress.current) * 0.14;
      }

      if (stopped || reducedMotion) {
        mouse.current.x += (0 - mouse.current.x) * 0.16;
        mouse.current.y += (0 - mouse.current.y) * 0.16;
      } else {
        mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.1;
        mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.1;
      }

      const cardEls = cardsRefs.current;
      const h = containerRef.current?.clientHeight || 260;
      const { cardH } = metrics;
      const virtualActiveIndex = progress.current;

      for (let i = 0; i < cardCount; i++) {
        const card = cardEls[i];
        if (!card) continue;

        let offset = i - virtualActiveIndex;
        const halfCount = cardCount / 2;
        while (offset > halfCount) offset -= cardCount;
        while (offset < -halfCount) offset += cardCount;

        const absOffset = Math.abs(offset);
        const sign = Math.sign(offset);

        if (absOffset > 2.2) {
          card.style.visibility = 'hidden';
          continue;
        }
        card.style.visibility = 'visible';

        let y = 0;
        let z = 0;
        let rot = 0;

        if (absOffset <= 1) {
          const t = absOffset;
          const easedT = t * t * (3 - 2 * t);
          // Positive offset (+1, next card) peeks ~14px (~7%) cleanly below active card
          y = sign > 0 ? easedT * 20 : -easedT * 16;
          z = -easedT * 56;
          rot = easedT * 10;
        } else {
          const t = Math.min(absOffset - 1, 1);
          const easedT = t * t * (3 - 2 * t);
          y = sign > 0 ? 20 + easedT * 14 : -(16 + easedT * 12);
          z = -56 - easedT * 64;
          rot = 10 + easedT * 8;
        }

        const isThisRevealed = cards[i]?.id === revealedCardId;
        const revealFlip = isThisRevealed ? 180 : 0;
        const localCardRotation = -sign * rot + revealFlip;
        const centerFactor = Math.max(0, 1 - absOffset);

        const activeTiltX = stopped ? 0 : -mouse.current.y * 8 * centerFactor;
        const activeTiltY = stopped ? 0 : mouse.current.x * 11 * centerFactor;

        const totalRotX = localCardRotation + activeTiltX;
        const totalRotY = activeTiltY;
        const tiltZ = isThisRevealed ? 0 : -1.5 * centerFactor;

        card.style.zIndex = Math.round(200 + z + (isThisRevealed ? 500 : absOffset < 0.35 ? 100 : 0)).toString();
        card.style.opacity = (absOffset < 0.35 ? 1 : Math.max(0.42, 0.94 - absOffset * 0.35)).toFixed(3);
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg)`;
      }

      frameId.current = requestAnimationFrame(renderLoop);
    };

    frameId.current = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(frameId.current);
  }, [metrics, cardCount, cards, revealedCardId, reducedMotion, commitIndex]);

  const stepCard = (delta: number) => {
    if (isStopped || cardCount <= 1) return;
    targetProgress.current = Math.round(targetProgress.current) + delta;
    lastScrollTime.current = performance.now();
    commitIndex(Math.round(targetProgress.current));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        ref={containerRef}
        className="tb-3d-cards-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Cards 3D stack"
        tabIndex={0}
        onMouseMove={(e) => {
          if (isStopped) return;
          const r = e.currentTarget.getBoundingClientRect();
          const rx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const ry = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          mouse.current.targetX = Math.max(-1, Math.min(1, rx));
          mouse.current.targetY = Math.max(-1, Math.min(1, ry));
        }}
        onMouseLeave={() => {
          mouse.current.targetX = 0;
          mouse.current.targetY = 0;
        }}
        onKeyDown={(e) => {
          if (isStopped) return;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            stepCard(1);
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            stepCard(-1);
          }
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1350px',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: `${metrics.cardW}px`,
              height: `${metrics.cardH}px`,
              transformStyle: 'preserve-3d',
            }}
          >
            {cards.map((details, i) => {
              const isLocked = details.state !== 'active';
              const isLight = Boolean(details.lightSurface) && !isLocked;
              const isRevealed = details.id === revealedCardId && !isLocked;
              const bg = isLocked
                ? 'linear-gradient(140deg, #1E2430 0%, #11151E 100%)'
                : isLight
                ? '#f8fafc'
                : '#0e131f';
              const fg = isLocked ? '#F1F5F9' : isLight ? '#151A22' : '#F4F6FA';
              const pillBg = isLight ? 'rgba(255, 255, 255, 0.80)' : 'rgba(11, 15, 25, 0.56)';
              const pillBorder = isLight
                ? '1px solid rgba(15, 23, 42, 0.10)'
                : '1px solid rgba(255, 255, 255, 0.18)';

              const isCurrentCard = i === activeIdx;
              return (
                <div
                  key={details.id}
                  ref={(el) => {
                    cardsRefs.current[i] = el;
                  }}
                  onClick={() => {
                    if (isCurrentCard) {
                      onToggleReveal(details.id);
                    } else if (!isStopped) {
                      const currentWrapped =
                        ((Math.round(targetProgress.current) % cardCount) + cardCount) % cardCount;
                      let delta = i - currentWrapped;
                      if (delta > cardCount / 2) delta -= cardCount;
                      if (delta < -cardCount / 2) delta += cardCount;
                      stepCard(delta);
                    }
                  }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: `${metrics.cardW}px`,
                    height: `${metrics.cardH}px`,
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    cursor: 'pointer',
                  }}
                >
                  {THICKNESS_LAYERS.map((zOffset, layerIdx) => {
                    const isFrontFace = layerIdx === THICKNESS_LAYERS.length - 1;
                    const isBackFace = layerIdx === 0;

                    if (!isFrontFace && !isBackFace) {
                      return (
                        <div
                          key={layerIdx}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 18,
                            border: '1px solid rgba(148, 163, 184, 0.45)',
                            backgroundColor: isLight ? '#cbd5e1' : '#334155',
                            pointerEvents: 'none',
                            transform: `translateZ(${zOffset}px)`,
                          }}
                        />
                      );
                    }

                    if (isFrontFace) {
                      return (
                        <div
                          key={layerIdx}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 18,
                            border: isLight
                              ? '1px solid rgba(15, 23, 42, 0.12)'
                              : '1px solid rgba(255, 255, 255, 0.18)',
                            background: bg,
                            color: fg,
                            padding: '14px 16px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            overflow: 'hidden',
                            transform: `translateZ(${zOffset}px)`,
                            backfaceVisibility: 'hidden',
                            boxShadow: '0 14px 32px rgba(15, 23, 42, 0.18)',
                          }}
                        >
                          {!isLocked && (
                            <CardArtLayers
                              designStyle={details.designStyle ?? 'spheres'}
                              lightSurface={isLight}
                              backgroundImage={details.backgroundImage}
                            />
                          )}

                          {/* Top row: Partner pill + Reveal button */}
                          <div
                            style={{
                              position: 'relative',
                              zIndex: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                            }}
                          >
                            <span
                              style={{
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: '0.05em',
                                padding: '3px 9px',
                                borderRadius: 999,
                                background: pillBg,
                                border: pillBorder,
                                color: fg,
                                backdropFilter: 'blur(8px)',
                              }}
                            >
                              {details.subtitle}
                            </span>

                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleReveal(details.id);
                              }}
                              style={{
                                position: 'relative',
                                zIndex: 10,
                                border: '1px solid var(--button-primary-border)',
                                background: 'var(--button-primary-bg)',
                                color: 'var(--button-primary-text)',
                                borderRadius: 999,
                                padding: '4px 11px',
                                fontSize: 11,
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 5,
                                cursor: 'pointer',
                              }}
                            >
                              <Eye size={13} />
                              Reveal
                            </button>
                          </div>

                          {/* Bottom row: Status + Label + Virtual •••• 4821 + Network */}
                          <div style={{ position: 'relative', zIndex: 2, marginTop: 'auto' }}>
                            <div
                              style={{
                                fontSize: 10.5,
                                fontWeight: 600,
                                letterSpacing: '0.04em',
                                opacity: 0.85,
                                marginBottom: 4,
                              }}
                            >
                              {details.state === 'frozen' && (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                  <Snowflake size={12} /> LOCKED · Frozen
                                </span>
                              )}
                              {details.state === 'expired_pending' && (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                  <Lock size={12} /> LOCKED · Replacement en route
                                </span>
                              )}
                              {details.state === 'active' && details.label}
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                fontSize: 12,
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                                <span
                                  style={{
                                    padding: '2px 7px',
                                    borderRadius: 999,
                                    background: isLight ? '#151A22' : '#ffffff',
                                    color: isLight ? '#ffffff' : '#111318',
                                    fontSize: 10,
                                    fontWeight: 700,
                                  }}
                                >
                                  {isLocked ? 'Locked' : 'Virtual'}
                                </span>
                                <span className="mono tabular" style={{ fontWeight: 700, color: fg }}>
                                  •••• {details.last4}
                                </span>
                              </span>
                              <span className="mono" style={{ fontWeight: 700, fontSize: 11, opacity: 0.85 }}>
                                {isLocked ? 'FROZEN' : details.network === 'VISA' ? 'VISA' : '●●'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    // Back face (revealed state: magnetic stripe, full PAN, Cardholder, Expiry/CVV, Hide)
                    return (
                      <div
                        key={layerIdx}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 18,
                          border: isLight
                            ? '1px solid rgba(15, 23, 42, 0.14)'
                            : '1px solid rgba(255, 255, 255, 0.22)',
                          background: bg,
                          color: fg,
                          overflow: 'hidden',
                          transform: `translateZ(${zOffset}px) rotateX(180deg)`,
                          backfaceVisibility: 'hidden',
                          boxShadow: '0 14px 32px rgba(15, 23, 42, 0.20)',
                        }}
                      >
                        {!isLocked && (
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              filter: 'blur(12px)',
                              transform: 'scale(1.12)',
                              pointerEvents: 'none',
                            }}
                          >
                            <CardArtLayers
                              designStyle={details.designStyle ?? 'spheres'}
                              lightSurface={isLight}
                              backgroundImage={details.backgroundImage}
                            />
                          </div>
                        )}

                        {/* Magnetic stripe */}
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            top: 18,
                            height: 28,
                            background: isLight ? 'rgba(15, 23, 42, 0.88)' : 'rgba(2, 6, 23, 0.90)',
                            zIndex: 2,
                          }}
                        />

                        {/* Hide button + Lock indicator */}
                        <div
                          style={{
                            position: 'relative',
                            zIndex: 3,
                            padding: '54px 16px 14px',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', opacity: 0.82 }}>
                              {isRevealed ? 'CARD DETAILS · PAUSED' : 'LOCKED CARD'}
                            </span>
                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleReveal(details.id);
                              }}
                              style={{
                                position: 'relative',
                                zIndex: 10,
                                border: '1px solid var(--button-primary-border)',
                                background: 'var(--button-primary-bg)',
                                color: 'var(--button-primary-text)',
                                borderRadius: 999,
                                padding: '4px 11px',
                                fontSize: 11,
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 5,
                                cursor: 'pointer',
                              }}
                            >
                              <EyeOff size={13} />
                              Hide
                            </button>
                          </div>

                          <div>
                            <div
                              className="mono tabular"
                              style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 6 }}
                            >
                              {isLocked ? '••••  ••••  ••••  ' + details.last4 : details.pan}
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                fontSize: 10.5,
                              }}
                            >
                              <span style={{ fontWeight: 600, opacity: 0.88 }}>
                                {details.cardholderName}
                              </span>
                              <span className="mono" style={{ fontWeight: 700 }}>
                                {isLocked ? 'FROZEN' : `EXP ${details.expiry} · CVV ${details.cvv}`}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Card switcher dots + Reveal/Hide action pill (outside preserve-3d for reliable first-click & keyboard access) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          padding: '0 4px',
          fontSize: 11,
          color: 'var(--text-hint)',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {cards[activeIdx] && cards[activeIdx].state === 'active' && (
            <button
              type="button"
              aria-pressed={isStopped}
              onClick={() => onToggleReveal(cards[activeIdx].id)}
              style={{
                border: '1px solid var(--button-primary-border)',
                background: 'var(--button-primary-bg)',
                color: 'var(--button-primary-text)',
                borderRadius: 999,
                padding: '4px 11px',
                fontSize: 11,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                cursor: 'pointer',
              }}
            >
              {isStopped ? <EyeOff size={13} /> : <Eye size={13} />}
              {isStopped ? 'Hide' : 'Reveal'}
            </button>
          )}
          <span>
            {isStopped ? 'Card flipped · Tap to hide' : 'Tap card to flip · Tap below for next'}
          </span>
        </div>
        {cardCount > 1 && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            {cards.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`Select ${c.label}`}
                disabled={isStopped}
                className={`tb-warp-dot${idx === activeIdx ? ' is-active' : ''}`}
                onClick={() => {
                  const currentWrapped =
                    ((Math.round(targetProgress.current) % cardCount) + cardCount) % cardCount;
                  let delta = idx - currentWrapped;
                  if (delta > cardCount / 2) delta -= cardCount;
                  if (delta < -cardCount / 2) delta += cardCount;
                  stepCard(delta);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Tallybridge3DCardCarousel;
