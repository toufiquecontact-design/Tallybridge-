import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  STAGE_CH,
  STAGE_CW,
  STAGE_WIDTH_UNITS,
  createWarpGL,
  mobileWarpPoseAt,
  paintTallybridgeCard,
  renderWarpGL,
  uploadWarpCardTextures,
  warpMod,
  type WarpGLState,
} from '../ui/warp-card-gl';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  BarChart2,
  Bell,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Eye,
  EyeOff,
  Home,
  Info,
  Lock,
  PiggyBank,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Wifi,
  X,
  XCircle,
} from 'lucide-react';
import { formatMoney, LocaleCode, LOCALES } from '../../tokens/locales';

// 0. Shapes -> Blur Effect Mesh Backdrop (Reusable across Light & Dark screens)
export function DSBlurMeshBackground() {
  return (
    <div className="tb-blur-mesh" aria-hidden="true">
      <div className="tb-blur-orb tb-blur-orb-1" />
      <div className="tb-blur-orb tb-blur-orb-2" />
      <div className="tb-blur-orb tb-blur-orb-3" />
    </div>
  );
}

// 1. Button (Primary / Secondary / Tertiary / Destructive)
export function DSButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  children,
  type = 'button',
}: {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive';
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit';
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`tb-btn ${variant} ${size === 'sm' ? 'sm' : ''} ${fullWidth ? 'full' : ''}`}
    >
      {loading ? 'Processing…' : children}
    </button>
  );
}

// 2. Text Input (including currency amount + sort code / IBAN formatting)
export function DSTextInput({
  label,
  value,
  onChange,
  placeholder,
  prefix,
  helper,
  error,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  prefix?: string;
  helper?: string;
  error?: string;
}) {
  return (
    <div className="tb-input-wrap">
      <label className="tb-input-label">{label}</label>
      <div className={`tb-input-box ${error ? 'error' : ''}`}>
        {prefix && (
          <span style={{ fontWeight: 600, color: 'var(--text-sub)', fontSize: 'var(--text-size-body-md)' }}>
            {prefix}
          </span>
        )}
        <input
          className="tb-input-field"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      {(error || helper) && (
        <span
          style={{
            fontSize: 'var(--text-size-caption)',
            color: error ? 'var(--status-error-text)' : 'var(--text-hint)',
          }}
        >
          {error || helper}
        </span>
      )}
    </div>
  );
}

// 3. List Item
export function DSListItem({
  icon,
  title,
  subtitle,
  trailing,
  showChevron = true,
  onClick,
}: {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  trailing?: string;
  showChevron?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => onClick && (e.key === 'Enter' || e.key === ' ') && onClick()}
      style={{
        minHeight: 'var(--tap-area-min)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gap-md)',
        padding: '10px 12px',
        borderRadius: 'var(--radius-button)',
        background: 'var(--card-bg)',
        border: 'var(--stroke-thin) solid var(--border-light)',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {icon && (
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background: 'var(--brand-tint-bg)',
            color: 'var(--icon-brand)',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 'var(--text-size-body-sm)',
            fontWeight: 600,
            color: 'var(--text-main)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 'var(--text-size-caption)', color: 'var(--text-hint)' }}>{subtitle}</div>
        )}
      </div>
      {trailing && (
        <span
          className="tabular"
          style={{ fontSize: 'var(--text-size-body-sm)', fontWeight: 600, color: 'var(--text-main)' }}
        >
          {trailing}
        </span>
      )}
      {showChevron && <ChevronRight size={18} color="var(--icon-hint)" />}
    </div>
  );
}

// 4. Card Container
export function DSCard({
  children,
  raised = false,
  style,
}: {
  children: React.ReactNode;
  raised?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`tb-card ${raised ? 'raised' : ''}`} style={style}>
      {children}
    </div>
  );
}

