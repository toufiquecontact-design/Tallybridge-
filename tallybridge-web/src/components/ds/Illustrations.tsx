import React from 'react';

export function GlassCardBackdropSVG({
  accent = 'var(--button-primary-bg)',
  variant = 'orb',
}: {
  accent?: string;
  variant?: 'orb' | 'wave';
}) {
  return (
    <svg
      viewBox="0 0 280 176"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <radialGradient id={`tbOrb-${variant}`} cx="72%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="48%" stopColor={accent} stopOpacity="0.48" />
          <stop offset="100%" stopColor="#090e1a" stopOpacity="0.08" />
        </radialGradient>
        <linearGradient id={`tbWave-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.12" />
        </linearGradient>
      </defs>
      {variant === 'orb' ? (
        <>
          <circle cx="212" cy="48" r="88" fill={`url(#tbOrb-${variant})`} />
          <path
            d="M-20 135 C 60 85, 130 165, 290 92 L 290 190 L -20 190 Z"
            fill={`url(#tbWave-${variant})`}
            opacity="0.6"
          />
          <circle cx="62" cy="146" r="54" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" />
        </>
      ) : (
        <>
          <circle cx="195" cy="96" r="76" fill={`url(#tbOrb-${variant})`} />
          <path
            d="M-10 52 C 75 18, 155 110, 295 36"
            stroke="#ffffff"
            strokeOpacity="0.24"
            strokeWidth="2"
          />
          <path
            d="M-10 82 C 85 48, 165 140, 295 66"
            stroke="#ffffff"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
        </>
      )}
    </svg>
  );
}

export function GigPayoutIllustrationSVG() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="26" fill="var(--brand-tint-bg)" stroke="var(--border-focus)" strokeWidth="1.5" />
      <rect x="15" y="19" width="26" height="18" rx="4" fill="var(--button-primary-bg)" opacity="0.22" stroke="var(--text-brand)" strokeWidth="1.6" />
      <circle cx="28" cy="28" r="4.5" fill="var(--button-primary-bg)" />
      <path d="M38 14L41 11M42 18H46M14 38L11 41" stroke="var(--status-success-icon)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function EmptyActivityIllustrationSVG() {
  return (
    <svg width="72" height="56" viewBox="0 0 72 56" fill="none" aria-hidden="true">
      <rect x="12" y="10" width="48" height="34" rx="8" fill="var(--brand-tint-bg)" stroke="var(--border-light)" strokeWidth="1.5" />
      <rect x="18" y="18" width="20" height="4" rx="2" fill="var(--text-brand)" opacity="0.55" />
      <rect x="18" y="26" width="32" height="3.5" rx="1.75" fill="var(--text-hint)" opacity="0.45" />
      <rect x="18" y="33" width="24" height="3.5" rx="1.75" fill="var(--text-hint)" opacity="0.3" />
      <circle cx="54" cy="40" r="10" fill="var(--card-bg)" stroke="var(--border-focus)" strokeWidth="1.5" />
      <path d="M51 40H57M54 37V43" stroke="var(--text-brand)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
