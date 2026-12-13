export interface AdsPracticeConfig {
  campaignType: 'search' | 'youtube_action' | 'youtube_views' | 'pmax' | 'smart';
  locationMode: 'presence' | 'presence_interest';
  displayExpansion: boolean;
  tvScreensEnabled: boolean;
  matchTypeMix: 'exact_phrase' | 'broad_uncapped' | 'smart_auto';
  negativesText: string;
  rsaHeadlines: [string, string, string];
  rsaDescription: string;
  ctaLabel: string;
  bidStrategy: 'max_clicks_capped' | 'max_conv' | 'target_cpa' | 'target_roas' | 'cpv';
  dailyBudgetUsd: number;
  maxCpcCapUsd: number;
  youtubeHookText: string;
  conversionLinkerOn: boolean;
  enhancedConvOn: boolean;
  primaryGoal: 'purchase_unique_id' | 'button_click_double' | 'none';
  pmaxBrandExcluded: boolean;
  pmaxCustomVideoUploaded: boolean;
}

export interface AdsCheckRule {
  label: string;
  test: (cfg: AdsPracticeConfig) => boolean;
}

export interface AdsPracticeProject {
  id: string;
  stage: 1 | 2 | 3 | 4;
  kind: 'challenge' | 'capstone';
  number: number;
  title: string;
  clientScenario: string;
  goalSummary: string;
  hint: string;
  xpReward: number;
  starter: AdsPracticeConfig;
  checks: AdsCheckRule[];
}

export const ADS_LAB_STAGES: { stage: 1 | 2 | 3 | 4; label: string; subtitle: string }[] = [
  { stage: 1, label: 'Stage 1 · Search Architecture', subtitle: 'Challenges 1–4 + Capstone 1' },
  { stage: 2, label: 'Stage 2 · RSA Copy & Bidding', subtitle: 'Challenges 5–8 + Capstone 2' },
  { stage: 3, label: 'Stage 3 · Conversion & GTM', subtitle: 'Challenges 9–10 + Capstone 3' },
  { stage: 4, label: 'Stage 4 · YouTube & PMax', subtitle: 'Challenges 11–12 + Capstone 4' },
];

const DEFAULT_BASE: AdsPracticeConfig = {
  campaignType: 'smart',
  locationMode: 'presence_interest',
  displayExpansion: true,
  tvScreensEnabled: true,
  matchTypeMix: 'broad_uncapped',
  negativesText: '',
  rsaHeadlines: ['Welcome', 'Best Deals', 'Click Site'],
  rsaDescription: 'Check out our website today for various digital options.',
  ctaLabel: 'Click Here Now For More',
  bidStrategy: 'max_conv',
  dailyBudgetUsd: 5,
  maxCpcCapUsd: 0,
  youtubeHookText: 'Hi guys welcome back to my channel today...',
  conversionLinkerOn: false,
  enhancedConvOn: false,
  primaryGoal: 'none',
  pmaxBrandExcluded: false,
  pmaxCustomVideoUploaded: false,
};