// 5. Bottom Sheet
export function DSBottomSheet({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="tb-sheet-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 30,
        background: 'rgba(11, 14, 20, 0.62)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      <div
        className="tb-sheet-panel"
        style={{
          background: 'var(--popup-bg)',
          borderTopLeftRadius: 'var(--radius-card)',
          borderTopRightRadius: 'var(--radius-card)',
          borderTop: 'var(--stroke-thin) solid var(--border-light)',
          padding: '14px 18px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 4,
            borderRadius: 999,
            background: 'var(--border-strong)',
            alignSelf: 'center',
            opacity: 0.35,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 className="tb-heading" style={{ fontSize: 'var(--text-size-title)', fontWeight: 700 }}>
            {title}
          </h3>
          <button
            type="button"
            aria-label="Close sheet"
            onClick={onClose}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: 'var(--stroke-thin) solid var(--border-light)',
              background: 'var(--card-bg)',
              color: 'var(--icon-main)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// 6. Toggle / Switch
export function DSSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div
      style={{
        minHeight: 'var(--tap-area-min)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '8px 0',
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 'var(--text-size-body-sm)', fontWeight: 600, color: 'var(--text-main)' }}>
          {label}
        </div>
        {description && (
          <div style={{ fontSize: 'var(--text-size-caption)', color: 'var(--text-hint)' }}>{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className="tb-switch"
        style={{ opacity: disabled ? 0.5 : 1 }}
      >
        <span className="tb-switch-thumb" />
      </button>
    </div>
  );
}

// 7. Alert / Banner
export function DSAlert({
  tone = 'info',
  title,
  body,
  actionLabel,
  onAction,
}: {
  tone?: 'success' | 'warning' | 'error' | 'info';
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'warning'
      ? AlertTriangle
      : tone === 'error'
      ? XCircle
      : Info;
  const iconColor =
    tone === 'success'
      ? 'var(--status-success-icon)'
      : tone === 'warning'
      ? 'var(--status-warning-icon)'
      : tone === 'error'
      ? 'var(--status-error-icon)'
      : 'var(--status-info-icon)';

  return (
    <div className={`tb-alert ${tone}`}>
      <Icon size={18} color={iconColor} style={{ flexShrink: 0, marginTop: 2 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 'var(--text-size-body-sm)' }}>{title}</div>
        <div style={{ fontSize: 'var(--text-size-caption)', opacity: 0.95, marginTop: 2 }}>{body}</div>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            style={{
              marginTop: 6,
              padding: 0,
              border: 0,
              background: 'transparent',
              color: 'inherit',
              textDecoration: 'underline',
              fontSize: 'var(--text-size-caption)',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}

// 8. Tab Bar
export function DSTabBar({
  activeTab,
  onSelect,
  locale,
}: {
  activeTab: 'home' | 'cards' | 'payments' | 'pots' | 'insights';
  onSelect: (tab: 'home' | 'cards' | 'payments' | 'pots' | 'insights') => void;
  locale: LocaleCode;
}) {
  const labels = LOCALES[locale].tabs;
  const items: Array<{ id: 'home' | 'cards' | 'payments' | 'pots' | 'insights'; label: string; Icon: typeof Home }> =
    [
      { id: 'home', label: labels.home, Icon: Home },
      { id: 'cards', label: labels.cards, Icon: CreditCard },
      { id: 'payments', label: labels.payments, Icon: ArrowUpRight },
      { id: 'pots', label: labels.pots, Icon: PiggyBank },
      { id: 'insights', label: labels.insights, Icon: Sparkles },
    ];

  const activeIdx = Math.max(
    0,
    items.findIndex((it) => it.id === activeTab)
  );
  const [isSliding, setIsSliding] = useState(false);

  useEffect(() => {
    setIsSliding(true);
    const t = window.setTimeout(() => setIsSliding(false), 540);
    return () => window.clearTimeout(t);
  }, [activeIdx]);

  return (
    <div className="tb-dock-wrap">
      <nav aria-label="Primary app tabs" className="tb-dock">
        <span
          aria-hidden="true"
          className={`tb-dock-indicator ${isSliding ? 'is-sliding' : ''}`}
          style={{
            transform: `translateX(${activeIdx * 100}%) ${
              isSliding ? 'scaleY(1.22) scaleX(1.08)' : 'scaleY(1) scaleX(1)'
            }`,
          }}
        />
        {items.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(id)}
              className={`tb-dock-btn ${active ? 'active' : ''}`}
            >
              <Icon size={18} strokeWidth={active ? 2.25 : 1.75} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// 9. Top App Bar (partner logo slot + locked security/bell actions)
export function DSTopAppBar({
  brandLabel,
  title,
  onBack,
  unreadCount = 0,
  onNotifications,
  statusBarOnly = false,
}: {
  brandLabel: string;
  title?: string;
  onBack?: () => void;
  unreadCount?: number;
  onNotifications?: () => void;
  statusBarOnly?: boolean;
}) {
  return (
    <header style={{ position: 'relative', zIndex: 1 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 18px 4px',
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--text-main)',
        }}
      >
        <span>9:41</span>
        <div className="iphone-dynamic-island" aria-hidden="true">
          <span className="iphone-dynamic-lens" />
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--icon-main)' }}>
          <Wifi size={13} />
          <span
            style={{
              width: 20,
              height: 10,
              borderRadius: 3,
              border: '1.5px solid var(--icon-main)',
              padding: 1,
              display: 'inline-flex',
            }}
          >
            <span style={{ flex: 1, background: 'var(--icon-main)', borderRadius: 1 }} />
          </span>
        </span>
      </div>
      {!statusBarOnly && (
        <div
          style={{
            minHeight: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 16px',
          }}
        >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                border: 'var(--stroke-thin) solid var(--border-light)',
                background: 'var(--card-bg)',
                color: 'var(--icon-main)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={16} />
            </button>
          )}
          <span
            className="tb-heading"
            style={{
              fontSize: 'var(--text-size-title)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            {title || brandLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onNotifications}
          aria-label="Notifications"
          style={{
            position: 'relative',
            width: 38,
            height: 38,
            borderRadius: 999,
            border: 'var(--stroke-thin) solid var(--border-light)',
            background: 'var(--card-bg)',
            color: 'var(--icon-main)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 6,
                right: 7,
                width: 8,
                height: 8,
                borderRadius: 999,
                background: 'var(--status-error-icon)',
              }}
            />
          )}
        </button>
        </div>
      )}
    </header>
  );
}

// 9b. Glassmorphic Greeting Header (Avatar + Hello + Frosted Bell)
export function DSGlassGreetingBar({
  greeting = 'Hello,',
  userName,
  brandLabel,
  unreadCount = 0,
  onInsights,
  onNotifications,
}: {
  greeting?: string;
  userName: string;
  brandLabel: string;
  unreadCount?: number;
  onInsights?: () => void;
  onNotifications?: () => void;
}) {
  const initials = userName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const firstName = userName.split(' ')[0];
  const displayName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background: 'var(--button-primary-bg)',
            color: 'var(--button-primary-text)',
            border: '2px solid rgba(255, 255, 255, 0.35)',
            display: 'grid',
            placeItems: 'center',
            fontWeight: 700,
            fontSize: 12,
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 12, color: 'var(--text-sub)', fontWeight: 500, lineHeight: 1.2 }}>
            {greeting}
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.2 }}>
            {displayName} · <span style={{ fontWeight: 500, fontSize: 12, color: 'var(--text-sub)' }}>{brandLabel}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        {onInsights && (
          <button
            type="button"
            onClick={onInsights}
            aria-label="Spending insights"
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: 'var(--stroke-thin) solid var(--border-light)',
              background: 'var(--card-bg)',
              color: 'var(--icon-main)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <BarChart2 size={16} />
          </button>
        )}
        <button
          type="button"
          onClick={onNotifications}
          aria-label="Notifications"
          style={{
            position: 'relative',
            width: 36,
            height: 36,
            borderRadius: 999,
            border: 'var(--stroke-thin) solid var(--border-light)',
            background: 'var(--card-bg)',
            color: 'var(--icon-main)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 7,
                right: 8,
                width: 7,
                height: 7,
                borderRadius: 999,
                background: 'var(--status-error-icon)',
              }}
            />
          )}
        </button>
      </div>
    </div>
  );
}

