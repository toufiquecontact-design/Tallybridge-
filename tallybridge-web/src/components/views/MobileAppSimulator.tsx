import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import {
  Flow1BrandWarp,
  Flow2CardsRevealFreeze,
  Flow3GigPayoutViewport,
} from '../../remotion/FlowExplainers';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  Fingerprint,
  HelpCircle,
  KeyRound,
  LayoutGrid,
  MessageSquare,
  PiggyBank,
  Receipt,
  RefreshCw,
  ShieldAlert,
  Snowflake,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  buildThemeCssProperties,
  BrandId,
  ColorMode,
  CustomBrandConfig,
  LayoutMode,
  PRESET_BRANDS,
} from '../../tokens/engine';
import { formatMoney, LocaleCode, LOCALES } from '../../tokens/locales';
import {
  CardLifecycleState,
  DSAlert,
  DSBalanceHeader,
  DSBlurMeshBackground,
  DSBottomSheet,
  DSButton,
  DSCard,
  DSCardCarousel,
  DSCardControlsPanel,
  DSGlassGreetingBar,
  DSListItem,
  DSPayeeTransferForm,
  DSRegulatoryNoticeBlock,
  DSTabBar,
  DSTopAppBar,
  DSTransactionRow,
  DSVirtualDebitCard,
  resolveBrandCardArtwork,
  TransactionItem,
} from '../ds/DesignSystemComponents';
import { Tallybridge3DCardCarousel } from '../ui/3d-card-carousel';
import { EmptyActivityIllustrationSVG, GigPayoutIllustrationSVG } from '../ds/Illustrations';

interface Props {
  brand: BrandId;
  colorMode: ColorMode;
  layoutMode: LayoutMode;
  dynamicTypePct: number;
  reducedMotion: boolean;
  locale: LocaleCode;
  customConfig: CustomBrandConfig;
  themeStyle: React.CSSProperties;
}

const PARTNER_PERKS: Record<BrandId, { badge: string; title: string; subtitle: string; cta: string }> = {
  Platform: {
    badge: 'PLATFORM DEFAULT',
    title: 'Everyday account protection',
    subtitle: 'Real-time freeze, zero-fee Faster Payments & SEPA instant.',
    cta: 'View protection',
  },
  'Harbourside FC': {
    badge: 'PARTNER PERK · MATCH DAY',
    title: '10% back at the Club Shop & Concourse',
    subtitle: 'Slot-composed exclusively for Harbourside FC without forking components.',
    cta: 'Activate perk',
  },
  Unifold: {
    badge: 'PARTNER PERK · CAMPUS',
    title: 'Free Oat Milk Coffee after 5 campus taps',
    subtitle: 'Dublin & Vilnius student rewards rendered via shared Card slot.',
    cta: 'Claim campus reward',
  },
  Shiftmates: {
    badge: 'PARTNER PERK · UNION',
    title: '3p/L Fuel & EV Charge Rebate',
    subtitle: 'Exclusive gig-rider union perk delivered with shared semantic tokens.',
    cta: 'Show station QR',
  },
  Custom: {
    badge: 'PARTNER PERK · SANDBOX',
    title: 'Custom Partner Loyalty Slot',
    subtitle: 'Your brand identity slots into Card containers with zero component forks.',
    cta: 'Configure perk',
  },
};

