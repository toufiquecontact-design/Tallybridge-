export interface ProblemMappingRow {
  problem: string;
  response: string;
  status: 'Implemented in prototype' | 'Token pipeline ready' | 'Architecture pattern';
  evidence: string;
}

export interface PersonaProfile {
  name: string;
  age: number;
  role: string;
  brand: string;
  context: string[];
  needs: string[];
  scenarios: Array<{ question: string; response: string }>;
}

export interface DesignDecisionItem {
  id: number;
  question: string;
  originalProblem: string;
  need: string;
  reasoning: string;
  solution: string;
  withoutIt: string;
  tradeOff: string;
}

export interface EdgeCaseRow {
  id: number;
  title: string;
  trigger: string;
  affected: string;
  risk: string;
  interfaceMessage: string;
  systemAction: string;
  recovery: string;
}

export interface MentorQAItem {
  category:
    | 'Product Strategy'
    | 'Design Foundations'
    | 'Accessibility'
    | 'Components & Architecture'
    | 'Security & Governance'
    | 'User Experience'
    | 'Evaluation & Reflection';
  question: string;
  testing: string;
  answer: string;
  evidence: string;
  followUpQuestion: string;
  followUpAnswer: string;
}

export const PROBLEM_FRAMEWORK = [
  {
    lens: 'Business Problem',
    statement: 'Tallybridge cannot scale partner launches efficiently.',
    detail:
      'Launching a new partner currently takes 10 weeks and roughly £85,000 in engineering cost. With 9 partners in the pipeline, capacity is capped at around 4 launches per year against a board target of under 2 weeks.',
  },
  {
    lens: 'Systems Problem',
    statement: 'Partner-specific styling and duplicated code have created fragmented implementations.',
    detail:
      'Three separate forked codebases and 1,900+ hard-coded colour values mean a single security fix took 11 days to reach all three partner apps.',
  },
  {
    lens: 'User Problem',
    statement: 'Customers receive inconsistent experiences and branding can reduce legibility.',
    detail:
      'Dark mode exists in only one app, Unifold yellow fails text contrast on white, and outdoor gig workers or students switching locales face unpredictable layouts and tap targets.',
  },
  {
    lens: 'Design Problem',
    statement: 'The platform needs controlled flexibility without allowing every partner to build a different product.',
    detail:
      'Partners need clear brand expression (palette, heading font, radius preset, logo, perk slots) while core banking, spacing, accessibility, and FCA regulatory surfaces stay platform-locked.',
  },
];

export const PROBLEM_TO_SOLUTION: ProblemMappingRow[] = [
  {
    problem: 'Three forked repositories',
    response: 'One shared codebase consuming semantic tokens',
    status: 'Implemented in prototype',
    evidence: 'MobileAppSimulator and DesignSystemComponents render all 4 brands + Custom from one component set.',
  },
  {
    problem: '1,900+ hard-coded colours',
    response: 'Three-tier token architecture (Primitives, Semantic, Brand/Partner)',
    status: 'Implemented in prototype',
    evidence: 'tallybridge-tokens/tokens/*.json (336 tokens) + engine.ts resolving CSS variables at runtime.',
  },
  {
    problem: 'Partner-specific styling',
    response: 'Centralised partner configuration (Brand Themes layer)',
    status: 'Implemented in prototype',
    evidence: 'Partner Studio updates 16 brand slots, heading font, and radius preset without editing component code.',
  },
  {
    problem: 'Dark mode exists in only one app',
    response: 'Light and Dark semantic themes generated for every partner',
    status: 'Implemented in prototype',
    evidence: 'Semantic Color collection resolves Light and Dark modes for Platform, Harbourside FC, Unifold, Shiftmates, and Custom.',
  },
  {
    problem: 'Unifold yellow fails contrast',
    response: 'Derived accessible on-colours, link shades, and Dark-mode accents',
    status: 'Implemented in prototype',
    evidence: 'deriveCustomBrandTokens() keeps #FFD23F on fills with #151A22 ink while deriving passing text/brand links.',
  },
  {
    problem: 'Brand fonts create inconsistency',
    response: 'Restricted heading/display font override; Inter locked for body and figures',
    status: 'Implemented in prototype',
    evidence: 'font/heading allows Inter, Manrope, or Space Grotesk; font/body and tabular numerals stay locked on Inter.',
  },
  {
    problem: 'Different component implementations',
    response: 'Shared components with controlled variants (15 core + 6 senior patterns)',
    status: 'Implemented in prototype',
    evidence: 'DesignSystemComponents.tsx and ComponentCatalogView.tsx expose unified variants and states.',
  },
  {
    problem: 'Security fixes take 11 days to reach all apps',
    response: 'One shared implementation and single release path',
    status: 'Architecture pattern',
    evidence: 'Shared DSBottomSheet freeze flow and DSTopAppBar security desk route through one codebase.',
  },
  {
    problem: 'Partners request unique features',
    response: 'Slot composition inside shared Card containers without component forks',
    status: 'Implemented in prototype',
    evidence: 'PARTNER_PERKS slot in MobileAppSimulator renders Harbourside, Unifold, and Shiftmates perks identically.',
  },
  {
    problem: 'Regulatory surfaces must stay reliable',
    response: 'Locked FCA regulatory notice and card-security components',
    status: 'Implemented in prototype',
    evidence: 'DSRegulatoryNoticeBlock binds legal/* tokens with 0px radius and Inter regardless of partner theme.',
  },
  {
    problem: 'Different platform outputs (iOS, Android, Web)',
    response: 'Shared token JSON compiled to CSS, Swift, and Kotlin syntax hints',
    status: 'Token pipeline ready',
    evidence: 'TokenExplorerView displays WEB, iOS, and ANDROID codeSyntax mappings from semantic-layout-type.json.',
  },
  {
    problem: 'Localisation creates layout risks',
    response: 'Flexible layouts, 4pt spacing, and GBP/EUR + Lithuanian formatting',
    status: 'Implemented in prototype',
    evidence: 'locales.ts handles en-GB, en-IE, and lt-LT strings with Intl.NumberFormat and 200% Dynamic Type stacking.',
  },
];