// 9c. Horizontal Right-to-Left Scrolling Card Carousel (Ease-In-Out Scroll)
export type CardFinishPattern = 'spheres' | 'silk' | 'ripple' | 'mist';
export type CardDesignStyle = 'spheres' | 'ripple' | 'silk';

export function resolveBrandCardArtwork(
  brand: string,
  mode: 'Light' | 'Dark',
  variant: 'debit' | 'pot' | 'virtual' = 'debit'
): string {
  if (variant === 'pot') return '/cards/card-pot-vault.jpg';
  if (variant === 'virtual') return '/cards/card-virtual-holo.jpg';
  if (brand === 'Unifold') {
    return mode === 'Light' ? '/cards/card-unifold-light.png' : '/cards/card-unifold-dark.png';
  }
  if (brand === 'Harbourside FC') {
    return mode === 'Light' ? '/cards/card-harbourside-light.png' : '/cards/card-harbourside-dark.png';
  }
  if (brand === 'Shiftmates') {
    return mode === 'Light' ? '/cards/card-shiftmates-light.png' : '/cards/card-shiftmates-dark.png';
  }
  if (brand === 'Custom') {
    return mode === 'Light' ? '/cards/card-custom-studio.jpg' : '/cards/card-amber.png';
  }
  return mode === 'Light' ? '/cards/card-glass-light.png' : '/cards/card-glass-dark.png';
}

export function CardArtLayers({
  designStyle = 'spheres',
  lightSurface = false,
  backgroundImage,
}: {
  designStyle?: CardDesignStyle;
  lightSurface?: boolean;
  backgroundImage?: string;
}) {
  const baseImg =
    backgroundImage ??
    (designStyle === 'silk'
      ? '/cards/card-virtual-holo.jpg'
      : designStyle === 'ripple'
      ? '/cards/card-pot-vault.jpg'
      : lightSurface
      ? '/cards/card-glass-light.png'
      : '/cards/card-glass-dark.png');

  return (
    <>
      {designStyle === 'ripple' && !backgroundImage ? (
        <div className="tb-card-art-ripple" aria-hidden="true" />
      ) : (
        <>
          <div
            className="tb-card-art-img"
            aria-hidden="true"
            style={{
              backgroundImage: `url(${baseImg})`,
              backgroundPosition: designStyle === 'silk' ? '30% 25%' : '50% 22%',
            }}
          />
          <div className="tb-card-art-tint" aria-hidden="true" />
          <div className="tb-card-art-tint-boost" aria-hidden="true" />
        </>
      )}
      <div
        className={lightSurface ? 'tb-card-art-fade-light' : 'tb-card-art-fade-dark'}
        aria-hidden="true"
      />
    </>
  );
}