export function MobileAppSimulator({
  brand,
  colorMode,
  layoutMode,
  dynamicTypePct,
  reducedMotion,
  locale,
  customConfig,
  themeStyle,
}: Props) {
  const l = LOCALES[locale];
  const partnerLabel = brand === 'Custom' ? customConfig.partnerName || 'Partner' : brand;
  const cardholder =
    brand === 'Unifold'
      ? 'AISTE PETRAUSKAITE'
      : brand === 'Shiftmates'
      ? 'CALLUM REID'
      : brand === 'Harbourside FC'
      ? 'JORDAN PATEL'
      : 'PRIYANKA SHAH';

  const [tab, setTabState] = useState<'home' | 'cards' | 'payments' | 'pots' | 'insights'>('home');
  const [tabDir, setTabDir] = useState<'forward' | 'back'>('forward');
  const tabOrder: Array<'home' | 'cards' | 'payments' | 'pots' | 'insights'> = [
    'home',
    'cards',
    'payments',
    'pots',
    'insights',
  ];
  const setTab = (next: 'home' | 'cards' | 'payments' | 'pots' | 'insights') => {
    setTabDir(tabOrder.indexOf(next) >= tabOrder.indexOf(tab) ? 'forward' : 'back');
    setTabState(next);
  };
  const [balance, setBalance] = useState(1284.5);
  const [pending] = useState(24.8);
  const [potBalance, setPotBalance] = useState(250.0);

  // Card state & controls
  const [cardState, setCardState] = useState<CardLifecycleState>('active');
  const [revealedCardId, setRevealedCardId] = useState<string | null>(null);
  const [active3DCardLast4, setActive3DCardLast4] = useState<string>('4821');
  const [selectedFlowVideo, setSelectedFlowVideo] = useState<'flow1' | 'flow2' | 'flow3'>('flow1');
  const [onlinePayments, setOnlinePayments] = useState(true);
  const [contactless, setContactless] = useState(true);
  const [atmWithdrawals, setAtmWithdrawals] = useState(true);

  // Sheets & journeys
  const [freezeSheetOpen, setFreezeSheetOpen] = useState(false);
  const [freezeLoading, setFreezeLoading] = useState(false);
  const [freezeError, setFreezeError] = useState(false);
  const [simulateNetworkFail, setSimulateNetworkFail] = useState(false);

  const [payoutSheetOpen, setPayoutSheetOpen] = useState(false);
  const [splitBillSheetOpen, setSplitBillSheetOpen] = useState(false);
  const [pinSheetOpen, setPinSheetOpen] = useState(false);
  const [pinRevealed, setPinRevealed] = useState(false);
  const [notifSheetOpen, setNotifSheetOpen] = useState(false);
  const [supportSheetOpen, setSupportSheetOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);
  const [hideBalance, setHideBalance] = useState(false);
  const [perkDismissed, setPerkDismissed] = useState(false);
  const [perkSheetOpen, setPerkSheetOpen] = useState(false);
  const [perkActivated, setPerkActivated] = useState(false);
  const [historySheetOpen, setHistorySheetOpen] = useState(false);
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyFilter, setHistoryFilter] = useState<'all' | 'settled' | 'pending' | 'declined'>('all');
  const [resetNotice, setResetNotice] = useState(false);

  // Edge case toggles
  const [stressLongMerchant, setStressLongMerchant] = useState(false);
  const [showEmptyState, setShowEmptyState] = useState(false);
  const [compareAllFour, setCompareAllFour] = useState(false);

  const initialTxs: TransactionItem[] = [
    {
      id: 'tx-1',
      merchant: 'Deliveroo Rider Payout · Shift #408',
      category: 'Gig payout',
      timestamp: '09:41',
      amount: 186.5,
      status: 'settled',
      hasLogo: true,
    },
    {
      id: 'tx-2',
      merchant: 'Tesco Express Piccadilly',
      category: 'Groceries',
      timestamp: '08:15',
      amount: -24.8,
      status: 'pending',
      hasLogo: true,
    },
    {
      id: 'tx-3',
      merchant: 'Transport for London',
      category: 'Travel',
      timestamp: 'Yesterday',
      amount: -8.9,
      status: 'settled',
      hasLogo: true,
    },
    {
      id: 'tx-4',
      merchant: 'Unverified Online Merchant Ltd',
      category: 'Card',
      timestamp: 'Yesterday',
      amount: -19.0,
      status: 'declined',
      hasLogo: false,
    },
  ];

  const [txs, setTxs] = useState<TransactionItem[]>(initialTxs);

  const displayedTxs = useMemo(() => {
    if (showEmptyState) return [];
    if (!stressLongMerchant) return txs;
    return [
      {
        id: 'tx-stress',
        merchant:
          'International Consolidated Artisan Coffee Roasters & Bakery Vilnius Express 24/7',
        category: 'Food & Drink',
        timestamp: 'Just now',
        amount: -4.65,
        status: 'settled' as const,
        hasLogo: false,
      },
      ...txs,
    ];
  }, [showEmptyState, stressLongMerchant, txs]);

  function handleConfirmFreeze() {
    setFreezeLoading(true);
    setFreezeError(false);
    window.setTimeout(() => {
      setFreezeLoading(false);
      if (simulateNetworkFail) {
        setFreezeError(true);
        return;
      }
      setCardState('frozen');
      setRevealedCardId(null);
      setFreezeSheetOpen(false);
    }, reducedMotion ? 10 : 450);
  }

  function handleMoveToPot(amount: number) {
    if (balance < amount) return;
    setBalance((b) => Math.round((b - amount) * 100) / 100);
    setPotBalance((p) => Math.round((p + amount) * 100) / 100);
    setTxs((prev) => [
      {
        id: `tx-pot-${Date.now()}`,
        merchant: 'Rainy Day Savings Pot',
        category: 'Internal transfer',
        timestamp: 'Just now',
        amount: -amount,
        status: 'settled',
        hasLogo: true,
      },
      ...prev,
    ]);
    setPayoutSheetOpen(false);
  }

  function handleSendPayment(payee: string, amount: number) {
    if (amount <= 0 || amount > balance) return;
    setBalance((b) => Math.round((b - amount) * 100) / 100);
    setTxs((prev) => [
      {
        id: `tx-pay-${Date.now()}`,
        merchant: payee,
        category: l.paymentRail,
        timestamp: 'Just now',
        amount: -amount,
        status: 'settled',
        hasLogo: false,
      },
      ...prev,
    ]);
    setTab('home');
  }

  const perk = PARTNER_PERKS[brand];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div className="wb-grid-2">
        {/* LEFT: Interactive iPhone Titanium Mockup */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div
            className="iphone-shell"
            style={
              layoutMode === 'Tablet'
                ? { width: 520, maxWidth: '100%' }
                : layoutMode === 'Desktop'
                ? { width: 640, maxWidth: '100%' }
                : undefined
            }
          >
          <div
            data-brand={
              brand === 'Harbourside FC'
                ? 'harbourside'
                : brand === 'Unifold'
                ? 'unifold'
                : brand === 'Shiftmates'
                ? 'shiftmates'
                : brand === 'Custom'
                ? 'custom'
                : 'platform'
            }
            className={`tb-themed ${tab === 'home' ? `tb-hero-surface ${colorMode === 'Dark' ? 'is-dark-mode' : ''}` : ''} phone-device-frame ${dynamicTypePct >= 200 ? 'is-200pct' : ''}`}
            style={themeStyle}
          >
            {tab === 'home' && <DSBlurMeshBackground />}
            <DSTopAppBar
              brandLabel={partnerLabel}
              unreadCount={2}
              statusBarOnly={tab === 'home'}
              onNotifications={() => setNotifSheetOpen(true)}
            />

            <div className="phone-screen-scroll">
              <div
                key={tab}
                className={`tb-tab-pane ${tabDir === 'back' ? 'funnel-back' : ''} ${
                  reducedMotion ? 'no-motion' : ''
                }`}
              >
              {tab === 'home' && (
                <>
                  <DSGlassGreetingBar
                    greeting={l.greeting}
                    userName={cardholder}
                    brandLabel={partnerLabel}
                    unreadCount={2}
                    onInsights={() => setTab('insights')}
                    onNotifications={() => setNotifSheetOpen(true)}
                  />

                  {/* Hero Card Balance (Solnex-inspired with privacy toggle) */}
                  <div style={{ padding: '4px 2px 2px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 12,
                        fontWeight: 600,
                        color: colorMode === 'Dark' ? '#C7CDD8' : 'var(--text-hint)',
                      }}
                    >
                      <CreditCard size={13} color={colorMode === 'Dark' ? '#E2E7F0' : 'var(--icon-brand)'} />
                      <span>{l.availableBalance}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div
                          className="tb-heading tabular"
                          style={{
                            fontSize: 31,
                            fontWeight: 700,
                            letterSpacing: '-0.03em',
                            color: colorMode === 'Dark' ? '#FFFFFF' : 'var(--text-main)',
                          }}
                        >
                          {hideBalance
                            ? `${l.symbol} ••••`
                            : (() => {
                                const formatted = formatMoney(balance, locale);
                                const dotIdx = formatted.lastIndexOf('.');
                                if (dotIdx === -1) return formatted;
                                return (
                                  <>
                                    {formatted.slice(0, dotIdx)}
                                    <span style={{ color: colorMode === 'Dark' ? '#B0B8C7' : 'var(--text-hint)' }}>
                                      {formatted.slice(dotIdx)}
                                    </span>
                                  </>
                                );
                              })()}
                        </div>
                        <button
                          type="button"
                          aria-label={hideBalance ? 'Show balance' : 'Hide balance'}
                          onClick={() => setHideBalance((v) => !v)}
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 999,
                            border: 'var(--stroke-thin) solid var(--border-light)',
                            background: 'var(--card-bg)',
                            color: 'var(--icon-hint)',
                            display: 'grid',
                            placeItems: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {hideBalance ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                      </div>
                      <span
                        className="tabular"
                        style={{
                          fontSize: 11.5,
                          fontWeight: 600,
                          padding: '3px 8px',
                          borderRadius: 999,
                          background: 'var(--card-bg)',
                          border: 'var(--stroke-thin) solid var(--border-light)',
                          color: 'var(--text-sub)',
                        }}
                      >
                        {formatMoney(pending, locale)} {l.pendingSuffix}
                      </span>
                    </div>
                  </div>

                  {/* Cards Horizontal Scroll Carousel + Brand-Matched Glass-Sphere Art & Pattern Finishes */}
                  {(() => {
                    const isLight = colorMode === 'Light';
                    const brandArt = resolveBrandCardArtwork(brand, colorMode);

                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span className="tb-heading" style={{ fontSize: 14, fontWeight: 700 }}>
                            {l.yourCards}
                          </span>
                          <button
                            type="button"
                            onClick={() => setTab('cards')}
                            style={{
                              border: 0,
                              background: 'transparent',
                              color: 'var(--text-brand)',
                              fontSize: 12,
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            {l.seeAll} &rsaquo;
                          </button>
                        </div>
                        <DSCardCarousel
                          reducedMotion={reducedMotion}
                          cards={[
                            {
                              id: 'debit',
                              label: 'Everyday Debit Card',
                              subtitle: partnerLabel.toUpperCase(),
                              last4: '8160',
                              expiry: '12/28',
                              network: 'VISA',
                              tone: 'brand',
                              frozen: cardState !== 'active',
                              backgroundImage: resolveBrandCardArtwork(brand, colorMode, 'debit'),
                              lightSurface: isLight,
                              designStyle: 'spheres',
                              onClick: () => setTab('cards'),
                            },
                            {
                              id: 'pot',
                              label: 'Emergency Tax Pot',
                              subtitle: 'SAVINGS POT',
                              amount: hideBalance ? `${l.symbol} ••••` : formatMoney(potBalance, locale),
                              last4: '9899',
                              expiry: 'INSTANT',
                              network: 'MC',
                              tone: 'obsidian',
                              backgroundImage: resolveBrandCardArtwork(brand, colorMode, 'pot'),
                              lightSurface: isLight,
                              designStyle: 'ripple',
                              onClick: () => setTab('pots'),
                            },
                            {
                              id: 'virtual',
                              label: 'Online Virtual Card',
                              subtitle: 'SINGLE-USE SAFE',
                              last4: '4821',
                              expiry: '08/29',
                              network: 'VISA',
                              tone: 'slate',
                              frozen: cardState !== 'active',
                              backgroundImage: resolveBrandCardArtwork(brand, colorMode, 'virtual'),
                              lightSurface: isLight,
                              designStyle: 'silk',
                              onClick: () => setTab('cards'),
                            },
                          ]}
                        />
                      </div>
                    );
                  })()}

                  {/* Single-Row 4-Action Pill Strip (Solnex + Finto) */}
                  <div className="tb-action-pill-row">
                    {[
                      { label: l.quickActions.send, Icon: ArrowUpRight, onClick: () => setTab('payments') },
                      { label: l.quickActions.save, Icon: PiggyBank, onClick: () => setPayoutSheetOpen(true) },
                      { label: l.quickActions.freeze, Icon: Snowflake, onClick: () => { setTab('cards'); setFreezeSheetOpen(true); } },
                      { label: l.quickActions.split, Icon: Users, onClick: () => setSplitBillSheetOpen(true) },
                    ].map(({ label, Icon, onClick }) => (
                      <button key={label} type="button" onClick={onClick} className="tb-quick-btn">
                        <Icon size={17} color="var(--icon-brand)" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Finto-style Dismissible Partner Perk / Coupon Card */}
                  {!perkDismissed && (
                    <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 6, position: 'relative' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            padding: '3px 8px',
                            borderRadius: 999,
                            background: 'var(--brand-tint-bg)',
                            color: 'var(--text-brand)',
                          }}
                        >
                          <Sparkles size={11} strokeWidth={2} />
                          {perk.badge}
                        </div>
                        <button
                          type="button"
                          aria-label="Dismiss partner perk"
                          onClick={() => setPerkDismissed(true)}
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 999,
                            border: 0,
                            background: 'transparent',
                            color: 'var(--icon-hint)',
                            display: 'grid',
                            placeItems: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="tb-heading" style={{ fontSize: 14.5, fontWeight: 700 }}>
                        {perk.title}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-sub)', lineHeight: 1.45 }}>
                        {perk.subtitle}
                      </div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                        <DSButton size="sm" variant="primary" onClick={() => setPerkSheetOpen(true)}>
                          {perkActivated ? `${perk.cta} ✓` : perk.cta}
                        </DSButton>
                        <DSButton size="sm" variant="tertiary" onClick={() => setSupportSheetOpen(true)}>
                          Support
                        </DSButton>
                      </div>
                    </DSCard>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h4 className="tb-heading" style={{ fontSize: 'var(--text-size-title)', fontWeight: 700 }}>
                      {l.recentActivity}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setHistorySheetOpen(true)}
                      style={{
                        border: 0,
                        background: 'transparent',
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'var(--text-brand)',
                        cursor: 'pointer',
                      }}
                    >
                      {l.seeAll} &rsaquo;
                    </button>
                  </div>

                  {displayedTxs.length === 0 ? (
                    <DSCard style={{ textAlign: 'center', padding: '22px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <EmptyActivityIllustrationSVG />
                      <div style={{ fontWeight: 700, marginTop: 8 }}>No transactions yet</div>
                      <div style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 4 }}>
                        Your card taps and {l.paymentRail} payouts appear here instantly.
                      </div>
                    </DSCard>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {displayedTxs.map((tx) => (
                        <DSTransactionRow
                          key={tx.id}
                          tx={tx}
                          locale={locale}
                          onClick={() => setSelectedTx(tx)}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}

              {tab === 'cards' && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <h2 className="tb-heading" style={{ fontSize: 'var(--text-size-h2)', fontWeight: 700 }}>
                      {l.yourCards}
                    </h2>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 11,
                        fontWeight: 600,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: 'var(--brand-tint-bg)',
                        color: 'var(--text-brand)',
                      }}
                    >
                      <RefreshCw size={11} strokeWidth={2} /> Synced
                    </span>
                  </div>

                  {/* 3D Stacked Card Carousel with flip-to-reveal & pause-on-reveal */}
                  <div className="tb-cred-stage">
                    <Tallybridge3DCardCarousel
                      reducedMotion={reducedMotion}
                      revealedCardId={revealedCardId}
                      onToggleReveal={(id) =>
                        setRevealedCardId((prev) => (prev === id ? null : id))
                      }
                      onActiveCardChange={(c) => setActive3DCardLast4(c.last4)}
                      cards={[
                        {
                          id: 'everyday-debit',
                          partnerName: partnerLabel,
                          subtitle: partnerLabel.toUpperCase(),
                          label: 'DEBIT · EVERYDAY',
                          last4: '4821',
                          pan: '4532  8910  2241  4821',
                          expiry: '08/29',
                          cvv: '714',
                          cardholderName: cardholder,
                          network: 'VISA',
                          state: cardState,
                          lightSurface: colorMode === 'Light',
                          designStyle: 'spheres',
                          backgroundImage: resolveBrandCardArtwork(brand, colorMode, 'debit'),
                        },
                        {
                          id: 'online-virtual',
                          partnerName: partnerLabel,
                          subtitle: 'SINGLE-USE SAFE',
                          label: 'VIRTUAL · ONLINE',
                          last4: '8160',
                          pan: '4916  3402  7781  8160',
                          expiry: '12/28',
                          cvv: '392',
                          cardholderName: cardholder,
                          network: 'VISA',
                          state: cardState,
                          lightSurface: colorMode === 'Light',
                          designStyle: 'silk',
                          backgroundImage: resolveBrandCardArtwork(brand, colorMode, 'virtual'),
                        },
                        {
                          id: 'travel-reserve',
                          partnerName: partnerLabel,
                          subtitle: 'SAVINGS POT',
                          label: 'RESERVE · ZERO FX',
                          last4: '9899',
                          pan: '5412  7590  1104  9899',
                          expiry: '04/30',
                          cvv: '608',
                          cardholderName: cardholder,
                          network: 'MC',
                          state: cardState,
                          lightSurface: colorMode === 'Light',
                          designStyle: 'ripple',
                          backgroundImage: resolveBrandCardArtwork(brand, colorMode, 'pot'),
                        },
                      ]}
                    />
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '2px 4px',
                        fontSize: 11.5,
                        color: 'var(--text-hint)',
                      }}
                    >
                      <span>{cardState === 'active' ? 'Instant contactless & online' : 'Card spend paused'}</span>
                      <span className="mono tabular" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                        •••• {active3DCardLast4}
                      </span>
                    </div>
                  </div>

                  {cardState === 'frozen' && (
                    <DSAlert
                      tone="info"
                      title={l.frozenHeadline}
                      body={l.frozenBody}
                      actionLabel={l.orderReplacement}
                      onAction={() => setCardState('expired_pending')}
                    />
                  )}

                  {cardState === 'expired_pending' && (
                    <DSAlert
                      tone="warning"
                      title="Frozen & Expired · replacement on its way"
                      body="Your old card remains locked. Replacement arrives 28 June. Direct Debits still work."
                      actionLabel="Reset to active demo"
                      onAction={() => setCardState('active')}
                    />
                  )}

                  <div className="tb-action-grid">
                    {cardState === 'active' ? (
                      <DSButton
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          setFreezeError(false);
                          setFreezeSheetOpen(true);
                        }}
                      >
                        {l.freezeCard}
                      </DSButton>
                    ) : (
                      <DSButton
                        variant="primary"
                        size="sm"
                        disabled={cardState === 'expired_pending'}
                        onClick={() => setCardState('active')}
                      >
                        {l.unfreezeCard}
                      </DSButton>
                    )}
                    <DSButton
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setPinRevealed(false);
                        setPinSheetOpen(true);
                      }}
                    >
                      <KeyRound size={14} /> View PIN
                    </DSButton>
                  </div>

                  <DSCardControlsPanel
                    frozen={cardState !== 'active'}
                    onlinePayments={onlinePayments}
                    contactless={contactless}
                    atmWithdrawals={atmWithdrawals}
                    onToggleFreeze={(next) => {
                      if (next) {
                        setFreezeError(false);
                        setFreezeSheetOpen(true);
                      } else if (cardState === 'frozen') {
                        setCardState('active');
                      }
                    }}
                    onToggleOnline={setOnlinePayments}
                    onToggleContactless={setContactless}
                    onToggleAtm={setAtmWithdrawals}
                  />
                </>
              )}

              {tab === 'payments' && (
                <>
                  <h2 className="tb-heading" style={{ fontSize: 'var(--text-size-h2)', fontWeight: 700 }}>
                    {l.sendMoney}
                  </h2>
                  <DSPayeeTransferForm locale={locale} onSubmit={handleSendPayment} />
                  <DSRegulatoryNoticeBlock locale={locale} />
                </>
              )}

              {tab === 'pots' && (
                <>
                  <h2 className="tb-heading" style={{ fontSize: 'var(--text-size-h2)', fontWeight: 700 }}>
                    Savings Pots
                  </h2>
                  <DSCard raised>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 999,
                          background: 'var(--brand-tint-bg)',
                          color: 'var(--icon-brand)',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <PiggyBank size={20} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700 }}>Emergency Tax & Bike Pot</div>
                        <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>
                          Goal: {formatMoney(500, locale)} · Instant access
                        </div>
                      </div>
                    </div>

                    <div
                      className="tb-heading tabular"
                      style={{ fontSize: 28, fontWeight: 700, marginTop: 14 }}
                    >
                      {formatMoney(potBalance, locale)}
                    </div>

                    <div
                      style={{
                        height: 8,
                        borderRadius: 999,
                        background: 'var(--input-bg)',
                        marginTop: 10,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.min(100, (potBalance / 500) * 100)}%`,
                          height: '100%',
                          background: 'var(--button-primary-bg)',
                        }}
                      />
                    </div>

                    <div className="tb-action-grid" style={{ marginTop: 14 }}>
                      <DSButton size="sm" onClick={() => handleMoveToPot(50)}>
                        Add {formatMoney(50, locale)}
                      </DSButton>
                      <DSButton size="sm" variant="secondary" onClick={() => handleMoveToPot(25)}>
                        Add {formatMoney(25, locale)}
                      </DSButton>
                    </div>
                  </DSCard>
                  <DSRegulatoryNoticeBlock locale={locale} />
                </>
              )}

              {tab === 'insights' && (
                <>
                  <h2 className="tb-heading" style={{ fontSize: 'var(--text-size-h2)', fontWeight: 700 }}>
                    Spending Insights
                  </h2>
                  <DSCard>
                    <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Monthly spend · June</div>
                    <div className="tb-heading tabular" style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
                      {formatMoney(642.4, locale)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                      {[
                        { cat: 'Groceries & Fuel', pct: 46, amt: 295.5, tone: 'var(--button-primary-bg)' },
                        { cat: 'Transport & Tolls', pct: 28, amt: 179.9, tone: 'var(--status-info-icon)' },
                        { cat: 'Eating out & Split bills', pct: 18, amt: 115.6, tone: 'var(--status-success-icon)' },
                        { cat: 'Subscriptions', pct: 8, amt: 51.4, tone: 'var(--status-warning-icon)' },
                      ].map((row) => (
                        <div key={row.cat}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: 12,
                              marginBottom: 4,
                            }}
                          >
                            <span style={{ fontWeight: 600 }}>{row.cat}</span>
                            <span className="tabular" style={{ color: 'var(--text-sub)' }}>
                              {formatMoney(row.amt, locale)} ({row.pct}%)
                            </span>
                          </div>
                          <div style={{ height: 7, borderRadius: 999, background: 'var(--input-bg)' }}>
                            <div
                              style={{
                                width: `${row.pct}%`,
                                height: '100%',
                                borderRadius: 999,
                                background: row.tone,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </DSCard>
                  <DSListItem
                    icon={<Users size={17} />}
                    title="Split a bill with friends"
                    subtitle="Send instant payment requests"
                    onClick={() => setSplitBillSheetOpen(true)}
                  />
                  <DSListItem
                    icon={<HelpCircle size={17} />}
                    title="24/7 Safeguarding Support"
                    subtitle="Protected chat · average reply < 2m"
                    onClick={() => setSupportSheetOpen(true)}
                  />
                </>
              )}
              </div>
            </div>

            <DSTabBar activeTab={tab} onSelect={setTab} locale={locale} />
            <div className="iphone-home-indicator" aria-hidden="true" />

            {/* Bottom Sheets */}
            <DSBottomSheet
              open={freezeSheetOpen}
              title="Freeze this card?"
              onClose={() => setFreezeSheetOpen(false)}
            >
              <div style={{ fontSize: 13, color: 'var(--text-sub)' }}>
                New card payments will stop immediately. Direct Debits and bank transfers continue to work.
              </div>
              {freezeError && (
                <DSAlert
                  tone="error"
                  title="Card not frozen · Connection lost"
                  body="Your card is still active until we confirm it is frozen. Retry or contact urgent support."
                />
              )}
              <DSButton fullWidth loading={freezeLoading} onClick={handleConfirmFreeze}>
                <Fingerprint size={17} /> {freezeError ? 'Retry freeze' : 'Freeze with biometrics'}
              </DSButton>
              <DSButton fullWidth variant="secondary" onClick={() => setFreezeSheetOpen(false)}>
                Cancel · keep card active
              </DSButton>
            </DSBottomSheet>

            <DSBottomSheet
              open={payoutSheetOpen}
              title="Gig Payout Detail"
              onClose={() => setPayoutSheetOpen(false)}
            >
              <DSCard style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Payer</div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>Deliveroo UK Ltd · Rider Settlements</div>
                  <div className="tb-heading tabular" style={{ fontSize: 26, fontWeight: 700, marginTop: 8 }}>
                    +{formatMoney(186.5, locale)}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--status-success-text)', marginTop: 4 }}>
                    Settled via {l.paymentRail} · 09:41
                  </div>
                </div>
                <GigPayoutIllustrationSVG />
              </DSCard>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[10, 20].map((pct) => {
                  const splitAmt = Math.round(186.5 * (pct / 100) * 100) / 100;
                  return (
                    <DSButton
                      key={pct}
                      size="sm"
                      variant="secondary"
                      onClick={() => handleMoveToPot(splitAmt)}
                    >
                      Save {pct}% ({formatMoney(splitAmt, locale)})
                    </DSButton>
                  );
                })}
              </div>
              <DSButton fullWidth onClick={() => handleMoveToPot(50)}>
                <PiggyBank size={16} /> Move {formatMoney(50, locale)} to Savings Pot
              </DSButton>
            </DSBottomSheet>

            <DSBottomSheet
              open={perkSheetOpen}
              title={perk.badge}
              onClose={() => setPerkSheetOpen(false)}
            >
              <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="tb-heading" style={{ fontSize: 16, fontWeight: 700 }}>
                  {perk.title}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-sub)', lineHeight: 1.45 }}>
                  {perk.subtitle}
                </div>
                {perkActivated && (
                  <DSAlert
                    tone="success"
                    title="Perk active on your card"
                    body="Eligible taps automatically apply this partner reward at checkout."
                  />
                )}
              </DSCard>
              <DSButton
                fullWidth
                variant={perkActivated ? 'secondary' : 'primary'}
                onClick={() => setPerkActivated((v) => !v)}
              >
                {perkActivated ? 'Activated ✓ (Tap to pause)' : perk.cta}
              </DSButton>
            </DSBottomSheet>

            <DSBottomSheet
              open={historySheetOpen}
              title={l.recentActivity}
              onClose={() => setHistorySheetOpen(false)}
            >
              <input
                type="search"
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Search merchant or category…"
                aria-label="Search transactions"
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-main)',
                  fontSize: 13,
                }}
              />
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {(['all', 'settled', 'pending', 'declined'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setHistoryFilter(status)}
                    className={`ctrl-btn ${historyFilter === status ? 'active' : ''}`}
                    style={{ fontSize: 11, padding: '4px 10px', textTransform: 'capitalize' }}
                  >
                    {status}
                  </button>
                ))}
              </div>
              {(() => {
                const q = historyQuery.trim().toLowerCase();
                const filtered = displayedTxs.filter((tx) => {
                  if (historyFilter !== 'all' && tx.status !== historyFilter) return false;
                  if (!q) return true;
                  return (
                    tx.merchant.toLowerCase().includes(q) ||
                    tx.category.toLowerCase().includes(q)
                  );
                });
                if (filtered.length === 0) {
                  return (
                    <DSCard style={{ textAlign: 'center', padding: '18px 12px' }}>
                      <div style={{ fontWeight: 700 }}>No matching transactions</div>
                      <div style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 4 }}>
                        Try clearing your search or status filter.
                      </div>
                    </DSCard>
                  );
                }
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 280, overflowY: 'auto' }}>
                    {filtered.map((tx) => (
                      <DSListItem
                        key={tx.id}
                        title={tx.merchant}
                        subtitle={`${tx.category} · ${tx.timestamp} · ${tx.status}`}
                        trailing={formatMoney(tx.amount, locale)}
                        onClick={() => {
                          setHistorySheetOpen(false);
                          setSelectedTx(tx);
                        }}
                      />
                    ))}
                  </div>
                );
              })()}
            </DSBottomSheet>

            <DSBottomSheet
              open={splitBillSheetOpen}
              title="Split bill · Optional Component"
              onClose={() => setSplitBillSheetOpen(false)}
            >
              <div style={{ fontSize: 13, color: 'var(--text-sub)' }}>
                Splitting {formatMoney(42.0, locale)} dinner evenly with 2 friends (
                {formatMoney(14.0, locale)} each):
              </div>
              <DSListItem title="Lina Kazlauskaitė" trailing={formatMoney(14, locale)} showChevron={false} />
              <DSListItem title="Conor Murphy" trailing={formatMoney(14, locale)} showChevron={false} />
              <DSButton fullWidth onClick={() => setSplitBillSheetOpen(false)}>
                Send 2 split requests
              </DSButton>
            </DSBottomSheet>

            <DSBottomSheet
              open={pinSheetOpen}
              title="Card PIN Reveal"
              onClose={() => setPinSheetOpen(false)}
            >
              <DSAlert
                tone="info"
                title="Biometric verification required"
                body="Never share your 4-digit PIN. Auto-hides when dismissed."
              />
              {pinRevealed ? (
                <DSCard style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>YOUR CARD PIN</div>
                  <div className="mono" style={{ fontSize: 30, fontWeight: 700, letterSpacing: '0.35em', marginTop: 6 }}>
                    7392
                  </div>
                </DSCard>
              ) : (
                <DSButton fullWidth onClick={() => setPinRevealed(true)}>
                  <Fingerprint size={16} /> Authenticate to reveal PIN
                </DSButton>
              )}
            </DSBottomSheet>

            <DSBottomSheet
              open={notifSheetOpen}
              title="Notification Centre"
              onClose={() => setNotifSheetOpen(false)}
            >
              <DSAlert
                tone="success"
                title="Payout landed"
                body={`+${formatMoney(186.5, locale)} received from Deliveroo`}
              />
              <DSAlert
                tone="warning"
                title="Declined payment blocked"
                body="Unverified merchant attempt was auto-blocked."
              />
            </DSBottomSheet>

            <DSBottomSheet
              open={supportSheetOpen}
              title="Tallybridge Support"
              onClose={() => setSupportSheetOpen(false)}
            >
              <DSAlert
                tone="info"
                title="Shared platform safety desk"
                body="All card fraud & FCA safeguarding queries route to one audited specialist team across partners."
              />
              <DSButton fullWidth onClick={() => setSupportSheetOpen(false)}>
                Start encrypted chat
              </DSButton>
            </DSBottomSheet>

            <DSBottomSheet
              open={Boolean(selectedTx)}
              title="Transaction details"
              onClose={() => setSelectedTx(null)}
            >
              {selectedTx && (
                <div className="tb-money-surface" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, wordBreak: 'break-word' }}>
                        {selectedTx.merchant}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 2 }}>
                        {selectedTx.category} · {selectedTx.timestamp}
                      </div>
                    </div>
                    <div
                      className="tabular"
                      style={{
                        fontWeight: 700,
                        fontSize: 18,
                        flexShrink: 0,
                        color: selectedTx.amount >= 0 ? 'var(--status-success-text)' : 'var(--text-main)',
                      }}
                    >
                      {selectedTx.amount >= 0 ? '+' : ''}
                      {formatMoney(selectedTx.amount, locale)}
                    </div>
                  </div>

                  <DSAlert
                    tone={selectedTx.status === 'settled' ? 'success' : 'warning'}
                    title={selectedTx.status === 'settled' ? 'Cleared & available' : 'Pending authorisation'}
                    body={
                      selectedTx.status === 'settled'
                        ? `Settled via ${l.paymentRail}. Funds are included in your available balance.`
                        : 'Held by merchant. Available balance excludes pending holds until settled.'
                    }
                  />

                  {selectedTx.hasLogo === false && (
                    <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>
                      Merchant icon unavailable: rendered with neutral platform fallback glyph.
                    </div>
                  )}

                  {selectedTx.amount > 0 && selectedTx.status === 'settled' && (
                    <DSButton
                      fullWidth
                      onClick={() => {
                        setSelectedTx(null);
                        setPayoutSheetOpen(true);
                      }}
                    >
                      Move {formatMoney(50, locale)} to Emergency Pot
                    </DSButton>
                  )}

                  <DSButton variant="secondary" fullWidth onClick={() => setSelectedTx(null)}>
                    Done
                  </DSButton>
                </div>
              )}
            </DSBottomSheet>
          </div>
          </div>
          <div style={{ fontSize: 12, color: '#9aa3b2' }}>
            Live {partnerLabel} · {colorMode} · {dynamicTypePct}% Type · {l.label}
          </div>
        </div>

        {/* RIGHT: Key Journey Triggers & Edge Case Stress Controls (macOS 27 / iOS 27 Apple Settings Style) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>User Journeys (Page 15)</h3>
              <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2', lineHeight: 1.45 }}>
                Trigger each Brief F3 user flow on the phone preview without changing component code.
              </p>
            </div>
            <div className="apple-inset-group">
              {[
                {
                  title: '1. Callum Payout → £50 Pot',
                  subtitle: 'Inspect settled gig payout & move £50 with 0ms motion',
                  Icon: PiggyBank,
                  accent: '#30d158',
                  onClick: () => {
                    setTab('home');
                    setPayoutSheetOpen(true);
                  },
                },
                {
                  title: '2. Aiste Lost-Card Freeze',
                  subtitle: 'Biometric confirmation & instant frozen card state',
                  Icon: ShieldAlert,
                  accent: '#ff453a',
                  onClick: () => {
                    setTab('cards');
                    setFreezeSheetOpen(true);
                  },
                },
                {
                  title: '3. CoP + Locked Regulatory Notice',
                  subtitle: 'Payee verification & locked 0px FCA safeguarding block',
                  Icon: Check,
                  accent: '#2b3fd6',
                  onClick: () => setTab('payments'),
                },
                {
                  title: '4. Insights & Split Bill',
                  subtitle: 'Category spend breakdown & friend payment request',
                  Icon: Sparkles,
                  accent: '#bf5af2',
                  onClick: () => setTab('insights'),
                },
              ].map(({ title, subtitle, Icon, accent, onClick }) => (
                <button key={title} type="button" onClick={onClick} className="apple-action-row">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <span
                      className="apple-icon-badge"
                      style={{ width: 26, height: 26, borderRadius: 7, background: accent, color: '#ffffff' }}
                    >
                      <Icon size={14} strokeWidth={2} />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#f4f5f7' }}>
                        {title}
                      </span>
                      <span style={{ display: 'block', fontSize: 11.5, color: '#8f98a8' }}>
                        {subtitle}
                      </span>
                    </span>
                  </span>
                  <span style={{ fontSize: 16, color: '#7d8596', flexShrink: 0 }}>&rsaquo;</span>
                </button>
              ))}
            </div>
          </div>

          <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>Edge-Case Checks</h3>
              <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2' }}>
                Toggle stress states on the live app:
              </p>
            </div>
            <div className="apple-inset-group">
              {[
                {
                  label: '60-char merchant + missing logo',
                  checked: stressLongMerchant,
                  onToggle: () => {
                    setStressLongMerchant((v) => !v);
                    setTab('home');
                  },
                },
                {
                  label: 'Frozen + Expired + Replacement',
                  checked: cardState === 'expired_pending',
                  onToggle: () => {
                    setCardState((s) => (s === 'expired_pending' ? 'active' : 'expired_pending'));
                    setTab('cards');
                  },
                },
                {
                  label: 'Simulate freeze connection error',
                  checked: simulateNetworkFail,
                  onToggle: () => {
                    setSimulateNetworkFail((v) => !v);
                    setTab('cards');
                  },
                },
                {
                  label: 'Empty state (0 transactions)',
                  checked: showEmptyState,
                  onToggle: () => {
                    setShowEmptyState((v) => !v);
                    setTab('home');
                  },
                },
              ].map((item) => (
                <div key={item.label} className="apple-setting-row-inline" style={{ padding: '8px 10px' }}>
                  <span style={{ fontSize: 13, color: '#e4e8f0', fontWeight: 500 }}>
                    {item.label}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.checked}
                    aria-label={item.label}
                    onClick={item.onToggle}
                    className="apple-switch"
                  >
                    <span className="apple-switch-thumb" />
                  </button>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="ctrl-btn"
                style={{ border: '1px solid rgba(255, 255, 255, 0.12)', background: 'rgba(255, 255, 255, 0.04)' }}
                onClick={() => {
                  setBalance(1284.5);
                  setPotBalance(250);
                  setTxs(initialTxs);
                  setCardState('active');
                  setRevealedCardId(null);
                  setOnlinePayments(true);
                  setContactless(true);
                  setAtmWithdrawals(true);
                  setStressLongMerchant(false);
                  setShowEmptyState(false);
                  setSimulateNetworkFail(false);
                  setFreezeError(false);
                  setPerkDismissed(false);
                  setPerkActivated(false);
                  setHideBalance(false);
                  setTab('home');
                  setResetNotice(true);
                  window.setTimeout(() => setResetNotice(false), 2200);
                }}
              >
                <RefreshCw size={13} /> {resetNotice ? 'Simulator Reset ✓' : 'Reset Simulator State'}
              </button>
              <button
                type="button"
                className={`ctrl-btn ${compareAllFour ? 'active' : ''}`}
                style={{ border: '1px solid rgba(255, 255, 255, 0.12)' }}
                onClick={() => setCompareAllFour((v) => !v)}
              >
                <AlertCircle size={13} /> {compareAllFour ? 'Hide' : 'Show'} 4-Partner Live Comparison Strip
              </button>
            </div>
          </div>

          {/* Flow Explainer Videos (Remotion Player) */}
          <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <h3 style={{ margin: '0 0 2px', fontSize: 16 }}>Flow Explainer Videos (Remotion)</h3>
                <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2' }}>
                  Click-zoom walkthroughs explaining Why, What &amp; How for each flow:
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { id: 'flow1' as const, label: '1. Brand & Warp' },
                { id: 'flow2' as const, label: '2. Cards Flip & Freeze' },
                { id: 'flow3' as const, label: '3. Payout & 360×800' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedFlowVideo(item.id)}
                  className={`ctrl-btn ${selectedFlowVideo === item.id ? 'active' : ''}`}
                  style={{
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    fontSize: 12,
                    padding: '6px 10px',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                background: '#0B0F17',
              }}
            >
              <Player
                key={selectedFlowVideo}
                component={
                  selectedFlowVideo === 'flow1'
                    ? Flow1BrandWarp
                    : selectedFlowVideo === 'flow2'
                    ? Flow2CardsRevealFreeze
                    : Flow3GigPayoutViewport
                }
                durationInFrames={240}
                fps={30}
                compositionWidth={960}
                compositionHeight={540}
                controls
                loop
                style={{ width: '100%', aspectRatio: '16 / 9' }}
              />
            </div>
          </div>

          {/* Side-by-side 4-Partner Matrix */}
          {compareAllFour && (
            <div className="wb-panel">
              <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>
                Same Components · 4 Brand Modes Live ({colorMode})
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: 12,
                }}
              >
                {PRESET_BRANDS.map((b) => {
                  const st = buildThemeCssProperties(
                    b,
                    colorMode,
                    layoutMode,
                    100,
                    reducedMotion
                  ) as React.CSSProperties;
                  return (
                    <div
                      key={b}
                      className="tb-themed"
                      style={{
                        ...st,
                        borderRadius: 14,
                        padding: 12,
                        border: '1px solid var(--border-light)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="tb-heading" style={{ fontWeight: 700, fontSize: 14 }}>
                          {b}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--text-brand)', fontWeight: 600 }}>
                          {colorMode}
                        </span>
                      </div>
                      <DSVirtualDebitCard
                        partnerName={b}
                        cardholderName="CARDHOLDER"
                        state="active"
                      />
                      <DSButton size="sm" fullWidth>
                        Send money
                      </DSButton>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