export const ADS_PRACTICE_PROJECTS: AdsPracticeProject[] = [
  {
    id: 'ads-ch-01',
    stage: 1,
    kind: 'challenge',
    number: 1,
    title: 'Challenge 01: Switch Out of Smart Mode & Fence Local Geo',
    clientScenario: 'A dental clinic in Lekki, Lagos complains people from London and Ghana click their ads wasting budget.',
    goalSummary: 'Switch Campaign Type to Search, set Location Mode to Presence Only, and uncheck Display Expansion.',
    hint: 'Choose Search Campaign -> Location Mode = Presence Only -> Turn Display Expansion OFF.',
    xpReward: 25,
    starter: { ...DEFAULT_BASE },
    checks: [
      { label: 'Campaign Type is Expert Search (not Smart Mode)', test: (c) => c.campaignType === 'search' },
      { label: 'Location Targeting uses Strict Presence Only', test: (c) => c.locationMode === 'presence' },
      { label: 'Display Expansion inside Search is disabled (OFF)', test: (c) => !c.displayExpansion },
    ],
  },
  {
    id: 'ads-ch-02',
    stage: 1,
    kind: 'challenge',
    number: 2,
    title: 'Challenge 02: Lock Down Match Types & Block Freebie Seekers',
    clientScenario: 'An Excel Certification Academy sees Search Terms wasted on "free excel torrent", "jobs", and "salary".',
    goalSummary: 'Switch Keyword Match Strategy to Exact & Phrase Mix and add at least 3 waste Negative Keywords (`free`, `jobs`, `torrent` or `crack`).',
    hint: 'Switch Match Strategy to Exact + Phrase, then include `free`, `jobs`, `torrent` inside Negative Keywords.',
    xpReward: 25,
    starter: { ...DEFAULT_BASE, campaignType: 'search', locationMode: 'presence', displayExpansion: false },
    checks: [
      { label: 'Keyword Match uses Exact & Phrase control (not Broad Uncapped)', test: (c) => c.matchTypeMix === 'exact_phrase' },
      {
        label: 'Negatives block at least 3 waste modifiers (free, jobs/salary, torrent/crack/pdf)',
        test: (c) => {
          const lower = c.negativesText.toLowerCase();
          const hits = ['free', 'job', 'salary', 'torrent', 'crack', 'pdf'].filter((w) => lower.includes(w));
          return hits.length >= 3;
        },
      },
    ],
  },
  {
    id: 'ads-ch-03',
    stage: 1,
    kind: 'challenge',
    number: 3,
    title: 'Challenge 03: Set Realistic Launch Budget & Capped Max Clicks',
    clientScenario: 'New account with 0 historical conversions keeps paying $6.50 spike clicks on uncapped settings.',
    goalSummary: 'Use Max Clicks (Capped), set Daily Budget >= $15/day, and set Max CPC Bid Cap between $0.40 and $2.00.',
    hint: 'Pick `Max Clicks (With CPC Cap)`, raise daily budget >= $15, and set Max CPC cap <= $2.00 (> $0).',
    xpReward: 25,
    starter: { ...DEFAULT_BASE, campaignType: 'search', bidStrategy: 'max_conv', dailyBudgetUsd: 5, maxCpcCapUsd: 0 },
    checks: [
      { label: 'Bid Strategy is Max Clicks (With CPC Cap)', test: (c) => c.bidStrategy === 'max_clicks_capped' },
      { label: 'Daily Budget is >= $15/day for steady test volume', test: (c) => c.dailyBudgetUsd >= 15 },
      { label: 'Max CPC Bid Ceiling sits safely between $0.40 and $2.00', test: (c) => c.maxCpcCapUsd >= 0.4 && c.maxCpcCapUsd <= 2.0 },
    ],
  },
  {
    id: 'ads-ch-04',
    stage: 1,
    kind: 'challenge',
    number: 4,
    title: 'Challenge 04: Fix Geographic & Channel Waste Together',
    clientScenario: 'Audit alert: local Abuja training hub running broad Search + Display expansion to Worldwide Interest users.',
    goalSummary: 'Isolate Search strictly (`Display OFF`), enforce `Presence Only`, and block `free` & `vacancy` negatives.',
    hint: 'Check Campaign Type = Search, Display = OFF, Presence Only, Exact/Phrase, and add `free, vacancy`.',
    xpReward: 25,
    starter: { ...DEFAULT_BASE, campaignType: 'search', displayExpansion: true, locationMode: 'presence_interest', matchTypeMix: 'broad_uncapped' },
    checks: [
      { label: 'Pure Search Network (Display OFF)', test: (c) => c.campaignType === 'search' && !c.displayExpansion },
      { label: 'Presence Only geo protection enabled', test: (c) => c.locationMode === 'presence' },
      { label: 'Exact + Phrase Match active', test: (c) => c.matchTypeMix === 'exact_phrase' },
      { label: 'Negative Keywords include `free` and `vacancy` or `jobs`', test: (c) => {
        const l = c.negativesText.toLowerCase();
        return l.includes('free') && (l.includes('vacancy') || l.includes('job'));
      } },
    ],
  },
  {
    id: 'ads-cap-01',
    stage: 1,
    kind: 'capstone',
    number: 5,
    title: 'CAPSTONE 1: Complete Local Service Search Launch Blueprint',
    clientScenario: 'Launch a clean Day-1 Search campaign for Intech Digital Training Center in Nigeria targeting serious enrollees.',
    goalSummary: 'Assemble complete zero-waste Search setup: Search + Presence Only + Display OFF + Exact/Phrase + >=3 Negatives + Max Clicks Capped >= $15/day.',
    hint: 'Combine all Stage 1 checks: Search, Presence Only, Display OFF, Exact+Phrase, 3+ Negatives, Max Clicks Capped ($0.60–$1.80), Budget >= $15.',
    xpReward: 50,
    starter: { ...DEFAULT_BASE },
    checks: [
      { label: 'Expert Search + Display OFF', test: (c) => c.campaignType === 'search' && !c.displayExpansion },
      { label: 'Strict Presence-Only Geo Targeting', test: (c) => c.locationMode === 'presence' },
      { label: 'Exact/Phrase Match + >= 3 Waste Negatives', test: (c) => {
        const hits = ['free', 'job', 'salary', 'torrent', 'crack', 'pdf'].filter((w) => c.negativesText.toLowerCase().includes(w));
        return c.matchTypeMix === 'exact_phrase' && hits.length >= 3;
      } },
      { label: 'Capped Max Clicks ($0.40–$2.00) with Budget >= $15', test: (c) => c.bidStrategy === 'max_clicks_capped' && c.maxCpcCapUsd >= 0.4 && c.maxCpcCapUsd <= 2.0 && c.dailyBudgetUsd >= 15 },
    ],
  },
  {
    id: 'ads-ch-05',
    stage: 2,
    kind: 'challenge',
    number: 6,
    title: 'Challenge 05: Write 3 Distinct 30-Character RSA Headlines',
    clientScenario: 'Your ad headlines keep getting truncated or rejected for weak variety ("Click Here", "Best", "Hello").',
    goalSummary: 'Write 3 unique headlines (each 8–30 chars, zero ALL CAPS spam) covering Topic, Benefit/Outcome, and Action CTA.',
    hint: 'Example: H1 `Google & YouTube Ads Course` (27ch), H2 `110+ Illustrated Walkthroughs` (29ch), H3 `Enroll & Practice Live` (22ch).',
    xpReward: 30,
    starter: { ...DEFAULT_BASE, campaignType: 'search', rsaHeadlines: ['BEST COURSE EVER NOW!!!', 'Click', 'Click Here'] },
    checks: [
      {
        label: 'All 3 RSA Headlines are 10 to 30 characters long',
        test: (c) => c.rsaHeadlines.every((h) => h.trim().length >= 10 && h.trim().length <= 30),
      },
      {
        label: 'All 3 Headlines are distinct (no duplicate copy)',
        test: (c) => new Set(c.rsaHeadlines.map((h) => h.trim().toLowerCase())).size === 3,
      },
      {
        label: 'No ALL CAPS / multi-exclamation policy spam',
        test: (c) => c.rsaHeadlines.every((h) => !h.includes('!!') && h !== h.toUpperCase()),
      },
    ],
  },
  {
    id: 'ads-ch-06',
    stage: 2,
    kind: 'challenge',
    number: 7,
    title: 'Challenge 06: Craft Persuasive 90-Character Description & Clean CTA',
    clientScenario: 'Descriptions feel vague ("We offer nice services"). Searchers need tangible proof & action clarity.',
    goalSummary: 'Write a crisp Description (40–90 chars) mentioning real course proof + set CTA label <= 10 characters (e.g. `Enroll Now`).',
    hint: 'Description example (78ch): `Master Search & YouTube Ads with 110+ slides, live labs & verified certificate.` CTA: `Enroll Now`.',
    xpReward: 30,
    starter: { ...DEFAULT_BASE, campaignType: 'search', rsaDescription: 'We are cool.', ctaLabel: 'Click Right Here Now Today' },
    checks: [
      { label: 'Description length is 40 to 90 characters', test: (c) => c.rsaDescription.trim().length >= 40 && c.rsaDescription.trim().length <= 90 },
      { label: 'CTA Button text fits <= 10 characters cleanly', test: (c) => c.ctaLabel.trim().length >= 4 && c.ctaLabel.trim().length <= 10 },
    ],
  },
  {
    id: 'ads-ch-07',
    stage: 2,
    kind: 'challenge',
    number: 8,
    title: 'Challenge 07: Upgrade Mature Account to Target CPA',
    clientScenario: 'Campaign now generates 42 clean purchases/month with enhanced conversions active; Max Clicks is plateauing.',
    goalSummary: 'Keep Tracking + Enhanced Conversions ON, switch Bid Strategy to Target CPA, and raise Daily Budget >= $30.',
    hint: 'Turn Conversion Linker & Enhanced Conversions ON -> Select `Target CPA` -> Set Daily Budget >= $30.',
    xpReward: 30,
    starter: { ...DEFAULT_BASE, campaignType: 'search', bidStrategy: 'max_clicks_capped', dailyBudgetUsd: 15, conversionLinkerOn: true, enhancedConvOn: false, primaryGoal: 'purchase_unique_id' },
    checks: [
      { label: 'Primary Purchase + Linker + Enhanced Conversions active', test: (c) => c.conversionLinkerOn && c.enhancedConvOn && c.primaryGoal === 'purchase_unique_id' },
      { label: 'Bidding upgraded to Target CPA', test: (c) => c.bidStrategy === 'target_cpa' },
      { label: 'Daily Budget scaled >= $30/day', test: (c) => c.dailyBudgetUsd >= 30 },
    ],
  },
  {
    id: 'ads-ch-08',
    stage: 2,
    kind: 'challenge',
    number: 9,
    title: 'Challenge 08: Value-Based Target ROAS for E-Commerce Store',
    clientScenario: 'Store sells ₦15k pouches AND ₦350k laptops; flat conversions keep selling cheap items.',
    goalSummary: 'Use `Target ROAS`, ensure Purchase with Transaction ID is Primary, and verify Display is OFF on Search.',
    hint: 'Set Search + Display OFF + Primary Purchase w/ ID + Bid Strategy = `Target ROAS`.',
    xpReward: 30,
    starter: { ...DEFAULT_BASE, campaignType: 'search', displayExpansion: false, bidStrategy: 'max_clicks_capped', conversionLinkerOn: true, primaryGoal: 'purchase_unique_id' },
    checks: [
      { label: 'Target ROAS bidding active', test: (c) => c.bidStrategy === 'target_roas' },
      { label: 'Purchase w/ Transaction ID marked Primary', test: (c) => c.primaryGoal === 'purchase_unique_id' && c.conversionLinkerOn },
      { label: 'Pure Search isolation (Display OFF)', test: (c) => c.campaignType === 'search' && !c.displayExpansion },
    ],
  },
  {
    id: 'ads-cap-02',
    stage: 2,
    kind: 'capstone',
    number: 10,
    title: 'CAPSTONE 2: High-CTR Search Ad + Smart Bidding Scale Kit',
    clientScenario: 'Build a scaling-ready Search campaign with excellent RSA diversity, crisp 90ch pitch, clean tracking, and Target CPA.',
    goalSummary: 'Pass all RSA character/quality rules, clean Search isolation, Primary Purchase tracking, and Target CPA/ROAS scaling.',
    hint: '3 unique 10–30ch headlines (mixed case), 40–90ch description, Linker + Enhanced ON, Purchase w/ ID, Target CPA or Target ROAS, Presence Only, Display OFF.',
    xpReward: 50,
    starter: { ...DEFAULT_BASE, campaignType: 'search' },
    checks: [
      { label: '3 distinct non-spam RSA Headlines (10–30 chars each)', test: (c) => c.rsaHeadlines.every((h) => h.trim().length >= 10 && h.trim().length <= 30 && !h.includes('!!') && h !== h.toUpperCase()) && new Set(c.rsaHeadlines.map((h) => h.trim().toLowerCase())).size === 3 },
      { label: 'Strong 40–90 char Description + <= 10ch CTA', test: (c) => c.rsaDescription.trim().length >= 40 && c.rsaDescription.trim().length <= 90 && c.ctaLabel.trim().length >= 4 && c.ctaLabel.trim().length <= 10 },
      { label: 'Search Pure + Presence Only + Exact/Phrase', test: (c) => c.campaignType === 'search' && !c.displayExpansion && c.locationMode === 'presence' && c.matchTypeMix === 'exact_phrase' },
      { label: 'Clean Tracking + Smart Bidding (`target_cpa` or `target_roas`)', test: (c) => c.conversionLinkerOn && c.enhancedConvOn && c.primaryGoal === 'purchase_unique_id' && (c.bidStrategy === 'target_cpa' || c.bidStrategy === 'target_roas') },
    ],
  },
  {
    id: 'ads-ch-09',
    stage: 3,
    kind: 'challenge',
    number: 11,
    title: 'Challenge 09: Eliminate Double-Counted Button-Click Conversions',
    clientScenario: 'Client dashboard claims 200 conversions/week while bank account only shows 45 orders! A raw button-click trigger is Primary.',
    goalSummary: 'Switch Primary Goal to `Purchase w/ Unique Transaction ID`, enable GTM Conversion Linker, and enable SHA-256 Enhanced Conversions.',
    hint: 'Set Primary Goal = `Purchase w/ Transaction ID`, toggle Conversion Linker ON and Enhanced Conversions ON.',
    xpReward: 35,
    starter: { ...DEFAULT_BASE, campaignType: 'search', conversionLinkerOn: false, enhancedConvOn: false, primaryGoal: 'button_click_double' },
    checks: [
      { label: 'Primary Goal uses deduplicated Purchase/Lead (`purchase_unique_id`)', test: (c) => c.primaryGoal === 'purchase_unique_id' },
      { label: 'GTM Conversion Linker active across All Pages', test: (c) => c.conversionLinkerOn },
      { label: 'Enhanced Conversions (SHA-256) active', test: (c) => c.enhancedConvOn },
    ],
  },
  {
    id: 'ads-ch-10',
    stage: 3,
    kind: 'challenge',
    number: 12,
    title: 'Challenge 10: Safari ITP & Cross-Browser Attribution Shield',
    clientScenario: 'iOS Safari buyers clicking Search ads show as Direct/Unknown in reports after 24 hours.',
    goalSummary: 'Turn on GTM Conversion Linker (All Pages) + Enhanced Conversions + accurate Primary Purchase deduplication.',
    hint: 'Ensure all 3 Tracking switches are configured cleanly.',
    xpReward: 35,
    starter: { ...DEFAULT_BASE, campaignType: 'search', conversionLinkerOn: false, enhancedConvOn: true, primaryGoal: 'none' },
    checks: [
      { label: 'Conversion Linker enabled for first-party GCLID cookies', test: (c) => c.conversionLinkerOn },
      { label: 'SHA-256 Enhanced Conversions enabled', test: (c) => c.enhancedConvOn },
      { label: 'Primary Goal deduplicated via Transaction ID', test: (c) => c.primaryGoal === 'purchase_unique_id' },
    ],
  },
  {
    id: 'ads-cap-03',
    stage: 3,
    kind: 'capstone',
    number: 13,
    title: 'CAPSTONE 3: Bulletproof Conversion & Attribution Repair',
    clientScenario: 'Rescue a broken client account suffering fake 2x conversion inflation, missing Safari attribution, and Smart Bidding chaos.',
    goalSummary: 'Fix Primary Goal deduplication, enable Conversion Linker + Enhanced Conversions, and pair with `Max Conversions` or `Target CPA`.',
    hint: 'Fix Primary Goal -> Linker ON -> Enhanced ON -> Bid Strategy = `max_conv` or `target_cpa` -> Budget >= $20.',
    xpReward: 50,
    starter: { ...DEFAULT_BASE, campaignType: 'search', primaryGoal: 'button_click_double', bidStrategy: 'max_clicks_capped', conversionLinkerOn: false, enhancedConvOn: false },
    checks: [
      { label: 'Deduplicated Purchase / Lead Goal marked Primary', test: (c) => c.primaryGoal === 'purchase_unique_id' },
      { label: 'Conversion Linker + Enhanced Conversions both enabled', test: (c) => c.conversionLinkerOn && c.enhancedConvOn },
      { label: 'Bidding uses Conversion optimization (`max_conv` or `target_cpa`)', test: (c) => c.bidStrategy === 'max_conv' || c.bidStrategy === 'target_cpa' },
      { label: 'Clean Geo + Display OFF safeguard', test: (c) => c.locationMode === 'presence' && !c.displayExpansion },
    ],
  },
  {
    id: 'ads-ch-11',
    stage: 4,
    kind: 'challenge',
    number: 14,
    title: 'Challenge 11: YouTube 0–5s Hook & TV Screen Waste Guard',
    clientScenario: 'YouTube Video Action campaign sees 86% Skip Rate at 5s (`"Hi guys..."`) and burns 30% spend on Living-Room Smart TVs.',
    goalSummary: 'Choose `YouTube Video Action`, turn OFF TV Screens, write a sharp 0–5s pain/outcome Hook (not "Hi guys"), and set <= 10ch CTA.',
    hint: 'Switch Campaign to `YouTube Action`, uncheck TV Screens, replace "Hi guys..." hook with a bold question/callout (e.g. `Stop burning ad budget—learn YouTube Ads`), CTA `Enroll Now`.',
    xpReward: 35,
    starter: { ...DEFAULT_BASE, campaignType: 'youtube_views', tvScreensEnabled: true, youtubeHookText: 'Hi guys welcome back to my channel today...', ctaLabel: 'Visit Webpage For Info' },
    checks: [
      { label: 'Campaign Objective set to YouTube Video Action (Conversions)', test: (c) => c.campaignType === 'youtube_action' },
      { label: 'Living-Room TV Screens excluded for click efficiency', test: (c) => !c.tvScreensEnabled },
      { label: '0–5s Hook avoids slow "Hi guys / welcome back" intro (>= 20 chars)', test: (c) => {
        const l = c.youtubeHookText.trim().toLowerCase();
        return l.length >= 20 && !l.startsWith('hi guys') && !l.includes('welcome back');
      } },
      { label: 'YouTube Primary CTA fits <= 10 characters', test: (c) => c.ctaLabel.trim().length >= 4 && c.ctaLabel.trim().length <= 10 },
    ],
  },
  {
    id: 'ads-ch-12',
    stage: 4,
    kind: 'challenge',
    number: 15,
    title: 'Challenge 12: Protect Performance Max From Slideshow & Brand Cannibalization',
    clientScenario: 'PMax is stealing cheap Brand Search clicks AND showing ugly auto-generated slideshow videos on YouTube.',
    goalSummary: 'Select `Performance Max`, enable `Brand Exclusions`, confirm `Custom Video Uploaded`, and verify clean Primary tracking.',
    hint: 'Choose `Performance Max` -> Toggle Brand Exclusion ON -> Toggle Custom Video Uploaded ON -> Clean Tracking.',
    xpReward: 35,
    starter: { ...DEFAULT_BASE, campaignType: 'pmax', pmaxBrandExcluded: false, pmaxCustomVideoUploaded: false, conversionLinkerOn: true, primaryGoal: 'purchase_unique_id' },
    checks: [
      { label: 'Campaign Type is Performance Max', test: (c) => c.campaignType === 'pmax' },
      { label: 'Brand Exclusions enabled to measure true cold ROAS', test: (c) => c.pmaxBrandExcluded },
      { label: 'Custom 16:9 / 9:16 Video uploaded (no robotic auto-slideshows)', test: (c) => c.pmaxCustomVideoUploaded },
      { label: 'Clean Conversion Linker + Primary Goal active', test: (c) => c.conversionLinkerOn && c.primaryGoal === 'purchase_unique_id' },
    ],
  },
  {
    id: 'ads-cap-04',
    stage: 4,
    kind: 'capstone',
    number: 16,
    title: 'CAPSTONE 4: Full-Funnel YouTube Action Conversion Machine',
    clientScenario: 'Ship a production-grade YouTube Action campaign converting cold Search-intent researchers profitably for Intech Academy.',
    goalSummary: 'Configure YouTube Action + Target CPA/Max Conv + Presence Only + TV Excluded + Strong 0–5s Hook + <=10ch CTA + Full Tracking + Budget >= $25.',
    hint: 'YouTube Action, Presence Only, TV OFF, Strong 0–5s Hook (>=20ch), CTA <=10ch, Linker & Enhanced ON, Purchase w/ ID, `max_conv` or `target_cpa`, Budget >= $25.',
    xpReward: 50,
    starter: { ...DEFAULT_BASE },
    checks: [
      { label: 'YouTube Video Action + Conversion Bidding (`max_conv` or `target_cpa`)', test: (c) => c.campaignType === 'youtube_action' && (c.bidStrategy === 'max_conv' || c.bidStrategy === 'target_cpa') },
      { label: 'TV Screens Disabled + Strict Presence Geo', test: (c) => !c.tvScreensEnabled && c.locationMode === 'presence' },
      { label: 'Pattern-Interrupt 0–5s Hook + <= 10ch CTA Button', test: (c) => {
        const l = c.youtubeHookText.trim().toLowerCase();
        return l.length >= 20 && !l.startsWith('hi guys') && !l.includes('welcome back') && c.ctaLabel.trim().length >= 4 && c.ctaLabel.trim().length <= 10;
      } },
      { label: 'Full GTM Linker + Enhanced Conversions + Budget >= $25', test: (c) => c.conversionLinkerOn && c.enhancedConvOn && c.primaryGoal === 'purchase_unique_id' && c.dailyBudgetUsd >= 25 },
    ],
  },
];