export interface CarouselCardItem {
  id: string;
  label: string;
  subtitle: string;
  amount?: string;
  last4: string;
  expiry: string;
  network: 'VISA' | 'MC';
  tone: 'brand' | 'obsidian' | 'slate';
  frozen?: boolean;
  backgroundImage?: string;
  lightSurface?: boolean;
  designStyle?: CardDesignStyle;
  onClick?: () => void;
}

export function DSCardCarousel({
  cards,
  reducedMotion = false,
}: {
  cards: CarouselCardItem[];
  reducedMotion?: boolean;
}) {
  const realCount = cards.length;
  const ringCards = useMemo(() => {
    if (!cards.length) return [];
    const out: CarouselCardItem[] = [];
    while (out.length < 4) out.push(...cards);
    return out;
  }, [cards]);
  const N = ringCards.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<WarpGLState | null>(null);
  const loadedImagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const cardsRef = useRef(ringCards);
  cardsRef.current = ringCards;

  const [activeIndex, setActiveIndex] = useState(0);

  const live = useRef({
    P: 0,
    from: 0,
    to: 0,
    t0: 0,
    v: 0,
    mode: 'rest' as 'rest' | 'spin' | 'drag' | 'spring',
    dragX: 0,
    dragP: 0,
    downX: 0,
    moved: false,
    lastT: 0,
    W: 720,
    H: 432,
    unit: 2.1,
    brandColor: '#2563EB',
  });

  const rafRef = useRef(0);
  const activeIdxRef = useRef(0);
  const poseArrRef = useRef(new Float32Array(24));

  const drawFrame = useCallback(() => {
    const gls = glRef.current;
    if (!gls || gls.layers === 0) return;
    const L = live.current;
    const list = cardsRef.current;
    const count = list.length;
    if (!count) return;

    const ids = Array.from({ length: count }, (_, c) => ({
      c,
      q: warpMod(c - L.P + count / 2, count) - count / 2,
    }))
      .sort((a, b) => Math.abs(a.q) - Math.abs(b.q))
      .slice(0, 3);

    const arr = poseArrRef.current;
    arr.fill(0);
    for (let i = 0; i < 4; i++) {
      const entry = ids[i];
      if (!entry || Math.abs(entry.q) > 1.28) {
        arr[i * 4 + 3] = -1;
      } else {
        const [px, pz, psi] = mobileWarpPoseAt(entry.q);
        arr[i * 4] = px;
        arr[i * 4 + 1] = pz;
        arr[i * 4 + 2] = psi;
        arr[i * 4 + 3] = entry.c;
      }
    }

    const halfU = L.unit > 0 ? L.W / (2 * L.unit) : 180;
    const isWide = halfU > 195;
    const flareEnd = isWide ? halfU : undefined;
    const flareStart = isWide ? Math.max(166, halfU - 14) : undefined;
    renderWarpGL(gls, L.W, L.H, L.unit, arr, L.brandColor, reducedMotion ? 0 : 1, flareStart, flareEnd);
  }, [reducedMotion]);

  const repaintTextures = useCallback(() => {
    const gls = glRef.current;
    const wrap = stageRef.current;
    if (!gls || !wrap || !cardsRef.current.length) return;

    const cs = getComputedStyle(wrap);
    const brand =
      cs.getPropertyValue('--card-art-tint').trim() ||
      cs.getPropertyValue('--color-brand-primary').trim() ||
      '#2563EB';
    live.current.brandColor = brand;

    const texW = STAGE_CW * 2;
    const texH = STAGE_CH * 2;
    const canvases = cardsRef.current.map((card) => {
      const cv = document.createElement('canvas');
      cv.width = texW;
      cv.height = texH;
      paintTallybridgeCard(cv, card, brand, loadedImagesRef.current);
      return cv;
    });
    uploadWarpCardTextures(gls, canvases);
    drawFrame();
  }, [drawFrame]);

  const kick = useCallback(() => {
    if (rafRef.current) return;
    const stepFrame = () => {
      rafRef.current = 0;
      const L = live.current;
      const now = performance.now() / 1000;

      if (L.mode === 'spin') {
        const dur = 0.54;
        const t = Math.min(1, Math.max(0, (now - L.t0) / dur));
        // Expressive anime-style spring settle (quick launch, subtle overshoot, silky lock-in)
        const eased = 1 - Math.exp(-7.2 * t) * Math.cos(3.8 * t);
        const norm = 1 - Math.exp(-7.2) * Math.cos(3.8);
        L.P = L.from + (L.to - L.from) * (t >= 1 ? 1 : eased / norm);
        if (t >= 1) {
          L.P = L.to;
          L.mode = 'rest';
        }
      } else if (L.mode === 'spring') {
        const dt = Math.min(0.034, Math.max(0, now - L.lastT));
        L.lastT = now;
        for (let i = 0; i < 4; i++) {
          const acc = -60 * (L.P - L.to) - 13 * L.v;
          L.v += (acc * dt) / 4;
          L.P += (L.v * dt) / 4;
        }
        if (Math.abs(L.P - L.to) < 4e-4 && Math.abs(L.v) < 3e-3) {
          L.P = L.to;
          L.v = 0;
          L.mode = 'rest';
        }
      }

      drawFrame();
      if (L.mode !== 'rest') {
        rafRef.current = requestAnimationFrame(stepFrame);
      }
    };
    rafRef.current = requestAnimationFrame(stepFrame);
  }, [drawFrame]);

  // Initialise WebGL2 + ResizeObserver + image preloading
  useEffect(() => {
    const wrap = stageRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const gls = createWarpGL(canvas);
    glRef.current = gls;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(2, Math.round(r.width * dpr));
      const H = Math.max(2, Math.round(r.height * dpr));
      if (canvas.width !== W) canvas.width = W;
      if (canvas.height !== H) canvas.height = H;
      live.current.W = W;
      live.current.H = H;
      live.current.unit = Math.min(W / STAGE_WIDTH_UNITS, H / (STAGE_CH + 68));
      drawFrame();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    repaintTextures();

    const urls = new Set<string>([
      '/cards/card-glass-light.png',
      '/cards/card-glass-dark.png',
      '/cards/card-cobalt.png',
    ]);
    cardsRef.current.forEach((c) => {
      if (c.backgroundImage) urls.add(c.backgroundImage);
    });
    urls.forEach((url) => {
      if (loadedImagesRef.current.has(url)) return;
      const img = new Image();
      img.onload = () => {
        loadedImagesRef.current.set(url, img);
        repaintTextures();
      };
      img.src = url;
    });

    return () => {
      ro.disconnect();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (glRef.current) {
        glRef.current.gl.deleteTexture(glRef.current.tex);
        glRef.current.gl.deleteProgram(glRef.current.prog);
        glRef.current = null;
      }
    };
  }, [drawFrame, repaintTextures]);

  // Repaint card textures whenever cards, brand theme, or light/dark mode change
  useEffect(() => {
    repaintTextures();
  }, [cards, repaintTextures]);

  const spinToDelta = useCallback(
    (delta: number) => {
      if (!delta || realCount <= 1) return;
      const L = live.current;
      const now = performance.now() / 1000;
      const nextIdx = activeIdxRef.current + delta;
      activeIdxRef.current = nextIdx;
      setActiveIndex(warpMod(nextIdx, realCount));
      if (reducedMotion) {
        L.P = Math.round(L.P) + delta;
        L.mode = 'rest';
        drawFrame();
        return;
      }
      const base = Math.round(L.P) + delta;
      L.from = L.P;
      L.to = base;
      L.t0 = now;
      L.mode = 'spin';
      kick();
    },
    [drawFrame, kick, realCount, reducedMotion],
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button > 0 || realCount <= 1) return;
    if ((e.target as HTMLElement)?.closest?.('.tb-warp-dots')) return;
    const L = live.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    L.mode = 'drag';
    L.dragX = e.clientX;
    L.downX = e.clientX;
    L.dragP = L.P;
    L.v = 0;
    L.moved = false;
    L.lastT = performance.now() / 1000;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== 'drag') return;
    const rect = stageRef.current?.getBoundingClientRect();
    const cssUnit = rect
      ? rect.width <= 420
        ? rect.width / STAGE_WIDTH_UNITS
        : rect.height / (STAGE_CH + 68)
      : 1;
    const now = performance.now() / 1000;
    const P = L.dragP - (e.clientX - L.dragX) / (cssUnit * 210);
    const dt = Math.max(1 / 240, now - L.lastT);
    L.v = 0.6 * L.v + 0.4 * ((P - L.P) / dt);
    L.P = P;
    L.lastT = now;
    if (Math.abs(e.clientX - L.downX) > 6) L.moved = true;
    drawFrame();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== 'drag') return;
    const now = performance.now() / 1000;
    if (!L.moved) {
      L.mode = 'rest';
      const rect = stageRef.current?.getBoundingClientRect();
      if (rect) {
        const relX = e.clientX - (rect.left + rect.width / 2);
        if (relX > rect.width * 0.37) spinToDelta(1);
        else if (relX < -rect.width * 0.37) spinToDelta(-1);
        else {
          const frontCard = cards[warpMod(activeIdxRef.current, realCount)];
          frontCard?.onClick?.();
        }
      }
      return;
    }
    if (now - L.lastT > 0.08) L.v = 0;
    const target = Math.round(L.P + L.v * 0.16);
    const from = Math.round(L.dragP);
    const delta = target - from;
    activeIdxRef.current += delta;
    setActiveIndex(warpMod(activeIdxRef.current, realCount));
    if (reducedMotion) {
      L.P = target;
      L.mode = 'rest';
      drawFrame();
      return;
    }
    L.to = target;
    L.mode = 'spring';
    L.lastT = now;
    kick();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      spinToDelta(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      spinToDelta(-1);
    }
  };

  const front = cards[warpMod(activeIndex, realCount)];

  return (
    <div
      ref={stageRef}
      className="tb-warp-stage"
      role="region"
      aria-roledescription="carousel"
      aria-label="Cards carousel"
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <canvas ref={canvasRef} className="tb-warp-canvas" aria-hidden="true" />

      <div
        aria-live="polite"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
        }}
      >
        {front ? `${front.label} ${front.subtitle} •••• ${front.last4}` : ''}
      </div>

      {/* Subtle ring pagination dots */}
      {realCount > 1 && (
        <div
          className="tb-warp-dots"
          aria-hidden="true"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {cards.map((c, i) => (
            <button
              key={c.id}
              type="button"
              tabIndex={-1}
              className={`tb-warp-dot${i === activeIndex ? ' is-active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                let d = i - activeIndex;
                if (Math.abs(d) > realCount / 2) d -= Math.sign(d) * realCount;
                spinToDelta(d);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// 10. Virtual Debit Card (Active / Frozen / Expired + Replacement Pending + PAN reveal)
export type CardLifecycleState = 'active' | 'frozen' | 'expired_pending';

export function DSVirtualDebitCard({
  partnerName,
  cardholderName,
  state = 'active',
  revealed = false,
  onToggleReveal,
  backgroundImage,
  lightSurface = false,
  designStyle = 'spheres',
}: {
  partnerName: string;
  cardholderName: string;
  state?: CardLifecycleState;
  revealed?: boolean;
  onToggleReveal?: () => void;
  backgroundImage?: string;
  lightSurface?: boolean;
  designStyle?: CardDesignStyle;
}) {
  const isLocked = state !== 'active';
  const useGlassArt = !isLocked && Boolean(backgroundImage);
  const bg = isLocked
    ? 'linear-gradient(140deg, #1E2430 0%, #11151E 100%)'
    : useGlassArt
    ? lightSurface
      ? '#f8fafc'
      : '#0e131f'
    : 'linear-gradient(135deg, var(--bank-card-bg) 0%, color-mix(in srgb, var(--bank-card-bg) 70%, #07090f) 100%)';
  const fg = isLocked
    ? '#F1F5F9'
    : useGlassArt
    ? lightSurface
      ? '#151A22'
      : '#F4F6FA'
    : 'var(--bank-card-text)';
  const pillBg = lightSurface ? 'rgba(255, 255, 255, 0.78)' : 'rgba(11, 15, 25, 0.56)';
  const pillBorder = lightSurface ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255, 255, 255, 0.2)';

  return (
    <div
      style={{
        background: bg,
        color: fg,
        borderRadius: 18,
        border: useGlassArt && lightSurface ? '1px solid rgba(15, 23, 42, 0.10)' : 'var(--stroke-thin) solid var(--border-dark-card)',
        padding: '16px 18px',
        minHeight: useGlassArt ? 196 : undefined,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 14,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {useGlassArt && <CardArtLayers designStyle={designStyle} lightSurface={lightSurface} />}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          className="tb-heading"
          style={{
            color: fg,
            fontSize: useGlassArt ? 12 : 18,
            fontWeight: 700,
            ...(useGlassArt
              ? {
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: pillBg,
                  border: pillBorder,
                  backdropFilter: 'blur(8px)',
                }
              : {}),
          }}
        >
          {partnerName}
        </span>
        {onToggleReveal && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleReveal();
            }}
            style={{
              position: 'relative',
              zIndex: 4,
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
            {revealed ? <EyeOff size={13} /> : <Eye size={13} />}
            {revealed ? 'Hide' : 'Reveal'}
          </button>
        )}
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 10, marginTop: useGlassArt ? 'auto' : 0, paddingTop: useGlassArt ? 32 : 0 }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', opacity: 0.88 }}>
        {state === 'frozen' && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Snowflake size={13} /> LOCKED · Frozen · payments paused
          </span>
        )}
        {state === 'expired_pending' && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Lock size={13} /> LOCKED · Frozen & Expired · replacement en route
          </span>
        )}
        {state === 'active' && 'DEBIT · EVERYDAY'}
      </div>

      <div className="mono tabular" style={{ fontSize: 'clamp(13px, 1.3vw, 17px)', fontWeight: 600, letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
        {revealed && state === 'active' ? '4532  8910  2241  4821' : '••••  ••••  ••••  4821'}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
        <div>
          <div style={{ opacity: 0.8, fontSize: 10 }}>CARDHOLDER</div>
          <div style={{ fontWeight: 600 }}>{cardholderName}</div>
        </div>
        {revealed && state === 'active' && (
          <div>
            <div style={{ opacity: 0.8, fontSize: 10 }}>EXP / CVV</div>
            <div className="mono" style={{ fontWeight: 600 }}>
              08/29 · 714
            </div>
          </div>
        )}
        <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.05em' }}>VISA</div>
      </div>
      </div>
    </div>
  );
}

// 11. Balance Header
export function DSBalanceHeader({
  balance,
  pending,
  locale,
}: {
  balance: number;
  pending: number;
  locale: LocaleCode;
}) {
  const l = LOCALES[locale];
  return (
    <div className="tb-money-surface" style={{ padding: '4px 0' }}>
      <div style={{ fontSize: 'var(--text-size-caption)', color: 'var(--text-hint)', fontWeight: 500 }}>
        {l.availableBalance}
      </div>
      <div
        className="tb-heading tabular"
        style={{
          fontSize: 'var(--text-size-display)',
          lineHeight: 'var(--line-height-display)',
          fontWeight: 700,
          marginTop: 2,
        }}
      >
        {formatMoney(balance, locale)}
      </div>
      <div className="tabular" style={{ fontSize: 'var(--text-size-caption)', color: 'var(--text-hint)', marginTop: 2 }}>
        {formatMoney(pending, locale)} {l.pendingSuffix} · {l.accountLabel}
      </div>
    </div>
  );
}

// 12. Transaction Row (handles 60-char merchant stress test + missing logo + pending/declined states)
export interface TransactionItem {
  id: string;
  merchant: string;
  category: string;
  timestamp: string;
  amount: number;
  status: 'settled' | 'pending' | 'declined';
  hasLogo?: boolean;
}

export function DSTransactionRow({
  tx,
  locale,
  onClick,
}: {
  tx: TransactionItem;
  locale: LocaleCode;
  onClick?: () => void;
}) {
  const isPositive = tx.amount > 0;
  const formatted = `${isPositive ? '+' : '-'}${formatMoney(Math.abs(tx.amount), locale)}`;
  const initials = tx.merchant
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => onClick && e.key === 'Enter' && onClick()}
      className="tb-money-surface"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 12px',
        background: 'var(--card-bg)',
        border: 'var(--stroke-thin) solid var(--border-light)',
        borderRadius: 'var(--radius-card)',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 999,
          background: isPositive ? 'var(--status-success-bg)' : 'var(--brand-tint-bg)',
          color: isPositive ? 'var(--status-success-icon)' : 'var(--icon-brand)',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        {tx.hasLogo === false ? (
          initials || '?'
        ) : isPositive ? (
          <ArrowDownLeft size={17} />
        ) : (
          <CreditCard size={17} />
        )}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 'var(--text-size-body-sm)',
            fontWeight: 600,
            color: 'var(--text-main)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={tx.merchant}
        >
          {tx.merchant}
        </div>
        <div style={{ fontSize: 'var(--text-size-caption)', color: 'var(--text-hint)' }}>
          {tx.status === 'pending'
            ? 'Pending · '
            : tx.status === 'declined'
            ? 'Declined · '
            : ''}
          {tx.category} · {tx.timestamp}
        </div>
      </div>

      <div
        className="tabular"
        style={{
          fontSize: 'var(--text-size-body-sm)',
          fontWeight: 600,
          color:
            tx.status === 'declined'
              ? 'var(--text-disabled)'
              : isPositive
              ? 'var(--money-plus)'
              : 'var(--text-main)',
          textDecoration: tx.status === 'declined' ? 'line-through' : 'none',
          flexShrink: 0,
        }}
      >
        {formatted}
      </div>
    </div>
  );
}

// 13. Card Controls Panel
export function DSCardControlsPanel({
  frozen,
  onlinePayments,
  contactless,
  atmWithdrawals,
  onToggleFreeze,
  onToggleOnline,
  onToggleContactless,
  onToggleAtm,
}: {
  frozen: boolean;
  onlinePayments: boolean;
  contactless: boolean;
  atmWithdrawals: boolean;
  onToggleFreeze: (next: boolean) => void;
  onToggleOnline: (next: boolean) => void;
  onToggleContactless: (next: boolean) => void;
  onToggleAtm: (next: boolean) => void;
}) {
  return (
    <DSCard>
      <div style={{ fontWeight: 700, fontSize: 'var(--text-size-body-md)', marginBottom: 4 }}>
        Card controls
      </div>
      <DSSwitch
        label="Freeze card"
        description="Pause all card spending immediately"
        checked={frozen}
        onChange={onToggleFreeze}
      />
      <DSSwitch
        label="Online payments"
        description="3-D Secure & e-commerce checkouts"
        checked={onlinePayments}
        onChange={onToggleOnline}
      />
      <DSSwitch
        label="Contactless & Apple Pay"
        description="In-person tap limit £100 / €50"
        checked={contactless}
        onChange={onToggleContactless}
      />
      <DSSwitch
        label="ATM cash withdrawals"
        description="£250 daily withdrawal cap"
        checked={atmWithdrawals}
        onChange={onToggleAtm}
      />
    </DSCard>
  );
}

// 14. Payee / Transfer Form
export function DSPayeeTransferForm({
  locale,
  onSubmit,
}: {
  locale: LocaleCode;
  onSubmit: (payee: string, amount: number) => void;
}) {
  const l = LOCALES[locale];
  const isSepa = l.currency === 'EUR';
  const [payee, setPayee] = useState('Sam Taylor');
  const [routing, setRouting] = useState(isSepa ? 'IE29 AIBK 9311 5212 3456 78' : '04-00-04 · 12345678');
  const [amount, setAmount] = useState('45.00');
  const [copState, setCopState] = useState<'match' | 'close' | 'mismatch'>('match');
  const [mismatchConfirmed, setMismatchConfirmed] = useState(false);

  return (
    <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 700, fontSize: 'var(--text-size-body-md)' }}>
          {l.paymentRail}
        </span>
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-brand)' }}>0ms motion locked</span>
      </div>

      <DSTextInput label="Payee name" value={payee} onChange={setPayee} />
      <DSTextInput
        label={isSepa ? 'IBAN' : 'Sort code & account number'}
        value={routing}
        onChange={setRouting}
      />
      <DSTextInput label="Amount" prefix={l.symbol} value={amount} onChange={setAmount} />

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {(['match', 'close', 'mismatch'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => {
              setCopState(st);
              setMismatchConfirmed(false);
            }}
            style={{
              padding: '4px 9px',
              borderRadius: 999,
              border: 'var(--stroke-thin) solid var(--border-light)',
              background: copState === st ? 'var(--brand-tint-bg)' : 'var(--card-bg)',
              color: copState === st ? 'var(--text-brand)' : 'var(--text-hint)',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            CoP: {st}
          </button>
        ))}
      </div>

      {copState === 'match' && (
        <DSAlert
          tone="success"
          title="Account name matches"
          body={`${payee} · ${l.paymentRail} verified`}
        />
      )}
      {copState === 'close' && (
        <DSAlert
          tone="warning"
          title="Similar name found"
          body={`Registered as "Samuel J Taylor". Check before sending money.`}
        />
      )}
      {copState === 'mismatch' && (
        <>
          <DSAlert
            tone="error"
            title="Account name does not match"
            body="This may be a scam or typo. Money sent to the wrong account may not be recovered."
          />
          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
              fontSize: 12,
              color: 'var(--text-main)',
              cursor: 'pointer',
              padding: '6px 8px',
              borderRadius: 8,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
            }}
          >
            <input
              type="checkbox"
              checked={mismatchConfirmed}
              onChange={(e) => setMismatchConfirmed(e.target.checked)}
              style={{ marginTop: 2 }}
            />
            <span>I confirm I have verified the recipient details and accept the risk.</span>
          </label>
        </>
      )}

      <DSButton
        fullWidth
        disabled={
          !payee.trim() ||
          Number.isNaN(Number(amount)) ||
          Number(amount) <= 0 ||
          (copState === 'mismatch' && !mismatchConfirmed)
        }
        onClick={() => onSubmit(payee, Number(amount))}
      >
        Send {formatMoney(Number(amount) || 0, locale)}
      </DSButton>
    </DSCard>
  );
}

// 15. Regulatory Notice Block (Strictly Locked Surface)
export function DSRegulatoryNoticeBlock({ locale }: { locale: LocaleCode }) {
  const l = LOCALES[locale];
  return (
    <div className="tb-regulatory-locked" role="note" aria-label="Regulatory protection notice">
      <ShieldCheck size={20} color="var(--icon-security-locked)" style={{ flexShrink: 0, marginTop: 2 }} />
      <div style={{ fontSize: 12, lineHeight: 1.45 }}>
        <div style={{ fontWeight: 700, marginBottom: 3 }}>{l.regulatoryTitle}</div>
        <div>{l.regulatoryBody}</div>
        <div style={{ marginTop: 6, fontWeight: 600, opacity: 0.8 }}>
          Fees · Complaints · Safeguarding Notice · Locked Platform Layer
        </div>
      </div>
    </div>
  );
}