export const PERSONAS: PersonaProfile[] = [
  {
    name: 'Callum',
    age: 34,
    role: 'Delivery rider and union member (Manchester)',
    brand: 'Shiftmates',
    context: [
      'Mid-range Android device used between delivery shifts.',
      'Often operates the app outdoors in rain and bright glare.',
      'Receives irregular gig payouts and needs immediate balance clarity.',
    ],
    needs: [
      'Fast available vs pending balance and payout visibility.',
      'Clear, unmistakable card freeze controls with zero accidental taps.',
      'Large legible text and 48px minimum touch targets.',
    ],
    scenarios: [
      {
        question: 'What happens outdoors in rain or glare?',
        response: '4.5:1 text contrast, 3:1 UI borders, and 48px minimum tap areas (tap-area/min) prevent mis-taps.',
      },
      {
        question: 'What if he has limited time between shifts?',
        response: 'Home surfaces available balance, pending amount, and latest payout alert above the fold.',
      },
      {
        question: 'What if network connectivity drops during a card freeze?',
        response: 'Simulated network failure toggle shows an inline error alert with immediate retry without losing sheet context.',
      },
      {
        question: 'What if he increases device font size to 200%?',
        response: 'Action button grids stack vertically (.is-200pct) and transaction rows wrap cleanly without clipping.',
      },
      {
        question: 'What if he accidentally taps a destructive freeze action?',
        response: 'Freeze triggers a confirmation Bottom Sheet with a biometric/explicit confirm step and Cancel recovery.',
      },
    ],
  },
  {
    name: 'Aiste',
    age: 20,
    role: 'Undergraduate student (Dublin & Vilnius)',
    brand: 'Unifold',
    context: [
      'iPhone user running system-wide Dark mode.',
      'Splits bills with friends and tracks student spending.',
      'Switches between English (en-IE) and Lithuanian (lt-LT).',
    ],
    needs: [
      'Modern Unifold brand feel without sacrificing readability.',
      'Quick card freeze, pending status clarity, and bill splitting.',
      'Consistent euro formatting and diacritic-safe typography.',
    ],
    scenarios: [
      {
        question: 'What happens when switching Light and Dark modes?',
        response: 'Semantic Color tokens remap surfaces and lift Unifold yellow so text and interactive icons maintain >= 4.5:1.',
      },
      {
        question: 'What if a Lithuanian translated label is longer?',
        response: 'Flexible row wrapping, min-width: 0 containers, and 200% stacking keep labels unclipped.',
      },
      {
        question: 'What if a merchant has no logo?',
        response: 'DSTransactionRow falls back to a neutral platform glyph inside an accessible icon container.',
      },
      {
        question: 'What if she has a pending card authorisation?',
        response: 'Available balance excludes pending holds, and the transaction row + detail sheet mark it Pending clearly.',
      },
      {
        question: 'What if she needs to split a bill?',
        response: 'Home card action opens the Split Bill Bottom Sheet with equal-split breakdown.',
      },
    ],
  },
  {
    name: 'Priyanka',
    age: 31,
    role: 'Partner Solutions Designer (Tallybridge)',
    brand: 'Platform / Partner Studio',
    context: [
      'Onboards new partner brands using Figma and the token pipeline.',
      'Works with incomplete partner brand kits under tight launch timelines.',
    ],
    needs: [
      'A dedicated Partner/Brand token layer isolated from component code.',
      'Automated WCAG 2.2 AA contrast validation and Light/Dark previews.',
      'Confident sign-off without waiting on engineering for styling edits.',
    ],
    scenarios: [
      {
        question: 'What if a partner supplies incomplete assets or no Dark-mode hex?',
        response: 'Partner Studio auto-derives Light links, Dark-mode accents, borders, and safe ink colours from one base hex.',
      },
      {
        question: 'What if the supplied primary colour fails contrast?',
        response: 'The Raw Hex Contrast Audit flags exact ratios against white and ink, and substitutes derived passing tokens.',
      },
      {
        question: 'What if a partner requests a custom font or bespoke feature?',
        response: 'Heading font is restricted to 3 audited choices; unique perks compose inside shared Card slots.',
      },
      {
        question: 'How does she preview and approve before launch?',
        response: 'Partner Studio shows 6 shared surfaces in Light and Dark mode, runs the 20-pair AA check, and exports Token JSON.',
      },
    ],
  },
];