export interface SimulatedAdsMetrics {
  qualityScore: number;
  estCtrPct: number;
  estCpcUsd: number;
  estCpaUsd: number;
  projectedRoas: number;
  wasteLeakPct: number;
}

export function simulateAdsMetrics(cfg: AdsPracticeConfig): SimulatedAdsMetrics {
  let qs = 5;
  if (cfg.campaignType !== 'smart') qs += 1;
  if (!cfg.displayExpansion || cfg.campaignType !== 'search') qs += 1;
  if (cfg.matchTypeMix === 'exact_phrase') qs += 1;
  if (cfg.rsaHeadlines.every((h) => h.trim().length >= 10 && h.trim().length <= 30) && new Set(cfg.rsaHeadlines).size === 3) qs += 1;
  if (cfg.rsaDescription.trim().length >= 40 && cfg.rsaDescription.trim().length <= 90) qs += 1;
  qs = Math.max(2, Math.min(10, qs));

  let waste = 5;
  if (cfg.campaignType === 'smart') waste += 35;
  if (cfg.locationMode === 'presence_interest') waste += 18;
  if (cfg.campaignType === 'search' && cfg.displayExpansion) waste += 22;
  if ((cfg.campaignType === 'youtube_action' || cfg.campaignType === 'youtube_views') && cfg.tvScreensEnabled) waste += 16;
  if (cfg.matchTypeMix === 'broad_uncapped' && cfg.campaignType === 'search') waste += 14;
  if (cfg.negativesText.trim().length < 8 && cfg.campaignType === 'search') waste += 10;
  if (cfg.campaignType === 'pmax' && !cfg.pmaxBrandExcluded) waste += 15;
  waste = Math.min(85, waste);

  const isVideo = cfg.campaignType === 'youtube_action' || cfg.campaignType === 'youtube_views';
  const baseCtr = isVideo ? 0.9 : 4.2;
  const hookStrong =
    cfg.youtubeHookText.trim().length >= 20 &&
    !cfg.youtubeHookText.trim().toLowerCase().startsWith('hi guys');
  const estCtrPct = Number(
    (
      baseCtr +
      (qs - 5) * 0.65 +
      (isVideo && hookStrong ? 0.65 : 0) +
      (cfg.ctaLabel.trim().length <= 10 ? 0.35 : 0)
    ).toFixed(2)
  );

  const rawCpc = isVideo ? 0.42 : Math.max(0.28, 1.85 - qs * 0.13);
  const estCpcUsd =
    cfg.bidStrategy === 'max_clicks_capped' && cfg.maxCpcCapUsd > 0
      ? Number(Math.min(rawCpc, cfg.maxCpcCapUsd).toFixed(2))
      : Number(rawCpc.toFixed(2));

  const trackingFactor =
    (cfg.conversionLinkerOn ? 1 : 1.25) *
    (cfg.enhancedConvOn ? 0.88 : 1.05) *
    (cfg.primaryGoal === 'purchase_unique_id' ? 0.9 : 1.35);

  const estCpaUsd = Number(
    Math.max(4.8, (8.5 + waste * 0.28) * trackingFactor).toFixed(2)
  );
  const projectedRoas = Number((45 / estCpaUsd).toFixed(2));

  return {
    qualityScore: qs,
    estCtrPct: Math.max(0.3, estCtrPct),
    estCpcUsd,
    estCpaUsd,
    projectedRoas,
    wasteLeakPct: waste,
  };
}
