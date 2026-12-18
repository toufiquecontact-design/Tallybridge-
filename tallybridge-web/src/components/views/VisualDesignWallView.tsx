import React, { useState } from 'react';
import { Fingerprint, PiggyBank, ShieldCheck, Snowflake } from 'lucide-react';
import {
  buildThemeCssProperties,
  BrandId,
  ColorMode,
  CustomBrandConfig,
  LayoutMode,
  PRESET_BRANDS,
} from '../../tokens/engine';
import { LocaleCode } from '../../tokens/locales';
import {
  DSAlert,
  DSBalanceHeader,
  DSButton,
  DSCard,
  DSCardControlsPanel,
  DSPayeeTransferForm,
  DSRegulatoryNoticeBlock,
  DSTabBar,
  DSTopAppBar,
  DSTransactionRow,
  DSVirtualDebitCard,
  resolveBrandCardArtwork,
} from '../ds/DesignSystemComponents';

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

export function VisualDesignWallView({
  brand,
  colorMode,
  layoutMode,
  dynamicTypePct,
  reducedMotion,
  locale,
  customConfig,
  themeStyle,
}: Props) {
  const [journeyFilter, setJourneyFilter] = useState<'all' | 'freeze' | 'payout' | 'partners'>('all');
  const partnerLabel = brand === 'Custom' ? customConfig.partnerName || 'Partner' : brand;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        className="wb-panel"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: '#9ca6ec', fontWeight: 600 }}>
            10. VISUAL DESIGN · PAGE 15 USER FLOWS
          </div>
          <h2 style={{ margin: '4px 0', fontSize: 22 }}>
            User Flow Storyboards and 4-Partner Parity
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: '#9aa3b2' }}>
            Shows each flow from Figma Page 10 and Page 15 side by side in {brand} ({colorMode}) so you can inspect every step on one screen.
          </p>
        </div>

        <div className="ctrl-group">
          {[
            { id: 'all', label: 'All Flows (3)' },
            { id: 'freeze', label: 'Freeze Card' },
            { id: 'payout', label: 'Gig Payout' },
            { id: 'partners', label: '4 Partners' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`ctrl-btn ${journeyFilter === item.id ? 'active' : ''}`}
              onClick={() => setJourneyFilter(item.id as typeof journeyFilter)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Journey 1: Freezing a Lost Card (5 screens) */}
      {(journeyFilter === 'all' || journeyFilter === 'freeze') && (
        <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: 17 }}>
              Aiste: Freeze a Lost Card &amp; Combined Safety States
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2' }}>
              Card Controls → Biometric Confirm → Frozen → Expired + Replacement → Connection Failure
            </p>
          </div>

          <div className="storyboard-row">
            {/* Step 1 */}
            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="1 · Active Card" />
              <div className="phone-screen-scroll">
                <DSVirtualDebitCard
                  partnerName={partnerLabel}
                  cardholderName="AISTE PETRAUSKAITE"
                  state="active"
                  backgroundImage={resolveBrandCardArtwork(brand, colorMode)}
                  lightSurface={colorMode === 'Light'}
                />
                <DSCardControlsPanel
                  frozen={false}
                  onlinePayments
                  contactless
                  atmWithdrawals
                  onToggleFreeze={() => {}}
                  onToggleOnline={() => {}}
                  onToggleContactless={() => {}}
                  onToggleAtm={() => {}}
                />
              </div>
              <DSTabBar activeTab="cards" onSelect={() => {}} locale={locale} />
            </div>

            {/* Step 2 */}
            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="2 · Confirm Freeze" />
              <div className="phone-screen-scroll" style={{ justifyContent: 'space-between' }}>
                <DSVirtualDebitCard
                  partnerName={partnerLabel}
                  cardholderName="AISTE PETRAUSKAITE"
                  state="active"
                  backgroundImage={resolveBrandCardArtwork(brand, colorMode)}
                  lightSurface={colorMode === 'Light'}
                />
                <DSCard raised style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>Freeze this card?</div>
                  <div style={{ fontSize: 12, color: 'var(--text-sub)' }}>
                    New card payments stop immediately. Direct Debits keep working.
                  </div>
                  <DSButton size="sm" fullWidth>
                    <Fingerprint size={15} /> Freeze with biometrics
                  </DSButton>
                  <DSButton size="sm" variant="secondary" fullWidth>
                    Cancel · keep active
                  </DSButton>
                </DSCard>
              </div>
            </div>

            {/* Step 3 */}
            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="3 · Card Frozen" />
              <div className="phone-screen-scroll">
                <DSVirtualDebitCard partnerName={partnerLabel} cardholderName="AISTE PETRAUSKAITE" state="frozen" />
                <DSAlert
                  tone="info"
                  title="Your card is frozen"
                  body="New card payments are blocked. Your account is still available."
                />
                <DSButton size="sm" fullWidth>
                  Unfreeze card
                </DSButton>
                <DSButton size="sm" variant="secondary" fullWidth>
                  Order a replacement
                </DSButton>
              </div>
            </div>

            {/* Step 4: Combined edge case */}
            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="4 · Combined States" />
              <div className="phone-screen-scroll">
                <DSVirtualDebitCard
                  partnerName={partnerLabel}
                  cardholderName="AISTE PETRAUSKAITE"
                  state="expired_pending"
                />
                <DSAlert
                  tone="warning"
                  title="Expired · replacement on its way"
                  body="Your old card remains frozen. Replacement arrives 28 June."
                />
                <DSButton size="sm" variant="secondary" fullWidth>
                  <Snowflake size={14} /> Track replacement
                </DSButton>
              </div>
            </div>

            {/* Step 5: Connection failure */}
            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="5 · Connection Failure" />
              <div className="phone-screen-scroll">
                <DSVirtualDebitCard
                  partnerName={partnerLabel}
                  cardholderName="AISTE PETRAUSKAITE"
                  state="active"
                  backgroundImage={resolveBrandCardArtwork(brand, colorMode)}
                  lightSurface={colorMode === 'Light'}
                />
                <DSAlert
                  tone="error"
                  title="Card not frozen · Connection lost"
                  body="We couldn't reach card services. Your card is still active — retry now."
                />
                <DSButton size="sm" fullWidth>
                  Retry freeze
                </DSButton>
                <DSButton size="sm" variant="secondary" fullWidth>
                  Cancel · keep card active
                </DSButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Journey 2: Callum Receiving a Gig Payout & Moving £50 to Pot */}
      {(journeyFilter === 'all' || journeyFilter === 'payout') && (
        <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: 17 }}>
              Callum: Receiving a Gig Payout &amp; Saving £50
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2' }}>
              Payout Alert → Updated Balance → Transaction Detail → Move £50 to Savings Pot
            </p>
          </div>

          <div className="storyboard-row">
            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="1 · Payout Landed" />
              <div className="phone-screen-scroll">
                <DSBalanceHeader balance={1284.5} pending={24.8} locale={locale} />
                <DSAlert
                  tone="success"
                  title="Your payout just landed"
                  body="+£186.50 from Deliveroo · available now"
                />
                <DSTransactionRow
                  tx={{
                    id: 'v1',
                    merchant: 'Deliveroo Rider Payout',
                    category: 'Gig payout',
                    timestamp: '09:41',
                    amount: 186.5,
                    status: 'settled',
                  }}
                  locale={locale}
                />
              </div>
              <DSTabBar activeTab="home" onSelect={() => {}} locale={locale} />
            </div>

            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="2 · Move £50 to Pot" />
              <div className="phone-screen-scroll">
                <DSCard raised style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <PiggyBank size={18} color="var(--icon-brand)" />
                    <span style={{ fontWeight: 700 }}>Emergency Tax Pot</span>
                  </div>
                  <div className="tb-heading tabular" style={{ fontSize: 26, fontWeight: 700 }}>
                    £300.00
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--status-success-text)' }}>
                    +£50.00 transferred (0ms motion locked)
                  </div>
                  <DSButton size="sm" fullWidth>
                    Confirm transfer
                  </DSButton>
                </DSCard>
                <DSRegulatoryNoticeBlock locale={locale} />
              </div>
            </div>

            <div className="tb-themed mini-phone-frame" style={themeStyle}>
              <DSTopAppBar brandLabel={partnerLabel} title="3 · CoP Transfer" />
              <div className="phone-screen-scroll">
                <DSPayeeTransferForm locale={locale} onSubmit={() => {}} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Journey 3: Multi-Partner Visual Parity (All 4 Brands side by side) */}
      {(journeyFilter === 'all' || journeyFilter === 'partners') && (
        <div className="wb-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: 17 }}>
              Onboarding Parity: 4 Partner Brands from 1 Codebase
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: '#9aa3b2' }}>
              Platform (Light) · Harbourside FC (Dark) · Unifold (Light/EUR) · Shiftmates (High-Contrast)
            </p>
          </div>

          <div className="storyboard-row">
            {PRESET_BRANDS.map((b) => {
              const mode: ColorMode = b === 'Harbourside FC' ? 'Dark' : colorMode;
              const loc: LocaleCode = b === 'Unifold' ? 'lt-LT' : locale;
              const st = buildThemeCssProperties(
                b,
                mode,
                layoutMode,
                dynamicTypePct,
                reducedMotion
              ) as React.CSSProperties;

              return (
                <div key={b} className="tb-themed mini-phone-frame" style={st}>
                  <DSTopAppBar brandLabel={b} />
                  <div className="phone-screen-scroll">
                    <DSBalanceHeader balance={b === 'Unifold' ? 342.8 : 1284.5} pending={24.8} locale={loc} />
                    <DSVirtualDebitCard
                      partnerName={b}
                      cardholderName={b.toUpperCase()}
                      state="active"
                      backgroundImage={resolveBrandCardArtwork(b, mode)}
                      lightSurface={mode === 'Light'}
                    />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-hint)' }}>
                      <ShieldCheck size={14} color="var(--icon-security-locked)" />
                      <span>Locked FCA layer · {mode} mode</span>
                    </div>
                  </div>
                  <DSTabBar activeTab="home" onSelect={() => {}} locale={loc} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
