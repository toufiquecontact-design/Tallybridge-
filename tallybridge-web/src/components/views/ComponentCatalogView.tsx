import React, { useState } from 'react';
import { Bell, CreditCard, Lock, PiggyBank, Sparkles, UserCheck } from 'lucide-react';
import { LocaleCode } from '../../tokens/locales';
import {
  CardLifecycleState,
  DSAlert,
  DSBalanceHeader,
  DSBottomSheet,
  DSButton,
  DSCard,
  DSCardControlsPanel,
  DSListItem,
  DSPayeeTransferForm,
  DSRegulatoryNoticeBlock,
  DSSwitch,
  DSTabBar,
  DSTextInput,
  DSTopAppBar,
  DSTransactionRow,
  DSVirtualDebitCard,
} from '../ds/DesignSystemComponents';

interface Props {
  locale: LocaleCode;
  themeStyle: React.CSSProperties;
}

export function ComponentCatalogView({ locale, themeStyle }: Props) {
  const [filter, setFilter] = useState<'all' | 'mandatory' | 'optional'>('all');
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [sampleInput, setSampleInput] = useState('125.00');
  const [inputErr, setInputErr] = useState(false);
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);
  const [sheetDemoOpen, setSheetDemoOpen] = useState(false);
  const [tabDemo, setTabDemo] = useState<'home' | 'cards' | 'payments' | 'pots' | 'insights'>('cards');
  const [cardDemoState, setCardDemoState] = useState<CardLifecycleState>('active');
  const [panRevealed, setPanRevealed] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [perkInfoOpen, setPerkInfoOpen] = useState(false);

  const showMandatory = filter === 'all' || filter === 'mandatory';
  const showOptional = filter === 'all' || filter === 'optional';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        className="wb-panel"
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
      >
        <div>
          <div style={{ fontSize: 12, color: '#9ca6ec', fontWeight: 600 }}>
            8. COMPONENTS · SYNCED WITH PAGE 15 (71+ VARIANTS)
          </div>
          <h2 style={{ margin: '4px 0', fontSize: 22 }}>
            15 Mandatory Components and Optional Slots
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: '#9aa3b2' }}>
            Matches the Page 15 (<span className="mono">Tallybridge / *</span>) sets and Figma Page 8: <span className="mono">Loading/Error</span>, <span className="mono">Frozen/Expired/Replacement</span>, <span className="mono">CoP Match/No Match</span>, <span className="mono">Large text</span>, and <span className="mono">Locked Legal</span>. Switch brand, Light or Dark, and 200% Type on the left panel to test each state.
          </p>
        </div>
        <div className="ctrl-group">
          {(['all', 'mandatory', 'optional'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`ctrl-btn ${filter === f ? 'active' : ''}`}
            >
              {f === 'all' ? 'All (21)' : f === 'mandatory' ? 'Mandatory (15)' : 'Optional (6+)'}
            </button>
          ))}
        </div>
      </div>

      <div
        className="tb-themed"
        style={{
          ...themeStyle,
          borderRadius: 16,
          padding: 20,
          border: '1px solid var(--border-light)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 16,
          alignItems: 'start',
        }}
      >
        {showMandatory && (
          <>
            {/* 01 Button */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="tb-heading" style={{ fontWeight: 700 }}>Button</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--text-hint)' }}>
                  button/* + radius/button
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <DSButton variant="primary" disabled={btnDisabled} loading={btnLoading}>
                  Primary
                </DSButton>
                <DSButton variant="secondary" disabled={btnDisabled}>
                  Secondary
                </DSButton>
                <DSButton variant="tertiary" disabled={btnDisabled}>
                  Tertiary
                </DSButton>
                <DSButton variant="destructive" disabled={btnDisabled}>
                  Destructive
                </DSButton>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 12 }}>
                <label style={{ display: 'flex', gap: 6, cursor: 'pointer' }}>
                  <input type="checkbox" checked={btnDisabled} onChange={(e) => setBtnDisabled(e.target.checked)} />
                  Disabled
                </label>
                <label style={{ display: 'flex', gap: 6, cursor: 'pointer' }}>
                  <input type="checkbox" checked={btnLoading} onChange={(e) => setBtnLoading(e.target.checked)} />
                  Loading
                </label>
              </div>
            </DSCard>

            {/* 02 Text Input */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="tb-heading" style={{ fontWeight: 700 }}>Text &amp; Amount Input</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--text-hint)' }}>input/bg + border/input</span>
              </div>
              <DSTextInput
                label="Transfer amount"
                prefix="£"
                value={sampleInput}
                onChange={setSampleInput}
                helper="Supports £/€ prefix & tabular figures"
                error={inputErr ? 'Exceeds daily Faster Payments limit (£5,000)' : undefined}
              />
              <label style={{ display: 'flex', gap: 6, fontSize: 12, cursor: 'pointer' }}>
                <input type="checkbox" checked={inputErr} onChange={(e) => setInputErr(e.target.checked)} />
                Toggle validation error state
              </label>
            </DSCard>

            {/* 03 List Item */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="tb-heading" style={{ fontWeight: 700 }}>List Item</span>
              <DSListItem
                icon={<CreditCard size={17} />}
                title="Direct Debits & standing orders"
                subtitle="4 active mandates"
                trailing="£142.00/mo"
              />
              <DSListItem
                icon={<UserCheck size={17} />}
                title="Confirmation of Payee settings"
                subtitle="Platform-verified checks"
              />
            </DSCard>

            {/* 04 Card Container */}
            <DSCard raised style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="tb-heading" style={{ fontWeight: 700 }}>Card Container (Elevated)</span>
              <div style={{ fontSize: 13, color: 'var(--text-sub)' }}>
                Uses <span className="mono">card/bg</span> + <span className="mono">border/light</span> in Dark mode (tonal step + hairline border instead of black drop shadow).
              </div>
            </DSCard>

            {/* 05 Bottom Sheet */}
            <DSCard style={{ position: 'relative', minHeight: 220, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="tb-heading" style={{ fontWeight: 700 }}>Bottom Sheet</span>
                <p style={{ fontSize: 13, color: 'var(--text-sub)' }}>
                  Used for biometric freeze confirmation, payout actions, and split bills.
                </p>
              </div>
              <DSButton size="sm" onClick={() => setSheetDemoOpen(true)}>
                Open Bottom Sheet Preview
              </DSButton>
              <DSBottomSheet open={sheetDemoOpen} title="Confirm security action" onClose={() => setSheetDemoOpen(false)}>
                <div style={{ fontSize: 13, color: 'var(--text-sub)' }}>
                  Elevated on <span className="mono">popup/bg</span> with 48px touch targets.
                </div>
                <DSButton size="sm" fullWidth onClick={() => setSheetDemoOpen(false)}>
                  Confirm
                </DSButton>
              </DSBottomSheet>
            </DSCard>

            {/* 06 Toggle / Switch */}
            <DSCard>
              <span className="tb-heading" style={{ fontWeight: 700 }}>Toggle / Switch</span>
              <DSSwitch
                label="Online card payments"
                description="48px touch target & 3:1 track border"
                checked={toggleA}
                onChange={setToggleA}
              />
              <DSSwitch
                label="Gambling merchant block"
                description="48h cooling-off lock"
                checked={toggleB}
                onChange={setToggleB}
              />
            </DSCard>

            {/* 07 Alert / Banner */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="tb-heading" style={{ fontWeight: 700 }}>Alert / Banner (4 Tones)</span>
              <DSAlert tone="success" title="Success" body="Payout settled with 4.5:1 status text." />
              <DSAlert tone="warning" title="Warning" body="Unrecognised payee name variant." />
              <DSAlert tone="error" title="Error" body="Freeze request failed to confirm." />
              <DSAlert tone="info" title="Info" body="Card frozen. Direct Debits continue." />
            </DSCard>

            {/* 08 Tab Bar + 09 Top App Bar */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px 0', fontWeight: 700 }} className="tb-heading">
                Top App Bar + Tab Bar
              </div>
              <div style={{ borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
                <DSTopAppBar brandLabel="Partner Brand" unreadCount={1} />
              </div>
              <DSTabBar activeTab={tabDemo} onSelect={setTabDemo} locale={locale} />
            </DSCard>

            {/* 10 Virtual Debit Card */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="tb-heading" style={{ fontWeight: 700 }}>Virtual Debit Card</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {(['active', 'frozen', 'expired_pending'] as CardLifecycleState[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setCardDemoState(st)}
                      style={{
                        border: '1px solid var(--border-input)',
                        borderRadius: 6,
                        padding: '3px 7px',
                        fontSize: 11,
                        cursor: 'pointer',
                        background: cardDemoState === st ? 'var(--button-primary-bg)' : 'var(--card-bg)',
                        color: cardDemoState === st ? 'var(--button-primary-text)' : 'var(--text-main)',
                      }}
                    >
                      {st === 'expired_pending' ? 'expired' : st}
                    </button>
                  ))}
                </div>
              </div>
              <DSVirtualDebitCard
                partnerName="Tallybridge"
                cardholderName="AISTE PETRAUSKAITE"
                state={cardDemoState}
                revealed={panRevealed}
                onToggleReveal={() => setPanRevealed((v) => !v)}
              />
            </DSCard>

            {/* 11 Balance Header + 12 Transaction Row */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="tb-heading" style={{ fontWeight: 700 }}>11 &amp; 12 · Balance Header + Transaction Row</span>
              <DSBalanceHeader balance={1284.5} pending={24.8} locale={locale} />
              <DSTransactionRow
                tx={{
                  id: 'c1',
                  merchant: 'Deliveroo Payout',
                  category: 'Payout',
                  timestamp: '09:41',
                  amount: 186.5,
                  status: 'settled',
                }}
                locale={locale}
              />
              <DSTransactionRow
                tx={{
                  id: 'c2',
                  merchant: 'Declined Merchant Purchase',
                  category: 'Card',
                  timestamp: 'Yesterday',
                  amount: -12.4,
                  status: 'declined',
                  hasLogo: false,
                }}
                locale={locale}
              />
            </DSCard>

            {/* 13 Card Controls Panel */}
            <DSCardControlsPanel
              frozen={cardDemoState !== 'active'}
              onlinePayments={toggleA}
              contactless={toggleB}
              atmWithdrawals={true}
              onToggleFreeze={(n) => setCardDemoState(n ? 'frozen' : 'active')}
              onToggleOnline={setToggleA}
              onToggleContactless={setToggleB}
              onToggleAtm={() => {}}
            />

            {/* 14 Payee / Transfer Form */}
            <DSPayeeTransferForm locale={locale} onSubmit={() => {}} />

            {/* 15 Regulatory Notice Block */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="tb-heading" style={{ fontWeight: 700 }}>15 · Regulatory Notice Block</span>
                <Lock size={15} color="var(--icon-security-locked)" />
              </div>
              <DSRegulatoryNoticeBlock locale={locale} />
            </DSCard>
          </>
        )}

        {showOptional && (
          <>
            {/* Optional: Partner Perk Card */}
            <DSCard style={{ background: 'var(--brand-tint-bg)', borderColor: 'var(--border-focus)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: 'var(--text-brand)' }}>
                <Sparkles size={13} /> OPTIONAL · PARTNER PERK SLOT
              </div>
              <div className="tb-heading" style={{ fontSize: 16, fontWeight: 700, marginTop: 6 }}>
                Match-Day Concourse Rewards
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-sub)', margin: '6px 0 12px' }}>
                Demonstrates Governance Decision 5: partner-unique features compose inside Card slots rather than forking shared components.
              </p>
              <DSButton size="sm" variant="secondary" onClick={() => setPerkInfoOpen((v) => !v)}>
                {perkInfoOpen ? 'Hide details' : 'Learn more'}
              </DSButton>
              {perkInfoOpen && (
                <div style={{ marginTop: 10 }}>
                  <DSAlert
                    tone="info"
                    title="Partner slot governance"
                    body="Partner perks inherit semantic card tokens and cannot override locked regulatory or security surfaces."
                  />
                </div>
              )}
            </DSCard>

            {/* Optional: Onboarding Carousel */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-brand)' }}>
                OPTIONAL · ONBOARDING CAROUSEL ({carouselIdx + 1}/3)
              </div>
              <div className="tb-heading" style={{ fontSize: 17, fontWeight: 700 }}>
                {
                  [
                    'Banking tailored to your community',
                    'Instant biometric card freeze anywhere',
                    'Real-time payouts & automatic savings pots',
                  ][carouselIdx]
                }
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-sub)' }}>
                Partner storytelling slot inside locked platform safe-margins.
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        width: carouselIdx === i ? 18 : 7,
                        height: 7,
                        borderRadius: 999,
                        background: carouselIdx === i ? 'var(--button-primary-bg)' : 'var(--border-light)',
                      }}
                    />
                  ))}
                </div>
                <DSButton size="sm" variant="secondary" onClick={() => setCarouselIdx((i) => (i + 1) % 3)}>
                  Next slide
                </DSButton>
              </div>
            </DSCard>

            {/* Optional: Savings Pot + Notification */}
            <DSCard style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: 'var(--text-brand)' }}>
                <PiggyBank size={14} /> OPTIONAL · SAVINGS POT + NOTIFICATION ROW
              </div>
              <DSListItem
                icon={<Bell size={16} />}
                title="£50 auto-saved on Friday"
                subtitle="Round-up rule active"
                trailing="£250.00"
              />
            </DSCard>
          </>
        )}
      </div>
    </div>
  );
}
