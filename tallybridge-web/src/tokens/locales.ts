export type LocaleCode = 'en-GB' | 'lt-LT' | 'en-IE';

export interface LocaleBundle {
  code: LocaleCode;
  label: string;
  currency: 'GBP' | 'EUR';
  symbol: '£' | '€';
  paymentRail: 'Faster Payments' | 'SEPA Instant';
  accountLabel: string;
  availableBalance: string;
  pendingSuffix: string;
  sendMoney: string;
  addMoney: string;
  moveToPot: string;
  recentActivity: string;
  yourCards: string;
  freezeCard: string;
  unfreezeCard: string;
  frozenHeadline: string;
  frozenBody: string;
  orderReplacement: string;
  regulatoryTitle: string;
  regulatoryBody: string;
  greeting: string;
  seeAll: string;
  quickActions: {
    send: string;
    save: string;
    freeze: string;
    split: string;
  };
  tabs: {
    home: string;
    cards: string;
    payments: string;
    pots: string;
    insights: string;
  };
}

export const LOCALES: Record<LocaleCode, LocaleBundle> = {
  'en-GB': {
    code: 'en-GB',
    label: 'EN-GB (£)',
    currency: 'GBP',
    symbol: '£',
    paymentRail: 'Faster Payments',
    accountLabel: 'GBP account · Sort code 04-00-04',
    availableBalance: 'Available balance',
    pendingSuffix: 'pending',
    sendMoney: 'Send money',
    addMoney: 'Add money',
    moveToPot: 'Move £50 to pot',
    recentActivity: 'Recent activity',
    yourCards: 'Your cards',
    freezeCard: 'Freeze card',
    unfreezeCard: 'Unfreeze card',
    frozenHeadline: 'Your card is frozen',
    frozenBody: 'New card payments are blocked. Your account is still available.',
    orderReplacement: 'Order a replacement',
    regulatoryTitle: 'How your money is protected',
    regulatoryBody:
      'Tallybridge is authorised by the FCA under the Electronic Money Regulations 2011. Customer funds are safeguarded in segregated accounts, not covered by FSCS.',
    greeting: 'Hello,',
    seeAll: 'See all',
    quickActions: { send: 'Send', save: 'Save', freeze: 'Freeze', split: 'Split' },
    tabs: { home: 'Home', cards: 'Cards', payments: 'Payments', pots: 'Pots', insights: 'Insights' },
  },
  'lt-LT': {
    code: 'lt-LT',
    label: 'LT (€)',
    currency: 'EUR',
    symbol: '€',
    paymentRail: 'SEPA Instant',
    accountLabel: 'EUR sąskaita · LT12 3250 0981 1204 0019',
    availableBalance: 'Likutis sąskaitoje',
    pendingSuffix: 'laukiama',
    sendMoney: 'Siųsti pinigus',
    addMoney: 'Papildyti',
    moveToPot: 'Perkelti 50 €',
    recentActivity: 'Paskutinės operacijos',
    yourCards: 'Jūsų kortelės',
    freezeCard: 'Užšaldyti kortelę',
    unfreezeCard: 'Atšildyti kortelę',
    frozenHeadline: 'Kortelė užšaldyta',
    frozenBody: 'Nauji kortelės mokėjimai sustabdyti. Sąskaita tebeveikia.',
    orderReplacement: 'Užsakyti naują kortelę',
    regulatoryTitle: 'Kaip saugomi jūsų pinigai',
    regulatoryBody:
      'Tallybridge Europe UAB turi Lietuvos banko el. pinigų įstaigos licenciją. Lėšos saugomos atskirose sąskaitose (ne FSCS).',
    greeting: 'Sveiki,',
    seeAll: 'Visi',
    quickActions: { send: 'Siųsti', save: 'Taupyti', freeze: 'Užšaldyti', split: 'Dalintis' },
    tabs: { home: 'Pradžia', cards: 'Kortelės', payments: 'Mokėjimai', pots: 'Taupyklė', insights: 'Išlaidos' },
  },
  'en-IE': {
    code: 'en-IE',
    label: 'EN-IE (€)',
    currency: 'EUR',
    symbol: '€',
    paymentRail: 'SEPA Instant',
    accountLabel: 'EUR account · IE29 AIBK 9311 5212 3456 78',
    availableBalance: 'Available balance',
    pendingSuffix: 'pending',
    sendMoney: 'Send money',
    addMoney: 'Add money',
    moveToPot: 'Move €50 to pot',
    recentActivity: 'Recent activity',
    yourCards: 'Your cards',
    freezeCard: 'Freeze card',
    unfreezeCard: 'Unfreeze card',
    frozenHeadline: 'Your card is frozen',
    frozenBody: 'New card payments are blocked. SEPA Direct Debits still work.',
    orderReplacement: 'Order replacement card',
    regulatoryTitle: 'How your money is protected',
    regulatoryBody:
      'Tallybridge EU passported EMI safeguards funds in ring-fenced tier-1 accounts under EU EMD2. Safeguarding applies instead of deposit guarantee.',
    greeting: 'Hello,',
    seeAll: 'See all',
    quickActions: { send: 'Send', save: 'Save', freeze: 'Freeze', split: 'Split' },
    tabs: { home: 'Home', cards: 'Cards', payments: 'Payments', pots: 'Pots', insights: 'Insights' },
  },
};

export function formatMoney(amount: number, locale: LocaleCode): string {
  const bundle = LOCALES[locale];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: bundle.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDateShort(date: Date, locale: LocaleCode): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