export const DESIGN_DECISIONS: DesignDecisionItem[] = [
  {
    id: 1,
    question: 'Why are we building this product?',
    originalProblem: 'Each partner launch required 10 weeks and ~£85,000 across 3 forked repos.',
    need: 'Tallybridge needs to onboard 9 pipeline partners at under 2 weeks per launch.',
    reasoning: 'White-label banking only scales when brand identity is data, not forked application code.',
    solution: 'A shared multi-brand design system and live token workbench.',
    withoutIt: 'Engineering capacity stays capped at ~4 launches/year with diverging UX and security debt.',
    tradeOff: 'Partners accept platform guardrails instead of bespoke screen layouts.',
  },
  {
    id: 2,
    question: 'Why does Tallybridge need a shared design system?',
    originalProblem: '1,900+ hard-coded hex values and 3 separate component implementations.',
    need: 'Consistent banking trust for users and single-path updates for engineering.',
    reasoning: 'Shared components paired with semantic tokens allow 1 security or UX fix to ship to every partner.',
    solution: '15 core + 6 senior fintech components built strictly on semantic CSS/token contracts.',
    withoutIt: 'A security fix takes 11+ days to port across forks and visual regressions multiply.',
    tradeOff: 'Requires upfront governance to review new component requests.',
  },
  {
    id: 3,
    question: 'Why is a three-tier token architecture necessary?',
    originalProblem: 'Partner hex codes were wired straight into UI elements.',
    need: 'Decouple raw palette values from UI intent and partner overrides.',
    reasoning: 'Primitives hold raw scales, Brand Themes hold partner slots, and Semantic tokens bind meaning.',
    solution: '4-collection architecture: Primitives (164), Brand Themes (19), Semantic Color (60), Semantic Layout & Type (93).',
    withoutIt: 'Changing a partner colour breaks dark mode or contrast across dozens of screens.',
    tradeOff: 'Slightly higher initial setup complexity than flat variables.',
  },
  {
    id: 4,
    question: 'Why should components consume semantic tokens instead of partner colours?',
    originalProblem: 'Direct partner colours caused Unifold yellow text to fail contrast.',
    need: 'Every component must remain legible regardless of which partner theme is active.',
    reasoning: 'Components ask for intent (text/brand, button/primary-bg), never raw brand hexes.',
    solution: 'Semantic tokens map partner slots through contrast-safe derivations.',
    withoutIt: 'Every new partner requires manual component-level colour overrides.',
    tradeOff: 'Designers must think in semantic roles rather than visual hex names.',
  },
  {
    id: 5,
    question: 'Why is a partner token file necessary?',
    originalProblem: 'Styling lived inside forked repositories.',
    need: 'Priyanka needs to onboard a partner without touching component code.',
    reasoning: 'Isolating the 19 brand slots into a JSON/Figma mode makes onboarding declarative.',
    solution: 'Partner Studio exports a standalone partner brand token JSON.',
    withoutIt: 'Every partner onboarding remains an engineering project.',
    tradeOff: 'Partners cannot invent arbitrary new token slots per release.',
  },
  {
    id: 6,
    question: 'Why do we need both light mode and dark mode?',
    originalProblem: 'Dark mode existed in only one of the three forked apps.',
    need: 'Aiste uses system-wide Dark mode; Callum rides outdoors at night and in glare.',
    reasoning: 'Semantic Color pairs Light and Dark values for every surface, border, and ink token.',
    solution: 'Automatic Light and Dark theme generation for all 4 brands and Custom hexes.',
    withoutIt: 'Two-thirds of partners ship Light-only apps, hurting accessibility and user preference.',
    tradeOff: 'Every partner token must pass contrast in both modes, not just one.',
  },
  {
    id: 7,
    question: 'Why must partner colours be validated for contrast?',
    originalProblem: 'Bright brand colours like Unifold #FFD23F fail 4.5:1 text contrast on white.',
    need: 'WCAG 2.2 AA compliance (4.5:1 text, 3:1 UI/borders) across all cardholders.',
    reasoning: 'Automated contrast checks catch failures at onboarding before code ships.',
    solution: 'Live 20-pair WCAG 2.2 AA audit in the workbench header and Partner Studio.',
    withoutIt: 'Low-contrast links, labels, and borders ship to 410,000+ users.',
    tradeOff: 'Vibrant brand yellows cannot be used directly for body text or links on white.',
  },
  {
    id: 8,
    question: 'Why is automatic colour derivation necessary?',
    originalProblem: 'Partners rarely supply accessible dark-mode variants or text-safe shades.',
    need: 'Priyanka needs a fast path when a partner supplies only a single primary hex.',
    reasoning: 'Contrast-aware luminance adjustment generates safe links, ink, and dark-mode accents.',
    solution: 'deriveCustomBrandTokens() computes passing Light and Dark tokens from one base hex.',
    withoutIt: 'Onboarding stalls while waiting for partner brand agencies to revise palettes.',
    tradeOff: 'Derived link shades are slightly darker/lighter than the raw brand swatch.',
  },
  {
    id: 9,
    question: 'Why should body typography remain controlled by the platform?',
    originalProblem: 'Custom partner body fonts degrade legibility for dense numbers and diacritics.',
    need: 'Clear £/€ figures, tabular alignment, and Lithuanian diacritics up to 200% scale.',
    reasoning: 'Inter is tested for tabular numerals and multi-language glyph coverage.',
    solution: 'font/body is platform-locked to Inter; only font/heading allows audited choices.',
    withoutIt: 'Financial tables misalign and 200% dynamic type overflows unpredictably.',
    tradeOff: 'Partners cannot apply decorative body typefaces.',
  },
  {
    id: 10,
    question: 'Why should partners have limited control over fonts, radii and icons?',
    originalProblem: 'Unbounded overrides create inconsistent products and QA explosion.',
    need: 'Recognisable brand expression without breaking usability or icon clarity.',
    reasoning: 'Three audited heading fonts, three radius presets (sharp/soft/round), and one icon set bound variance.',
    solution: 'Controlled presets in Semantic Layout & Type plus shared Lucide platform icons.',
    withoutIt: 'Every partner requires separate visual QA across all screens and breakpoints.',
    tradeOff: 'Less bespoke visual quirkiness per partner, higher product reliability.',
  },
  {
    id: 11,
    question: 'Why are security and regulatory surfaces locked?',
    originalProblem: 'Branded legal blocks or playful freeze controls undermine trust and compliance.',
    need: 'FCA safeguarding notices and card-freeze actions must be unmistakable.',
    reasoning: 'Users must recognise security and legal surfaces as consistent banking truth.',
    solution: 'DSRegulatoryNoticeBlock uses locked legal/* tokens, 0px radius, and Inter.',
    withoutIt: 'Low-contrast partner tints could obscure FCA disclosures or freeze warnings.',
    tradeOff: 'Regulatory blocks intentionally stand apart from partner visual flair.',
  },
  {
    id: 12,
    question: 'Why is motion controlled centrally?',
    originalProblem: 'Inconsistent or decorative animations slow down urgent banking tasks.',
    need: 'Predictable feedback and instant execution for money movement and card security.',
    reasoning: 'Central motion tokens allow 0ms on money flows and full reduced-motion support.',
    solution: 'animation/fast, animation/sheet, and animation/money-locked (0ms) with OS reduced-motion.',
    withoutIt: 'Partners could add distracting transitions on transfers or ignore reduced-motion.',
    tradeOff: 'No partner-specific motion choreography.',
  },
  {
    id: 13,
    question: 'Why must spacing remain consistent across partners?',
    originalProblem: 'Custom partner spacing breaks 48px touch targets and responsive grids.',
    need: 'Reliable ergonomics outdoors (Callum) and at 200% zoom.',
    reasoning: 'Shared 4pt spacing tokens guarantee predictable rhythm and hit areas.',
    solution: 'Semantic Layout & Type locks spacing, padding, and tap-area/min (48px).',
    withoutIt: 'Longer Lithuanian strings or large text would clip on small Android screens.',
    tradeOff: 'Partners cannot request ultra-compact or ultra-airy bespoke densities.',
  },
  {
    id: 14,
    question: 'Why is localisation important for this platform?',
    originalProblem: 'Unifold operates in Dublin (EUR, en-IE) and Vilnius (EUR, lt-LT) while UK partners use GBP.',
    need: 'Accurate currency symbols, payment rail labels (Faster Payments vs SEPA), and string expansion.',
    reasoning: 'Localisation must be built into components and formatting helpers from day one.',
    solution: 'locales.ts provides en-GB, en-IE, and lt-LT copy, rails, and Intl.NumberFormat.',
    withoutIt: 'Hard-coded £ signs and fixed-width buttons break in European partner apps.',
    tradeOff: 'Components must allow text wrapping rather than single-line truncation.',
  },
  {
    id: 15,
    question: 'Why is cross-platform parity necessary?',
    originalProblem: 'Cardholders use both Android (Callum) and iOS (Aiste), while partners preview on Web.',
    need: 'One source of truth for token names across Web, iOS, and Android.',
    reasoning: 'Semantic token metadata carries WEB, iOS, and ANDROID codeSyntax mappings.',
    solution: 'Token JSON exports align with Style Dictionary outputs for all three targets.',
    withoutIt: 'iOS and Android teams invent divergent token names, recreating drift.',
    tradeOff: 'Token naming must stay platform-agnostic (e.g. text/main, page/bg).',
  },
  {
    id: 16,
    question: 'Why is a partner onboarding and validation workflow required?',
    originalProblem: 'Without a self-serve gate, designers rely on engineers to test hexes and states.',
    need: 'A single workspace to enter brand inputs, audit contrast, preview 6 surfaces, and export.',
    reasoning: 'Catching failures in Partner Studio prevents late-stage engineering rework.',
    solution: 'Partner Studio with contrast audit, 6-surface Light/Dark preview, Remotion reel, and JSON export.',
    withoutIt: 'Partner onboarding slips back toward multi-week manual handoffs.',
    tradeOff: 'Prototype exports JSON/CLI props rather than writing directly to production CI.',
  },
];

export const EDGE_CASES: EdgeCaseRow[] = [
  {
    id: 1,
    title: 'Partner hex fails contrast in Light & Dark',
    trigger: 'Partner supplies bright yellow (#FFD23F) or mid-tone coral (#FF5A5F).',
    affected: 'All cardholders + Priyanka',
    risk: 'Unreadable links, button labels, or focus rings.',
    interfaceMessage: 'Partner Studio Contrast Audit flags exact failing ratio against White and Ink.',
    systemAction: 'Auto-derives passing text/brand link and button ink tokens.',
    recovery: 'Priyanka previews and approves derived tokens without manual hex guesswork.',
  },
  {
    id: 2,
    title: 'Missing Dark-mode colour from partner',
    trigger: 'Partner brand kit only includes a single Light-mode hex.',
    affected: 'Aiste (Dark mode iOS) + Priyanka',
    risk: 'Dark mode ships broken or invisible accents.',
    interfaceMessage: 'Partner Studio displays auto-derived Dark accent and Light/Dark preview toggle.',
    systemAction: 'deriveCustomBrandTokens() generates lifted Dark-mode accent and tint.',
    recovery: 'Theme passes Dark mode 20/20 AA check automatically.',
  },
  {
    id: 3,
    title: '200% system font size on small Android',
    trigger: 'User sets Dynamic Type / system font to 200%.',
    affected: 'Callum (mid-range Android)',
    risk: 'Clipped action buttons and overlapping balance text.',
    interfaceMessage: 'Labels wrap cleanly; balance and currency remain legible.',
    systemAction: '.is-200pct stacks 2-column action grids into 1 full-width column.',
    recovery: 'All primary actions remain 48px+ tappable without horizontal scroll.',
  },
  {
    id: 4,
    title: 'Frozen + Expired + Replacement card simultaneously',
    trigger: 'Lost card is frozen while expired and a replacement is in transit.',
    affected: 'Aiste / Callum',
    risk: 'Conflicting card badges or user panic over Direct Debits.',
    interfaceMessage: 'Combined warning banner: "Frozen & Expired · replacement on its way".',
    systemAction: 'DSVirtualDebitCard renders combined state; Direct Debits notice stays visible.',
    recovery: 'User sees arrival date and can reset/track replacement.',
  },
  {
    id: 5,
    title: '60-character merchant name',
    trigger: 'Long merchant descriptor arrives in transaction feed.',
    affected: 'All cardholders',
    risk: 'Merchant text pushes currency amount off-screen.',
    interfaceMessage: 'Merchant name wraps or truncates cleanly while amount stays right-aligned.',
    systemAction: 'min-width: 0 on label column; flex-shrink: 0 + tabular-nums on amount; full name in detail sheet.',
    recovery: 'Tapping the row opens Transaction Details with the complete 60-char name.',
  },
  {
    id: 6,
    title: 'Missing merchant logo',
    trigger: 'Merchant metadata has no brand icon URL.',
    affected: 'All cardholders',
    risk: 'Broken image icon or layout shift.',
    interfaceMessage: 'Clean neutral store/receipt glyph in themed container.',
    systemAction: 'DSTransactionRow renders fallback icon when hasLogo is false.',
    recovery: 'Zero layout shift; detail sheet notes neutral fallback.',
  },
  {
    id: 7,
    title: 'Partner-exclusive feature request',
    trigger: 'Harbourside wants match-day discounts; Shiftmates wants fuel rebates.',
    affected: 'Priyanka + Engineering',
    risk: 'Codebase forks to support one-off partner widgets.',
    interfaceMessage: 'Partner Perk card renders inside shared Home feed.',
    systemAction: 'Slot composition inside DSCard using semantic tokens.',
    recovery: 'Feature ships via configuration without touching core component APIs.',
  },
  {
    id: 8,
    title: 'Regulatory notice text update',
    trigger: 'FCA requires updated safeguarding wording across all brands.',
    affected: 'All 410,000+ cardholders',
    risk: 'Stale legal text remaining in one forked partner app.',
    interfaceMessage: 'Unified FCA Protection notice with locked neutral contrast.',
    systemAction: 'Single DSRegulatoryNoticeBlock component updates all partner apps at once.',
    recovery: 'Consistent legal compliance deployed in one release.',
  },
];

export const MENTOR_QA: MentorQAItem[] = [
  // Product Strategy (5)
  {
    category: 'Product Strategy',
    question: 'Why is this product needed?',
    testing: 'Whether you understand the B2B2C business bottleneck rather than treating this as a UI reskin.',
    answer:
      'Tallybridge has 9 partners in the sales pipeline, but each launch currently takes 10 weeks and ~£85,000 across 3 forked codebases. Without a shared foundation, Tallybridge can only launch about 4 partners a year.',
    evidence: 'Brief baseline figures: 3 live partners, 410,000 cardholders, 9 pipeline partners, <2 week board target.',
    followUpQuestion: 'Why not just hire more frontend engineers?',
    followUpAnswer: 'More engineers on forked repos still multiply security patch delays (like the 11-day fix) and UX drift.',
  },
  {
    category: 'Product Strategy',
    question: 'What is the actual business problem?',
    testing: 'Ability to separate symptom (inconsistent UI) from root cause (unscalable partner delivery).',
    answer:
      'The business problem is launch velocity and maintenance cost: £85k and 10 weeks per partner prevents scaling to the 9 waiting partners and creates an 11-day security patch lag.',
    evidence: 'Problem Discovery matrix linking 3 forked repos and 1,900+ hard-coded hexes to launch capacity.',
    followUpQuestion: 'What is the design problem inside that business problem?',
    followUpAnswer: 'Giving partners enough brand expression to feel native without letting every partner fork the product.',
  },
  {
    category: 'Product Strategy',
    question: 'Why is a design system the appropriate solution?',
    testing: 'Connecting design systems directly to engineering consolidation and time-to-market.',
    answer:
      'A semantic token layer plus one shared component library turns partner onboarding from a 10-week engineering fork into a declarative brand configuration.',
    evidence: 'Partner Studio demonstrates changing all 6 core surfaces from one config without editing component code.',
    followUpQuestion: 'Can a design system alone guarantee under 2 weeks?',
    followUpAnswer: 'No—it enables the UI/theme layer; legal KYC, banking rails, and store review still determine total launch time.',
  },
  {
    category: 'Product Strategy',
    question: 'How does this improve partner acquisition or onboarding?',
    testing: 'Commercial value of Partner Studio for non-engineering teams.',
    answer:
      'Sales and Partner Solutions (Priyanka) can preview a prospective partner’s Light and Dark app live from a single hex, validate WCAG AA, and export tokens before engineering starts.',
    evidence: 'Partner Studio live preview, Contrast Audit, and Remotion multi-brand walkthrough.',
    followUpQuestion: 'What if a partner wants a completely custom layout?',
    followUpAnswer: 'We explain the safety and speed trade-off and compose bespoke perks inside shared Card slots.',
  },
  {
    category: 'Product Strategy',
    question: 'What would you prioritise next after this capstone?',
    testing: 'Product roadmap judgment and awareness of unvalidated assumptions.',
    answer:
      'First, usability testing with gig workers (outdoors/200% type) and Lithuanian students; second, automating Style Dictionary CI checks for iOS and Android parity.',
    evidence: 'Outcomes & Validation section explicitly separates prototype capabilities from future validation.',
    followUpQuestion: 'Why test with users first before adding more features?',
    followUpAnswer: 'Because card freeze speed and payout clarity are high-stress flows that need real-world validation.',
  },

  // Design Foundations (5)
  {
    category: 'Design Foundations',
    question: 'Why use three token layers?',
    testing: 'Core design-system architecture literacy.',
    answer:
      'Primitives store raw palette values, Brand Themes hold partner overrides, and Semantic tokens express UI intent. Separating them stops partner hexes from breaking Dark mode or contrast.',
    evidence: 'tallybridge-tokens/tokens/*.json (Primitives 164, Brand 19, Semantic Color 60, Layout/Type 93).',
    followUpQuestion: 'Why are there 4 Figma collections if it is a 3-tier architecture?',
    followUpAnswer: 'Semantic is split into Color (Light/Dark) and Layout & Type (Mobile/Tablet/Desktop) so modes stay orthogonal.',
  },
  {
    category: 'Design Foundations',
    question: 'What is the difference between primitive and semantic tokens?',
    testing: 'Precision in token naming and abstraction.',
    answer:
      'A primitive describes what a value is (e.g., yellow-400 = #FFD23F). A semantic token describes where and why it is used (e.g., button/primary-bg or text/brand).',
    evidence: 'Token Explorer shows every semantic token resolving to its underlying brand or primitive value.',
    followUpQuestion: 'Should components ever reference primitives directly?',
    followUpAnswer: 'Only for platform-locked constants like FCA legal neutrals; themed UI always reads semantic tokens.',
  },
  {
    category: 'Design Foundations',
    question: 'Why should components consume semantic tokens?',
    testing: 'Understanding how single-codebase multi-theming works.',
    answer:
      'Because DSButton and DSCard never ask "is this Unifold or Harbourside?"—they read var(--button-primary-bg) and var(--card-bg), which swap automatically per theme.',
    evidence: 'DesignSystemComponents.tsx uses CSS custom properties generated by buildThemeCssProperties().',
    followUpQuestion: 'What happens if a new semantic token is added later?',
    followUpAnswer: 'Every partner theme inherits its fallback or contrast-checked mapping from one place.',
  },
  {
    category: 'Design Foundations',
    question: 'Why should the spacing system be shared?',
    testing: 'Ergonomics and responsive layout discipline.',
    answer:
      'A shared 4pt spacing scale and 48px minimum tap area protect usability in rain, at 200% font scale, and in longer Lithuanian strings across every partner.',
    evidence: 'tap-area/min (48px) and .is-200pct responsive stacking in app.css.',
    followUpQuestion: 'Can a partner request denser tables?',
    followUpAnswer: 'No—density is controlled by Layout modes (Mobile/Tablet/Desktop), not partner overrides.',
  },
  {
    category: 'Design Foundations',
    question: 'Why should partner fonts be restricted?',
    testing: 'Balancing brand expression against financial legibility.',
    answer:
      'Partners can pick an audited heading font (Inter, Manrope, or Space Grotesk), while body text and currency amounts stay locked on Inter for tabular numerals and Lithuanian diacritics.',
    evidence: 'engine.ts locks font/body to Inter and applies font/heading only to .tb-heading.',
    followUpQuestion: 'What if a partner insists on their custom serif for balances?',
    followUpAnswer: 'We show how non-tabular serifs cause £/€ column jitter and fail small-screen legibility.',
  },

  // Accessibility (4)
  {
    category: 'Accessibility',
    question: 'What happens if a partner provides a light yellow?',
    testing: 'Handling real-world brand collisions with WCAG 2.2 AA.',
    answer:
      'Unifold #FFD23F fails 4.5:1 on white (around 1.46:1). We keep #FFD23F on solid fills paired with dark ink (#151A22), and auto-derive a darker passing shade for text links and focus borders.',
    evidence: 'Partner Studio preset "Unifold Yellow (Raw Fail Test)" demonstrates the exact contrast audit.',
    followUpQuestion: 'Does that dilute the Unifold brand?',
    followUpAnswer: 'No—the button fills and card accents stay true #FFD23F while text stays readable.',
  },
  {
    category: 'Accessibility',
    question: 'How do you derive accessible alternatives?',
    testing: 'Technical understanding of the contrast algorithm.',
    answer:
      'engine.ts calculates WCAG relative luminance and iteratively darkens Light-mode text/link tokens until >= 4.5:1 against page/bg, and lifts Dark-mode accents until >= 4.5:1 on dark surfaces.',
    evidence: 'contrastRatio() and deriveCustomBrandTokens() in src/tokens/engine.ts.',
    followUpQuestion: 'What about non-text UI like borders and switch tracks?',
    followUpAnswer: 'Interactive borders and switch tracks are checked against the 3:1 non-text UI threshold.',
  },
  {
    category: 'Accessibility',
    question: 'How do you validate contrast in both modes?',
    testing: 'Verification workflow rather than one-off manual checks.',
    answer:
      'evaluateContrast() runs 20 semantic foreground/background pairs for the active brand and mode, surfacing the live AA pass count in the workbench header and Partner Studio.',
    evidence: 'Topbar AA badge + Tokens & WCAG view.',
    followUpQuestion: 'Does passing 20/20 in the workbench guarantee full app compliance?',
    followUpAnswer: 'It validates the token pairs automatically; screen-level keyboard, zoom, and assistive tech testing remain essential.',
  },
  {
    category: 'Accessibility',
    question: 'What happens when a user increases font size to 200%?',
    testing: 'Real-world Dynamic Type testing (Callum on Android).',
    answer:
      'Typography scales via CSS variables, 2-column action grids stack to 1 column (.is-200pct), and transaction rows use min-width: 0 so amounts never clip.',
    evidence: 'Left sidebar 100% / 150% / 200% Dynamic Type toggle on MobileAppSimulator.',
    followUpQuestion: 'What about the bottom tab bar at 200%?',
    followUpAnswer: 'Tab labels stay concise and icons remain anchored inside 48px+ touch targets.',
  },

  // Components & Architecture (4)
  {
    category: 'Components & Architecture',
    question: 'How do you avoid component duplication?',
    testing: 'Codebase consolidation strategy.',
    answer:
      'All 4 brands and Custom themes render the exact same React components in DesignSystemComponents.tsx, driven purely by CSS custom properties.',
    evidence: 'Visual Design Wall renders 4 partner phones side by side from one component set.',
    followUpQuestion: 'How do you stop engineers from adding `if (brand === "Unifold")`?',
    followUpAnswer: 'Component props accept semantic variants and slots, never brand IDs.',
  },
  {
    category: 'Components & Architecture',
    question: 'How do you support a feature that only one partner needs?',
    testing: 'Slot composition vs prop bloat or forks.',
    answer:
      'Through Card content slots: Harbourside match-day perks, Unifold campus coffee, and Shiftmates fuel rebates all render inside a shared DSCard slot.',
    evidence: 'PARTNER_PERKS slot in MobileAppSimulator.tsx.',
    followUpQuestion: 'When would you promote a partner slot to a core component?',
    followUpAnswer: 'Only when 2+ partners need the same pattern and it passes accessibility review.',
  },
  {
    category: 'Components & Architecture',
    question: 'How would you release a security fix across every partner?',
    testing: 'Connecting architecture back to the 11-day security fix problem.',
    answer:
      'Because card freeze, PIN reveal, and FCA blocks live in one shared component library, patching one shared component updates every partner build in a single release.',
    evidence: 'Single DSBottomSheet freeze flow shared across all 4 brands.',
    followUpQuestion: 'What about mobile app store release delays?',
    followUpAnswer: 'Code consolidation removes the 11-day multi-repo porting lag; store review still applies per binary.',
  },
  {
    category: 'Components & Architecture',
    question: 'How would the token architecture work across iOS, Android and web?',
    testing: 'Multi-platform token pipeline credibility.',
    answer:
      'The 4 JSON collections compile via Style Dictionary into CSS custom properties (Web), Swift tokens (iOS), and Kotlin/Compose tokens (Android), keeping semantic names identical.',
    evidence: 'tallybridge-tokens/ directory + WEB/iOS/ANDROID codeSyntax in TokenExplorerView.',
    followUpQuestion: 'Are Swift and Kotlin builds running live in this web app?',
    followUpAnswer: 'No—the web app demonstrates live CSS resolution and displays the iOS/Android syntax mappings.',
  },

  // Security & Governance (4)
  {
    category: 'Security & Governance',
    question: 'Which surfaces are locked?',
    testing: 'Clarity on platform guardrails.',
    answer:
      'FCA regulatory notices (legal/*, 0px radius, Inter), frozen card states, security icons, body/figure typography, 48px touch targets, and 0ms money-movement motion.',
    evidence: 'Governance & Docs + DSRegulatoryNoticeBlock + .tb-money-surface.',
    followUpQuestion: 'Why give the FCA block 0px border radius?',
    followUpAnswer: 'Sharp corners visually distinguish statutory legal disclosures from rounded partner marketing cards.',
  },
  {
    category: 'Security & Governance',
    question: 'Why can partners not customise regulatory notices?',
    testing: 'Compliance and user-trust reasoning.',
    answer:
      'Partner tints or rounded promotional styling can reduce contrast or make mandatory FCA safeguarding text look like an optional ad.',
    evidence: 'DSRegulatoryNoticeBlock hard-binds --legal-bg, --legal-border, and --legal-text.',
    followUpQuestion: 'What if a partner’s brand is dark-first like Harbourside FC?',
    followUpAnswer: 'The legal block still uses its audited high-contrast neutral surface.',
  },
  {
    category: 'Security & Governance',
    question: 'How do you control partner-specific requests?',
    testing: 'Design system governance process.',
    answer:
      'Requests go through a 3-step gate: check if an existing semantic variant covers it, compose it in a Card slot if partner-only, or review for core addition if multi-partner.',
    evidence: 'Governance & Docs customisation vs locked matrix.',
    followUpQuestion: 'How do you say no to a high-value partner?',
    followUpAnswer: 'Show them the 10-week vs <2-week launch impact and live preview of their brand in Partner Studio.',
  },
  {
    category: 'Security & Governance',
    question: 'What happens when regulatory content changes?',
    testing: 'Maintainability of locked compliance surfaces.',
    answer:
      'Updating DSRegulatoryNoticeBlock (and its locale strings) propagates the new wording to every partner simultaneously.',
    evidence: 'Edge Case #8 and locales.ts regulatory string.',
    followUpQuestion: 'Does that require partner re-theming?',
    followUpAnswer: 'No, because regulatory surfaces do not depend on partner tokens.',
  },

  // User Experience (4)
  {
    category: 'User Experience',
    question: 'Why is the freeze-card action designed this way?',
    testing: 'High-stress fintech UX reasoning (Aiste & Callum).',
    answer:
      'Card freeze is one tap from Home/Cards, opens a clear biometric confirmation sheet to prevent accidental taps, handles network failures with retry, and offers 1-tap replacement ordering.',
    evidence: 'MobileAppSimulator Cards tab + DSBottomSheet freeze flow.',
    followUpQuestion: 'Why keep Direct Debits mention visible when frozen?',
    followUpAnswer: 'It reduces panic by reassuring users that rent and recurring bills will not bounce.',
  },
  {
    category: 'User Experience',
    question: 'How do you reduce anxiety in a lost-card scenario?',
    testing: 'Emotional design under stress.',
    answer:
      'Unambiguous frozen card visual state, immediate confirmation, clear next step ("Order replacement card"), and a combined state banner if the card is also expired.',
    evidence: 'DSVirtualDebitCard frozen & expired_pending states.',
    followUpQuestion: 'Why avoid celebratory or bouncy animation here?',
    followUpAnswer: 'Security flows must feel calm, immediate, and predictable.',
  },
  {
    category: 'User Experience',
    question: 'How do you improve payout visibility?',
    testing: 'Callum’s gig-worker mental model.',
    answer:
      'Home separates Available balance from Pending holds, highlights settled gig payouts with an alert, and lets Callum tap any transaction to inspect clearing status or move £50 to a pot.',
    evidence: 'DSBalanceHeader, DSTransactionRow, and Transaction Details sheet.',
    followUpQuestion: 'Why keep money transfers at 0ms motion?',
    followUpAnswer: 'Financial state changes must be instantaneous and never obscured by decorative transitions.',
  },
  {
    category: 'User Experience',
    question: 'What happens when a transaction has missing information?',
    testing: 'Edge-case resilience in transaction feeds.',
    answer:
      'Missing merchant logos fall back to a neutral glyph with zero layout shift, and 60-character merchant names wrap cleanly while preserving right-aligned tabular amounts.',
    evidence: 'MobileAppSimulator edge-case stress toggles (60-char merchant + missing logo).',
    followUpQuestion: 'How do you test that live?',
    followUpAnswer: 'Toggle "60-char merchant + missing logo" in Live App & Journeys.',
  },

  // Evaluation & Reflection (4)
  {
    category: 'Evaluation & Reflection',
    question: 'What was your most important design decision?',
    testing: 'Synthesis of system + user + business impact.',
    answer:
      'Separating Partner Brand Themes from Semantic Tokens with automated contrast derivation—it solves Priyanka’s onboarding bottleneck while protecting Callum and Aiste’s legibility.',
    evidence: '4-collection token engine + Partner Studio contrast gate.',
    followUpQuestion: 'What was the biggest risk with that decision?',
    followUpAnswer: 'Over-constraining partners; solved by allowing heading font, radius presets, and Card perk slots.',
  },
  {
    category: 'Evaluation & Reflection',
    question: 'What was the hardest constraint?',
    testing: 'Engineering and design trade-off awareness.',
    answer:
      'Supporting bright brand colours like Unifold yellow (#FFD23F) across both Light and Dark modes without failing WCAG 2.2 AA or losing brand recognition.',
    evidence: 'Contrast audit and auto-derived link/dark tokens in engine.ts.',
    followUpQuestion: 'Did you have to compromise anywhere?',
    followUpAnswer: 'Text links on white use a derived darker gold rather than raw #FFD23F.',
  },
  {
    category: 'Evaluation & Reflection',
    question: 'What would you change if you had more time?',
    testing: 'Self-critique and realistic scope.',
    answer:
      'I would run moderated usability sessions with gig riders outdoors and Lithuanian students, and build automated visual regression snapshots across all 4 brands.',
    evidence: 'Documented under Future Opportunities in Outcomes & Validation.',
    followUpQuestion: 'Would you add more partner customisation options?',
    followUpAnswer: 'Only if partner research showed a clear gap that slots could not cover.',
  },
  {
    category: 'Evaluation & Reflection',
    question: 'How would you measure success after launch?',
    testing: 'Product metrics literacy without fabricating results.',
    answer:
      'Track median partner onboarding time (10 wks baseline toward <2 wks target), engineering hours per launch (£85k baseline), security patch rollout time (11 days baseline), and 100% automated AA pass rate.',
    evidence: 'Outcomes & Validation table separating baselines, capabilities, and future targets.',
    followUpQuestion: 'Which user metric would you watch alongside launch speed?',
    followUpAnswer: 'Card-freeze completion rate and time-to-freeze for Callum and Aiste.',
  },
];
