import type { CourseModuleSection, SlideVisualSpec } from '../../types/academy';

interface GadsSlideInput {
  code: string;
  title: string;
  body: string[];
  bullets: string[];
  notes: string;
  visual: SlideVisualSpec;
}

function makeGadsSlide(input: GadsSlideInput): CourseModuleSection {
  return {
    code: input.code,
    title: input.title,
    body: input.body,
    bullets: input.bullets,
    notes: input.notes,
    visual: input.visual,
  };
}

// Modules 1, 2, 3 — 22 illustrated slides each = 66 slides
export const GOOGLE_ADS_SLIDES_PART_A: Record<string, CourseModuleSection[]> = {
  'course08-mod-1': [
    makeGadsSlide({
      code: '1.1',
      title: 'How the Google Ads Ecosystem & Intent Economy Works',
      body: [
        'Unlike social feeds where ads interrupt scrolling, Google Search captures **active commercial intent** the exact second a buyer searches for a solution—while Display and YouTube build awareness and retarget visitors across millions of partner sites and videos.',
        'Mastering Google Ads means matching the right campaign network to the right stage of customer readiness instead of forcing one ad format everywhere.',
      ],
      bullets: [
        'Search Network: Captures high-intent queries like "laptop repair Ikeja" or "accounting software Nigeria".',
        'YouTube Video Network: Builds trust and demand through skippable hooks, demos, and Shorts.',
        'Display & Discovery/Demand Gen: Reaches audiences browsing news, Gmail, and YouTube feeds.',
      ],
      notes: 'Beginners often boost posts expecting Google Search results or run Search ads for products nobody knows exist yet. Always ask: are people already searching for this solution, or do we need YouTube/Demand Gen to educate them first?',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Ecosystem',
        flowNodes: [
          { step: 'NETWORK 01', title: 'Google Search', detail: 'High buyer intent — responds directly to typed search queries.' },
          { step: 'NETWORK 02', title: 'YouTube Video', detail: 'Builds authority, demonstrates results, and retargets warm viewers.' },
          { step: 'NETWORK 03', title: 'Performance Max', detail: 'AI-driven cross-channel delivery across Search, YouTube, Maps & Gmail.' },
        ],
        caption: 'Figure 1.1: Core Google Ads traffic networks mapped by buyer intent.',
      },
    }),
    makeGadsSlide({
      code: '1.2',
      title: 'Account Hierarchy: Manager (MCC), Account, Campaign, Ad Group & Ads',
      body: [
        'Every clean Google Ads setup follows a strict 4-tier hierarchy inside the ad account: **Account -> Campaign -> Ad Group -> Keywords & Ads**. Budgets and targeting locations live at the **Campaign** level.',
        'Agencies and freelancers sit one level higher inside a **Google Ads Manager Account (MCC)** so one login safely manages 50+ client accounts without sharing passwords.',
      ],
      bullets: [
        'Campaign Level: Controls Daily Budget, Bid Strategy, Country/City Targeting, and Network.',
        'Ad Group Level: Groups tightly related keywords + matching Responsive Search Ads.',
        'Never dump 10 unrelated products into one Ad Group—split by theme for higher Quality Score.',
      ],
      notes: 'If you run ads for clients, NEVER put their business inside your personal ad account. Create a free Manager Account (MCC), request their 10-digit Customer ID, and link them cleanly so billing and data remain theirs.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Account Tree',
        dialogTitle: 'MCC 482-910-3341 -> Intech Client Account',
        outputBadge: '4-Tier Structure',
        ribbonButtons: ['MCC Level', 'Campaign: Search_Courses', 'Ad Group: Excel_Training', 'Ads & Keywords'],
        adMetrics: [
          { label: 'Active Campaigns', value: '4', delta: 'Clean budget split' },
          { label: 'Ad Groups', value: '12', delta: '1 theme each' },
          { label: 'Live RSAs', value: '24', delta: '2 per Ad Group' },
          { label: 'Negative Lists', value: '3', delta: 'Shared account-wide' },
        ],
        caption: 'Figure 1.2: Recommended Google Ads hierarchy isolating budgets and themes.',
      },
    }),
    makeGadsSlide({
      code: '1.3',
      title: 'Navigating the Google Ads Dashboard & Essential Columns',
      body: [
        'New advertisers feel overwhelmed by dozens of menus in Google Ads. Focus first on four daily workspaces: **Campaigns**, **Ad Groups**, **Search Keywords -> Search Terms**, and **Goals (Conversions)**.',
        'Customize your Columns layout (`Columns -> Modify columns`) so Cost, Conversions, Cost/Conv., CTR, Avg. CPC, and Search Impr. Share sit side-by-side.',
      ],
      bullets: [
        'Date Picker (Top Right): Always compare 7-day, 14-day, and 30-day trends before cutting ads.',
        'Left Navigation Rail: Switch fast between Campaigns, Insights & Reports, Audiences, and Tools.',
        'Filter Bar: Isolate "Enabled" campaigns so paused historical tests do not clutter reports.',
      ],
      notes: 'Before trusting any number in the dashboard, verify your top-right date range AND verify whether the "Status" filter shows All or Enabled campaigns.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Campaigns',
        dialogTitle: 'Google Ads · Customized Performance Columns',
        outputBadge: 'Last 30 Days',
        ribbonButtons: ['Customize Columns', 'Segment: Device', 'Filter: Enabled', 'Download CSV'],
        gridHeaders: ['Campaign', 'Cost', 'Clicks', 'CTR', 'Conv.', 'Cost/Conv.'],
        gridRows: [
          ['Search_Excel_NG', '$320.00', '1,420', '7.8%', '94', '$3.40'],
          ['YouTube_Enroll_NG', '$210.00', '890', '2.4%', '38', '$5.53'],
          ['Brand_Exact_Intech', '$45.00', '610', '24.5%', '52', '$0.87'],
        ],
        caption: 'Figure 1.3: Clean dashboard columns highlighting real conversions instead of vanity impressions.',
      },
    }),
    makeGadsSlide({
      code: '1.4',
      title: 'Switching From Smart Mode to Expert Mode Immediately',
      body: [
        'When creating a brand-new account, Google tries to steer beginners into a simplified wizard ("Smart Campaign") that hides keyword match types, negative keywords, and bidding controls.',
        'Always click **"Switch to Expert Mode"** (or "Create an account without a campaign" during onboarding) so you keep full control over every naira or dollar spent.',
      ],
      bullets: [
        'Expert Mode unlocks Exact & Phrase Match, Negative Keywords, and Ad Scheduling.',
        'Allows linking GA4 and Google Tag Manager before spending $1.',
        'Lets you separate Search Network from accidental Display Network expansion.',
      ],
      notes: 'Smart Campaigns routinely spend 60%+ of beginner budgets on irrelevant mobile games and broad queries. Never launch ads without Expert Mode active.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Setup Wizard',
        flowNodes: [
          { step: 'STEP 01', title: 'Skip Quick Wizard', detail: 'Click "Create an account without a campaign" on initial signup.' },
          { step: 'STEP 02', title: 'Confirm Timezone & Currency', detail: 'Set billing country, timezone (WAT), and currency permanently.' },
          { step: 'STEP 03', title: 'Unlock Expert Mode', detail: 'Access Manual CPC, Negative Keywords, YouTube & GA4 linking.' },
        ],
        caption: 'Figure 1.4: Onboarding flow to avoid Smart Mode lock-in.',
      },
    }),
    makeGadsSlide({
      code: '1.5',
      title: 'Setting Up Billing, Payment Thresholds, USD vs NGN & Tax Rules',
      body: [
        'Your **Account Currency** and **Time Zone** lock permanently at creation—they cannot be changed later without opening a fresh account. Confirm client billing currency before launching any campaign.',
        'For advertisers in Nigeria and emerging markets, choose a virtual/international dollar card or verified Naira bank card compatible with Google billing thresholds to prevent sudden "Suspicious Payment" pauses.',
      ],
      bullets: [
        'Automatic Payments: Google charges either at your billing threshold ($50 -> $200 -> $500) or every 30 days.',
        'Manual Payments: Prepay funds into the balance so ads pause automatically when balance reaches zero.',
        'Card Name Match: Ensure billing profile name matches the business/cardholder to minimize verification flags.',
      ],
      notes: 'Pre-fund cards before heavy weekend or festive promos. A single declined auto-charge freezes live high-ROAS campaigns and forces algorithms to re-learn after payment recovery.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Billing',
        dialogTitle: 'Billing Summary · Payment Profile & Threshold',
        outputBadge: 'Verified Active',
        adMetrics: [
          { label: 'Payment Mode', value: 'Auto Pay', delta: 'Threshold billing' },
          { label: 'Threshold', value: '$100.00', delta: 'Next auto charge' },
          { label: 'Backup Card', value: 'Enabled', delta: 'Prevents downtime' },
          { label: 'Currency Lock', value: 'USD ($)', delta: 'Permanent' },
        ],
        caption: 'Figure 1.5: Billing safeguard panel showing backup card and threshold tracking.',
      },
    }),
    makeGadsSlide({
      code: '1.6',
      title: 'Inside the Google Ads Auction: Ad Rank Formula Explained',
      body: [
        'Every time someone presses Enter on Google Search, an instant real-time auction runs in under 100 milliseconds. **The highest bidder does NOT automatically win Position 1.**',
        'Google ranks ads using **Ad Rank = Max CPC Bid × Quality Score + Expected Impact of Assets & Context**. That means an advertiser with a 9/10 Quality Score pays far less per click than a sloppy competitor.',
      ],
      bullets: [
        'Actual CPC Paid = (Ad Rank of Competitor Below You ÷ Your Quality Score) + $0.01.',
        'Better ad relevance literally acts as a permanent discount on every click you buy.',
        'Ad Assets (Sitelinks, Callouts) lift your Ad Rank even without raising your bid.',
      ],
      notes: 'This mathematical advantage is why agency pros obsess over tight Ad Groups and matching landing pages: doubling Quality Score from 4 to 8 can cut your Cost Per Click nearly in half!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Ad Auction',
        dialogTitle: 'Live Search Auction Simulation (4 Competitors)',
        outputBadge: 'Higher Quality = Lower CPC',
        gridHeaders: ['Advertiser', 'Max Bid', 'Quality Score', 'Ad Rank', 'Actual CPC Paid'],
        gridRows: [
          ['Intech Academy', '$1.50', '9 / 10', '13.50 (#1)', '$1.12'],
          ['Competitor B', '$2.00', '5 / 10', '10.00 (#2)', '$1.81'],
          ['Competitor C', '$3.00', '3 / 10', '9.00 (#3)', '$1.34'],
          ['Competitor D', '$1.00', '4 / 10', '4.00 (#4)', 'Did not place'],
        ],
        caption: 'Figure 1.6: Intech Academy wins Position #1 while paying less per click than Competitors B and C.',
      },
    }),
    makeGadsSlide({
      code: '1.7',
      title: 'Quality Score Deep Dive: Expected CTR, Ad Relevance & Landing Page',
      body: [
        'Quality Score is a 1-to-10 diagnostic rating shown at the keyword level. It breaks down into three equal-ish diagnostics: **Expected Click-Through Rate**, **Ad Relevance**, and **Landing Page Experience**.',
        'Each component is graded as **Below Average**, **Average**, or **Above Average** inside your Keyword Columns.',
      ],
      bullets: [
        'Low Expected CTR -> Add stronger numbers, urgency, and clear benefits in Headline 1–3.',
        'Low Ad Relevance -> Put the exact target keyword naturally inside Headlines and Display Path.',
        'Poor Landing Page -> Improve mobile speed (<2.5s), match page H1 to the ad promise, and stay transparent.',
      ],
      notes: 'Never guess why a keyword costs too much—enable the three Quality Score diagnostic columns ("Exp. CTR", "Ad Relevance", "Landing Page Exp.") so Google tells you the exact bottleneck.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Keywords',
        dialogTitle: 'Quality Score Diagnostic Inspector',
        outputBadge: 'Target Score: 8–10/10',
        adMetrics: [
          { label: 'Quality Score', value: '9 / 10', delta: '+42% CPC savings' },
          { label: 'Expected CTR', value: 'Above Avg', delta: '9.4% actual CTR' },
          { label: 'Ad Relevance', value: 'Above Avg', delta: 'Exact keyword match' },
          { label: 'Landing Page', value: 'Above Avg', delta: '1.4s LCP mobile' },
        ],
        caption: 'Figure 1.7: Three pillars of Quality Score inside the Keywords report.',
      },
    }),
    makeGadsSlide({
      code: '1.8',
      title: 'Choosing the Right Campaign Objective & Campaign Type',
      body: [
        'When creating a campaign, Google asks for a Goal (**Sales**, **Leads**, **Website Traffic**, **Brand Awareness**, or **Create a campaign without a goal guidance**).',
        'Choosing **Leads** or **Sales** restricts clutter and aligns bidding with recorded conversion actions—while choosing **Without a goal\'s guidance** reveals every campaign type cleanly.',
      ],
      bullets: [
        'Search Campaign: Text ads when customers actively Google your service.',
        'Video (YouTube) Campaign: Persuasive storytelling & direct response before/during YouTube videos.',
        'Performance Max: Automated multi-channel campaign once you already have 30+ conversions/month.',
      ],
      notes: 'New accounts with zero conversion history should start with **Search** (high intent) or focused **YouTube In-Stream**, rather than turning on Performance Max on Day 1 without conversion data.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'New Campaign',
        flowNodes: [
          { step: 'STAGE 1', title: 'Brand-New Account', detail: 'Launch High-Intent Search + Retargeting first to capture existing demand.' },
          { step: 'STAGE 2', title: 'Demand Creation', detail: 'Layer YouTube Video Ads to educate cold buyers and fill remarketing pools.' },
          { step: 'STAGE 3', title: 'Scale & PMax', detail: 'Once 30+ monthly conversions verify cleanly, expand with Performance Max.' },
        ],
        caption: 'Figure 1.8: Campaign rollout order by account maturity.',
      },
    }),
    makeGadsSlide({
      code: '1.9',
      title: 'Location Targeting Trap: Presence vs Presence or Interest',
      body: [
        'By default, Google hides a critical dropdown under Location Options set to **"Presence or interest: People in, regularly in, or who have shown interest in your targeted locations"**.',
        'If you run a dental clinic or local training center in Lagos, that default sends clicks from people overseas reading news about Lagos! Always switch local/regional campaigns to **"Presence: People in or regularly in your included locations"**.',
      ],
      bullets: [
        'Presence Only: Strict geographic fence for local services, clinics, and regional e-commerce.',
        'Radius Targeting: Drop a pin (e.g., 15 km around Victoria Island) for brick-and-mortar shops.',
        'Location Exclusions: Explicitly exclude states/countries where shipping or payments are unavailable.',
      ],
      notes: 'Checking "Presence vs Interest" on existing client audits is one of the fastest ways to save 15%–30% wasted spend in your first 10 minutes.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Locations',
        dialogTitle: 'Campaign Settings -> Location Options',
        outputBadge: 'Waste Saver Rule',
        gridHeaders: ['Setting Option', 'Who Sees Ad', 'Recommended For'],
        gridRows: [
          ['Presence ONLY (Strict)', 'Users physically inside target region', 'Local shops, Nigerian/City offers, Clinics'],
          ['Presence or Interest (Default)', 'Anyone worldwide searching about your city', 'Hotels, Tourism, Diaspora real estate only'],
          ['Location Exclusions', 'Blocks selected countries/regions strictly', 'Prevent outside delivery zone clicks'],
        ],
        caption: 'Figure 1.9: Selecting Presence Only prevents out-of-area ad budget leaks.',
      },
    }),
    makeGadsSlide({
      code: '1.10',
      title: 'Network Settings: Search Partners & Display Expansion Pitfalls',
      body: [
        'When building a Search Campaign, Google pre-checks two boxes under **Networks**: **Include Google Search Partners** and **Include Google Display Network**.',
        'Uncheck **Display Network** on every Search campaign! Search text ads resized onto Display banners convert poorly and burn budget on accidental taps. Keep Display in its own dedicated campaign if desired.',
      ],
      bullets: [
        'Display Expansion in Search: Almost always lowers ROAS and distorts Search metrics.',
        'Search Partners: Test carefully after launch—disable if CPA runs higher than Google Search.',
        'Keep Channels Pure: Separate Search intent from Display/Video prospecting budgets.',
      ],
      notes: 'Every single Search campaign checklist at top agencies starts with two clicks: untick Display Network and switch Location Options to Presence Only.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Networks',
        dialogTitle: 'Search Campaign Network Toggle Checklist',
        outputBadge: 'Keep Search Pure',
        adMetrics: [
          { label: 'Google Search', value: 'ON', delta: 'Core high-intent inventory' },
          { label: 'Search Partners', value: 'Test / Watch', delta: 'Segment after 14 days' },
          { label: 'Display Network', value: 'OFF', delta: 'Never mix inside Search' },
          { label: 'Device Bid View', value: 'All Devices', delta: 'Monitor mobile tap rate' },
        ],
        caption: 'Figure 1.10: Proper network isolation inside a Search campaign.',
      },
    }),
    makeGadsSlide({
      code: '1.11',
      title: 'Language Targeting, Ad Schedule (Dayparting) & Device Adjustments',
      body: [
        'Set **Language** to match the language your ads and landing page are written in (not just the user\'s native tongue, since many users globally browse phones in English).',
        'Use **Ad Schedules** to pause or lower bids during hours when your sales team or WhatsApp desk is asleep—especially if your funnel relies on live phone calls or quick chat replies.',
      ],
      bullets: [
        'Phone Call Campaigns: Only run ads during staffed office hours (e.g., Mon–Sat 8:00–18:00).',
        'Lead Forms & E-Commerce: Run 24/7 first, then analyze Hour-of-Day conversion reports.',
        'Device Breakdown: Mobile often drives higher volume while Desktop converts higher on B2B deals.',
      ],
      notes: 'If you send Google Ads traffic straight to WhatsApp or Call Extensions and nobody answers between midnight and 6 AM, those clicks are 100% wasted. Schedule ads cleanly around team response speed.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Ad Schedule',
        dialogTitle: 'Hour-of-Day & Device Segmentation',
        outputBadge: 'WhatsApp Desk Hours',
        gridHeaders: ['Window', 'Clicks', 'Conv. Rate', 'Action'],
        gridRows: [
          ['Mon–Fri 08:00–18:00', '1,140', '8.2%', '+15% Bid Boost'],
          ['Sat 09:00–16:00', '390', '6.9%', 'Standard Bid'],
          ['Daily 00:00–06:00', '210', '0.4%', 'PAUSED (Save $92/mo)'],
        ],
        caption: 'Figure 1.11: Dayparting eliminates low-converting overnight clicks.',
      },
    }),
    makeGadsSlide({
      code: '1.12',
      title: 'Funnel Economics: Calculating Break-Even CPA, LTV & Daily Budget',
      body: [
        'Advertising without unit economics is gambling. Before setting a daily budget, calculate your **Maximum Allowable CPA (Cost Per Acquisition)** using gross profit per sale and landing-page conversion rate.',
        'For example, if an online course sells for ₦60,000 ($40) with zero physical COGS and you want a 3× return (300% ROAS), your target CPA must stay around **₦20,000 ($13.30)** or lower.',
      ],
      bullets: [
        'Target Max CPC = Target CPA × Landing Page Conversion Rate (e.g., $13 × 10% = $1.30 Max CPC).',
        'Minimum Daily Budget Rule: Budget >= 10× Target CPC (ideally 2–3× Target CPA) for clean data.',
        'Customer Lifetime Value (LTV): Repeat buyers justify higher front-end CPA than one-time offers.',
      ],
      notes: 'If your niche CPC is $1.00 and your client tries to run on $2/day, Google gets only 2 clicks per day—meaning it takes 50 days just to observe 100 clicks! Recommend realistic test budgets upfront.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Unit Economics',
        dialogTitle: 'Campaign Budget & Break-Even Calculator',
        outputBadge: 'ROAS Target: 3.0x',
        adMetrics: [
          { label: 'Product Price', value: '$45.00', delta: 'Course tuition' },
          { label: 'Target CPA', value: '$15.00', delta: '33% ad cost ratio' },
          { label: 'Landing CVR', value: '10.0%', delta: '1 in 10 visitors buy' },
          { label: 'Max Healthy CPC', value: '$1.50', delta: 'Ceiling click price' },
        ],
        caption: 'Figure 1.12: Working backward from offer price and conversion rate to find safe CPC.',
      },
    }),
    makeGadsSlide({
      code: '1.13',
      title: 'Google Ads Policy Essentials: Editorial, Circumventing & Trademark Rules',
      body: [
        'Account suspensions destroy momentum faster than weak copy. Common policy mistakes include **ALL CAPS spam**, misleading countdown timers, unverified financial claims ("Guaranteed 10x income in 7 days"), and **Circumventing Systems**.',
        'Never open a second account to bypass an ad disapproval or suspension—Google links cards, domains, and browser signals and permanently flags both accounts.',
      ],
      bullets: [
        'Editorial Rules: Avoid excessive exclamation marks (`Free!!`), fake buttons inside images, or gimmick text.',
        'Destination Requirements: Site must load fast, use HTTPS (`https://`), and never lead to 404 or parked pages.',
        'Restricted Niches: Healthcare, crypto, financial advice, and gambling require explicit certification.',
      ],
      notes: 'If an ad is disapproved for "Unverified Business" or "Destination Not Working", read the exact Policy Manager tooltip, fix the page, and submit an appeal instead of deleting and re-uploading identical ads repeatedly.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Policy Safe',
        flowNodes: [
          { step: 'CHECK 1', title: 'HTTPS & Privacy Policy', detail: 'Include visible contact email, business name, and privacy/refund pages.' },
          { step: 'CHECK 2', title: 'Honest Ad Copy', detail: 'No ALL CAPS sentences, fake claims, or misleading buttons in graphics.' },
          { step: 'CHECK 3', title: 'Verification Ready', detail: 'Complete Advertiser Verification promptly with matching CAC/ID docs.' },
        ],
        caption: 'Figure 1.13: Three compliance checks preventing sudden account suspensions.',
      },
    }),
    makeGadsSlide({
      code: '1.14',
      title: 'Keyword Research Workflow: Buyer Intent Pyramid',
      body: [
        'Not all keywords deserve budget equally. Organize candidate keywords along the **Buyer Intent Pyramid**: **Transactional** ("buy / hire / price / training near me"), **Commercial Comparison** ("best X vs Y"), and **Informational** ("what is / how to free").',
        'On small and medium budgets, allocate **80% of Search spend** to Transactional + Bottom-of-Funnel keywords before bidding on broad educational questions.',
      ],
      bullets: [
        'Bottom of Funnel: "capcut editing course lagos", "hire google ads specialist".',
        'Mid Funnel: "best video editing classes online", "google ads agency pricing".',
        'Avoid Early Drain: Block "free download", "torrent", "salary", and "internships" unless hiring.',
      ],
      notes: 'Always put yourself inside the searcher\'s shoes: someone typing "what is Excel" wants a free Wikipedia paragraph; someone typing "excel data analytics certificate course" is holding their wallet ready to enroll.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Intent Map',
        dialogTitle: 'Search Keyword Intent Segmentation Matrix',
        outputBadge: 'Prioritize High Intent',
        gridHeaders: ['Tier', 'Sample Query', 'Buyer Intent', 'Budget Priority'],
        gridRows: [
          ['Transactional', 'enroll excel certification lagos', 'Ready to purchase now', 'Priority #1 (High Bid)'],
          ['Commercial', 'best capcut course for beginners', 'Comparing top options', 'Priority #2 (Medium)'],
          ['Informational', 'how to crop video free online', 'Wants free DIY guide', 'Use YouTube / Blog SEO'],
        ],
        caption: 'Figure 1.14: Mapping queries by purchase readiness.',
      },
    }),
    makeGadsSlide({
      code: '1.15',
      title: 'Using Google Keyword Planner for Volume, Forecasts & CPC Estimates',
      body: [
        'Inside **Tools -> Planning -> Keyword Planner**, use **Discover new keywords** (seed terms or competitor URL) to uncover real monthly search volume and Low/High Top-of-Page bid ranges in your exact target country.',
        'Switch to **Get search volume and forecasts** to paste finalized lists and preview estimated clicks and cost before spending a single dollar.',
      ],
      bullets: [
        'Always filter Location inside Keyword Planner to your real market (e.g., Nigeria, UK, US).',
        'Watch "Competition (Indexed)" and Top-of-Page Bid (Low vs High) for realistic budgeting.',
        'Group output directly into themed Ad Groups right from the planner table.',
      ],
      notes: 'Keyword Planner often shows wide volume ranges like "1K–10K" on brand-new accounts with $0 spend. Once your first campaign runs actively, precise numbers unlock automatically.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Keyword Planner',
        dialogTitle: 'Keyword Planner · Nigeria Search Volume & Bid Ranges',
        outputBadge: 'Target Region: NG',
        gridHeaders: ['Keyword Idea', 'Avg. Monthly', 'Competition', 'Top Page (Low–High)'],
        gridRows: [
          ['google ads course', '1,000 – 10K', 'Medium', '$0.24 – $0.88'],
          ['video editing training', '1,000 – 10K', 'Medium', '$0.19 – $0.75'],
          ['digital marketing certification', '10K – 100K', 'High', '$0.42 – $1.65'],
          ['capcut course online', '100 – 1K', 'Low', '$0.12 – $0.45'],
        ],
        caption: 'Figure 1.15: Inspecting search volume and Top-of-Page bid ceilings.',
      },
    }),
    makeGadsSlide({
      code: '1.16',
      title: 'Keyword Match Types Mastered: [Exact], "Phrase" & Broad',
      body: [
        'Match types tell Google how tightly a user\'s search query must align with your chosen keyword before your ad enters the auction.',
        '**Exact Match (`[keyword]`)** offers the tightest control, **Phrase Match (`"keyword"`)** matches queries preserving core meaning, and **Broad Match (`keyword`)** relies heavily on Smart Bidding + user signals to cast a very wide net.',
      ],
      bullets: [
        '`[excel training lagos]` -> Matches same-intent queries like "excel course in lagos".',
        '`"video editing course"` -> Matches "best video editing course for creators".',
        '`video editing` (Broad) -> Can match "free premiere pro crack" or "video editor jobs" unless controlled!',
      ],
      notes: 'Google officially retired Broad Match Modifier (`+word`) in 2021. Today, beginners launching Manual CPC or Maximize Clicks should stick to **`[Exact]`** and **`"Phrase"`** match, reserving Broad Match strictly for campaigns using proven Target CPA / Target ROAS conversion data.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Match Types',
        dialogTitle: 'Google Ads Keyword Match Types Comparison',
        outputBadge: 'Precision vs Reach',
        gridHeaders: ['Syntax', 'Match Type', 'Example Query Matched', 'Best Use Case'],
        gridRows: [
          ['[capcut training]', 'Exact Match', 'capcut training / capcut course', 'Tight budget & core winners'],
          ['"capcut training"', 'Phrase Match', 'best capcut training in lagos', 'Balanced discovery & control'],
          ['capcut training', 'Broad Match', 'tiktok editing app jobs free', 'Only with Target CPA/ROAS + negatives'],
        ],
        caption: 'Figure 1.16: Syntax and behavior of Exact, Phrase, and Broad Match.',
      },
    }),
    makeGadsSlide({
      code: '1.17',
      title: 'Negative Keywords & Shared Exclusion Lists (Stop Budget Bleeding)',
      body: [
        'What you **exclude** often determines profitability faster than what you bid on. **Negative Keywords** block your ads from appearing whenever a search includes irrelevant qualifiers.',
        'Build a **Shared Negative Keyword List** (`Tools -> Shared Library -> Exclusion Lists`) containing universal junk terms like `free`, `torrent`, `crack`, `salary`, `vacancy`, `login`, `pdf`, and `wikipedia` and apply it across campaigns.',
      ],
      bullets: [
        'Negative Match Warning: Negative Exact `[free course]` only blocks that exact phrase—use Negative Broad `free` to block ANY query containing "free"!',
        'Review the **Search Terms Report** weekly (not just Keywords) to harvest fresh negatives.',
        'Competitor Defense: Decide intentionally whether to keep or exclude rival brand names.',
      ],
      notes: 'This catches 90% of beginners off guard: Negative Keywords do NOT include close variants! If you negatively exclude `job` in exact/phrase, plural `jobs` can still trigger your ad—always add both singular and plural variants.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Negatives',
        dialogTitle: 'Search Terms Audit -> Blocked Waste Queries',
        outputBadge: 'Saved $184/mo',
        gridHeaders: ['Actual User Search Term', 'Matched Keyword', 'Decision', 'Negative Added'],
        gridRows: [
          ['capcut pro free apk crack', '"capcut course"', 'BLOCKED', 'free, apk, crack'],
          ['video editor salary abuja', '"video editing training"', 'BLOCKED', 'salary, jobs'],
          ['intech capcut course price', '"capcut course"', 'KEEP & BID UP', 'Converted (+1 Sale)'],
        ],
        caption: 'Figure 1.17: Harvesting high-waste Search Terms into Shared Negative Lists.',
      },
    }),
    makeGadsSlide({
      code: '1.18',
      title: 'Single-Theme Ad Groups (STAGs) vs Legacy SKAGs',
      body: [
        'Years ago advertisers built SKAGs (Single Keyword Ad Groups). Since Google expanded close variants on Exact and Phrase match, creating 200 tiny single-keyword groups spreads data too thin for modern Responsive Search Ads.',
        'Today\'s gold standard is **STAGs (Single-Theme Ad Groups)**: cluster 5 to 15 tightly related keywords sharing the exact same user intent so one laser-focused ad + landing page fits all of them.',
      ],
      bullets: [
        'Ad Group A (`[Theme: Excel Course]`): excel classes, learn microsoft excel, excel certification.',
        'Ad Group B (`[Theme: Power BI]`): power bi training, learn power bi analytics.',
        'Keep every keyword inside an Ad Group relevant to all 15 headlines in its RSA.',
      ],
      notes: 'If you cannot write 3 specific headlines that fit every keyword inside an Ad Group, that Ad Group is too messy—split it into two clean themed Ad Groups.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'STAG Design',
        flowNodes: [
          { step: 'AD GROUP 1', title: 'Theme: Google Ads Course', detail: 'Keywords: google ads training, learn ppc, youtube ads class -> Leads to /google-ads' },
          { step: 'AD GROUP 2', title: 'Theme: CapCut Video Edit', detail: 'Keywords: capcut course, video editing class -> Leads to /video-editing' },
          { step: 'AD GROUP 3', title: 'Theme: Brand Protection', detail: 'Keywords: [intech digital academy] -> Protects brand SERP top slot' },
        ],
        caption: 'Figure 1.18: Clean Single-Theme Ad Groups aligning query, copy, and landing URL.',
      },
    }),
    makeGadsSlide({
      code: '1.19',
      title: 'Search Terms Report Auditing & Mining Winning Exact Keywords',
      body: [
        'Your **Keywords tab** only shows what you asked Google to bid on. Your **Search Terms tab** shows the **real typed words** people entered before clicking your ad.',
        'Every week, sort Search Terms by Cost (high-to-low) to block irrelevant queries, AND sort by Conversions to promote high-performing discoveries straight into `[Exact Match]` keywords.',
      ],
      bullets: [
        'Rule of Thumb: Audit Search Terms every 48–72 hours on new launches, then weekly.',
        'Look for low CTR (<2%) high-spend queries signaling mismatched intent.',
        'Promote converting long-tail queries into dedicated Exact Match keywords with tailored ad copy.',
      ],
      notes: 'The Search Terms Report is your weekly profit lever. Agencies win accounts simply by reviewing Search Terms consistently while competitors set-and-forget.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Search Terms',
        dialogTitle: 'Weekly Search Terms Optimization Loop',
        outputBadge: '+28% ROAS Lift',
        ribbonButtons: ['Sort by Cost', 'Add as Negative', 'Add as Exact Keyword', 'Export Report'],
        adMetrics: [
          { label: 'Queries Audited', value: '412', delta: '7-day window' },
          { label: 'Junk Blocked', value: '29', delta: '-$64 wasted spend' },
          { label: 'Exact Winners Added', value: '8', delta: '+14 new conv.' },
          { label: 'Account Avg CTR', value: '8.9%', delta: 'Up from 5.6%' },
        ],
        caption: 'Figure 1.19: Weekly search-term triage loop improving ROAS over time.',
      },
    }),
    makeGadsSlide({
      code: '1.20',
      title: 'Competitor Bidding & Brand Defense Campaigns',
      body: [
        'Even if you rank #1 organically on Google for your own company name, rivals can buy ads right above your organic listing—stealing ready buyers.',
        'Running a low-cost **Brand Search Campaign** costs pennies per click (typically 20%–35% CTR and Quality Score 10/10) while letting you control promo sitelinks and headlines.',
      ],
      bullets: [
        'Brand Defense: Keeps competitors off your homepage traffic for minimal daily spend.',
        'Competitor Conquesting: Bid cautiously on rival names—NEVER use trademarked brand names inside your ad text!',
        'Exclude Brand from Non-Brand campaigns so non-brand ROAS metrics never look artificially inflated.',
      ],
      notes: 'Always add your own Brand Name as a Negative Keyword inside your PMax or Generic Search campaigns when measuring true cold customer acquisition cost.',
      visual: {
        kind: 'gads-serp',
        ribbonTab: 'Brand SERP',
        formulaBar: 'intech digital academy lagos',
        outputBadge: 'QS: 10/10 · $0.08 CPC',
        serpDisplayUrl: 'https://intech.org.ng/courses',
        serpHeadline: 'Intech Digital Academy | Official Portal | Start Learning Today',
        serpDescriptions: [
          'Practical hands-on training in Excel, Cybersecurity, Web Design, Google Ads & Video Editing. Verified certificates included.',
        ],
        serpExtensions: ['Browse Courses', 'Excel Mastery', 'Google & YouTube Ads', 'Student Portal'],
        caption: 'Figure 1.20: Brand Defense SERP capturing top visual real estate with sitelinks.',
      },
    }),
    makeGadsSlide({
      code: '1.21',
      title: 'Building a Clean Pre-Launch Keyword & Account Sheet',
      body: [
        'Professional media buyers plan campaigns in a structured spreadsheet or template **before** opening the Google Ads builder—mapping Campaign -> Ad Group -> Keywords -> Match Type -> Landing URL -> Final Headlines.',
        'Planning offline avoids duplicate keywords competing against each other across Ad Groups ("keyword cannibalization").',
      ],
      bullets: [
        'One Unique URL Intent per Ad Group.',
        'Limit initial Ad Groups to 3–5 winners rather than diluting $15/day across 25 tiny groups.',
        'Verify UTM parameters (`?utm_source=google&utm_medium=cpc&utm_campaign=...`) or Auto-Tagging (`GCLID`).',
      ],
      notes: 'Always keep **Auto-Tagging (`GCLID`)** switched ON inside Account Settings so Google Ads shares click-level conversion intelligence seamlessly with Google Analytics 4.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Campaign Plan',
        dialogTitle: 'Pre-Launch Campaign Blueprint Sheet',
        outputBadge: 'Zero Cannibalization',
        gridHeaders: ['Campaign', 'Ad Group', 'Match Keywords', 'Final URL'],
        gridRows: [
          ['Search_Academy_NG', 'AG1_GoogleAds', '[google ads course], "youtube ads training"', '/courses/ads'],
          ['Search_Academy_NG', 'AG2_CapCut', '[capcut course], "video editing training"', '/courses/video'],
          ['Search_Academy_NG', 'AG3_Brand', '[intech academy]', '/courses'],
        ],
        caption: 'Figure 1.21: Clean blueprint preventing overlapping Ad Groups.',
      },
    }),
    makeGadsSlide({
      code: '1.22',
      title: 'Module I Review & Pre-Lab Practice Checklist',
      body: [
        'You now understand how the Google Ads auction rewards Quality Score, why Expert Mode and Presence-Only location targeting protect budgets, and how Match Types + Negatives sculpt traffic intent.',
        'Next, Module II walks into high-converting Responsive Search Ad copywriting, Ad Assets, and Landing Page Conversion Architecture.',
      ],
      bullets: [
        'Expert Mode Active + Auto-Tagging (GCLID) Enabled.',
        'Display Network unchecked on all Search campaigns; Location = Presence Only.',
        'STAG Ad Groups paired with Exact/Phrase match + Shared Negative Keyword list.',
      ],
      notes: 'Before moving to Module II, inspect the Google & YouTube Ads Lab tab right inside this course workspace to practice configuring your first Search Campaign blueprint!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Checklist',
        dialogTitle: 'Module I Launch Readiness Scorecard',
        outputBadge: 'Ready for Module II',
        adMetrics: [
          { label: 'Expert Mode', value: 'Verified', delta: 'Full controls unlocked' },
          { label: 'Presence Only', value: 'Enabled', delta: 'Zero out-of-geo waste' },
          { label: 'Display in Search', value: 'Disabled', delta: 'High-intent pure clicks' },
          { label: 'Match Strategy', value: 'Exact+Phrase', delta: '+ Shared Negatives' },
        ],
        caption: 'Figure 1.22: Module I pre-flight quality checklist.',
      },
    }),
  ],

  'course08-mod-2': [
    makeGadsSlide({
      code: '2.1',
      title: 'Responsive Search Ads (RSA) Anatomy & Limits',
      body: [
        'Expanded Text Ads were retired; today\'s standard Search format is the **Responsive Search Ad (RSA)**. You provide up to **15 Headlines** (30 characters each) and up to **4 Descriptions** (90 characters each).',
        'Google\'s machine learning automatically tests combinations—showing up to 3 Headlines and 2 Descriptions at a time depending on the searcher\'s query and device width.',
      ],
      bullets: [
        'Minimum Requirement: At least 3 Headlines & 2 Descriptions; Best Practice: supply 10–15 varied Headlines.',
        'Character Caps: Headlines <= 30 chars | Descriptions <= 90 chars | URL Paths <= 15 chars each.',
        'Every headline must make standalone grammatical sense alongside any other headline!',
      ],
      notes: 'Avoid repeating the same phrase across 6 headlines ("Learn Google Ads Now", "Start Google Ads Today", "Google Ads Class Now"). Give Google distinct angles: keyword match, concrete outcome, social proof, price/guarantee, and clear CTA.',
      visual: {
        kind: 'gads-serp',
        ribbonTab: 'RSA Builder',
        formulaBar: 'learn google ads certification',
        outputBadge: 'Ad Strength: Excellent (15/15)',
        serpDisplayUrl: 'https://intech.org.ng/Google-Ads/Course',
        serpHeadline: 'Google & YouTube Ads Mastery | 110+ Illustrated Slides | Enroll & Start Today',
        serpDescriptions: [
          'Master campaign structure, conversion tracking, YouTube hooks & profitable bidding with live labs.',
          'Practice real campaign projects, earn your verified certificate & launch confident client ads.',
        ],
        serpExtensions: ['Interactive Ads Lab', 'Full Syllabus PDF', 'Certificate Track'],
        caption: 'Figure 2.1: Responsive Search Ad rendering headlines, paths, descriptions, and sitelinks.',
      },
    }),
    makeGadsSlide({
      code: '2.2',
      title: 'Writing High-CTR Headlines Across 4 Distinct Copy Buckets',
      body: [
        'To maximize CTR without relying on awkward Pinning, organize your 12–15 RSA headlines into **4 strategic buckets** so every Google combination builds a complete pitch.',
        'Include Keyword Mirroring, Measurable Outcomes, Proof/Risk Reversal, and Action CTAs.',
      ],
      bullets: [
        'Bucket 1 (Query Mirror, 3–4 headlines): "Google & YouTube Ads Course", "Master PPC Campaign Strategy".',
        'Bucket 2 (Value & Benefit, 3–4 headlines): "Stop Wasting Ad Budget", "110+ Visual Walkthroughs".',
        'Bucket 3 (Proof & Trust, 3 headlines): "Rated 4.9★ by Students", "Verified Intech Certificate".',
        'Bucket 4 (CTA & Offer, 3 headlines): "Start Interactive Lab Today", "Beginner to Agency Ready".',
      ],
      notes: 'Headline Diversity boosts "Ad Strength" naturally AND improves real CTR because buyers scanning mobile SERPs instantly see what the product is, why it is credible, and what to do next.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Copy Matrix',
        dialogTitle: '4-Bucket RSA Headline Planning Grid (Max 30 Chars)',
        outputBadge: '12–15 Unique Angles',
        gridHeaders: ['Bucket', 'Headline Example', 'Chars', 'Role in SERP'],
        gridRows: [
          ['Query Mirror', 'Google & YouTube Ads Mastery', '28 / 30', 'Lifts Ad Relevance'],
          ['Core Outcome', 'Cut Wasted Spend & Boost ROAS', '29 / 30', 'Hooks buyer pain'],
          ['Social Proof', 'Hands-On Labs + Certificate', '29 / 30', 'Builds instant trust'],
          ['Action CTA', 'Enroll & Practice Live Now', '26 / 30', 'Drives high CTR'],
        ],
        caption: 'Figure 2.2: Structuring 30-character headlines across four psychological triggers.',
      },
    }),
    makeGadsSlide({
      code: '2.3',
      title: 'When to Pin Headlines vs Let Google Rotate Combinations',
      body: [
        'Google\'s RSA Pin icon lets you lock a headline to Position 1, 2, or 3—for instance forcing your exact brand or compliance disclaimer to show in Position 1 always.',
        'However, heavy over-pinning shrinks combinations Google can test, lowering Ad Strength and sometimes raising CPC. Pin ONLY when legally required or for controlled headline split testing.',
      ],
      bullets: [
        'Unpinned Flexibility: Best for 85% of accounts to discover surprising high-CTR pairs.',
        'Multi-Pin Trick: Pin 2–3 strong Keyword Mirror headlines together into Position 1 so relevance stays 100% while allowing A/B rotation.',
        'Never pin just 1 headline to Pos 1, 1 to Pos 2, and 1 to Pos 3—that defeats RSA optimization.',
      ],
      notes: 'If you must control Position 1 for tight Search intent, pin 3 keyword variations to Position 1 rather than 1 rigid line. That keeps relevance sharp while feeding Google testing room.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Pin Strategy',
        dialogTitle: 'RSA Pinning Impact Comparison',
        outputBadge: 'Balanced Pinning',
        gridHeaders: ['Pin Setup', 'Ad Strength', 'CTR Pattern', 'When to Use'],
        gridRows: [
          ['0 Pins (Full RSA)', 'Excellent', '+12–18% discovery', 'Broad/Phrase themed Ad Groups'],
          ['3 Variants Pinned Pos 1', 'Good', 'Consistent intent', 'Strict brand / service match'],
          ['Rigid 1-1-1 Pin', 'Poor', 'Higher CPC risk', 'Legal disclaimers only'],
        ],
        caption: 'Figure 2.3: Trade-offs between unpinned rotation and strict pinning.',
      },
    }),
    makeGadsSlide({
      code: '2.4',
      title: 'Dynamic Keyword Insertion (DKI) & Countdown Customizers',
      body: [
        'Typing `{KeyWord:Default Text}` inside a Headline dynamically inserts the user\'s matched keyword into your ad copy in bold-ready relevance—falling back gracefully to your default text if the keyword exceeds 30 chars.',
        'Similarly, `{COUNTDOWN(2027-05-30 23:59:00)}` shows live urgency like *"Cohort closes in 2 days"* automatically without manual edits.',
      ],
      bullets: [
        'Capitalization Rule: `{KeyWord:...}` = Title Case (`Excel Training`); `{KEYWORD:...}` = ALL CAPS (avoid!).',
        'Default Safety: Keep fallback text crisp so long queries never render awkwardly.',
        'Never use DKI inside Ad Groups targeting competitor trademarks—you could dynamically print rival names illegally!',
      ],
      notes: 'Double-check every keyword inside an Ad Group before turning on DKI: if your Ad Group contains misspelled queries or weird phrases, DKI will print them straight into your ad headline!',
      visual: {
        kind: 'gads-serp',
        ribbonTab: 'Customizers',
        formulaBar: 'microsoft excel training',
        outputBadge: 'Dynamic Text Active',
        serpDisplayUrl: 'https://intech.org.ng/Excel-Mastery',
        serpHeadline: 'Learn Microsoft Excel Training | Cohort Closes in 3 Days',
        serpDescriptions: [
          'Using {KeyWord:Data Skills} dynamically mirrors the exact query while countdown timers boost urgency authentically.',
        ],
        caption: 'Figure 2.4: Dynamic Keyword Insertion + live countdown customizer in action.',
      },
    }),
    makeGadsSlide({
      code: '2.5',
      title: 'Display URL Paths & High-Trust Descriptions (90 Chars)',
      body: [
        'The two **Display Path** fields (`Path 1` / `Path 2`) do not need to match real URL slugs on your server—they exist purely to reassure users that clicking your ad takes them straight to their answer.',
        'Use the **90-character Descriptions** to finish the thought your headline started: spell out deliverables, guarantees, turnaround times, and specific next steps.',
      ],
      bullets: [
        'Example Path: `intech.org.ng/Google-Ads/YouTube-Lab` (instant topic clarity!).',
        'Include Proof: "400+ Exam Questions", "60-Minute Delivery", or "Zero Hidden Fees".',
        'End Descriptions with Clear Micro-CTAs: "Download free syllabus or start now."',
      ],
      notes: 'Adding clean, keyword-matched Display Paths takes 5 seconds and visually elevates your ad credibility on crowded mobile search pages.',
      visual: {
        kind: 'gads-serp',
        ribbonTab: 'URL Paths',
        formulaBar: 'youtube ads training online',
        outputBadge: 'Clean Path Alignment',
        serpDisplayUrl: 'https://intech.org.ng/YouTube-Ads/Mastery',
        serpHeadline: 'YouTube & Google Ads Course | Build Real Campaigns Step-by-Step',
        serpDescriptions: [
          '110+ illustrated walkthroughs, interactive campaign projects & verified Intech certificate.',
          'Start today from any phone or laptop. Beginner-friendly to agency-grade optimization.',
        ],
        caption: 'Figure 2.5: Clean Display Paths confirming exact page relevance before click.',
      },
    }),
    makeGadsSlide({
      code: '2.6',
      title: 'Sitelink Assets: Expanding Real Estate & Sub-Navigation',
      body: [
        '**Ad Assets** (formerly Extensions) attach extra clickable rows below your Search ad for free—increasing click-through rate by **15%–30%** and pushing competitors further down mobile screens.',
        '**Sitelinks** must point to distinct URLs or anchors and include two short 35-char description lines so Google can show full rich sitelink cards when you rank #1.',
      ],
      bullets: [
        'Minimum 4 Sitelinks at Campaign/Account level (add 6–8 for rotation).',
        'Great Sitelinks: "View Full Syllabus", "Interactive Practice Lab", "Student Testimonials", "Pricing & Cohorts".',
        'Never point two different Sitelinks to the exact same URL.',
      ],
      notes: 'Check mobile vs desktop Sitelink engagement: often buyers click your "Pricing" or "Curriculum" sitelink directly instead of the main headline, lifting conversion rate.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Assets -> Sitelinks',
        dialogTitle: 'Active Sitelink Assets & Description Lines',
        outputBadge: '+22% Avg CTR Lift',
        gridHeaders: ['Sitelink Text (25ch)', 'Description Line 1', 'Target Section'],
        gridRows: [
          ['Full 5-Module Syllabus', 'Download printable curriculum PDF', '#syllabus'],
          ['Interactive Ads Lab', 'Practice campaign checks & ROAS', '#ads-lab'],
          ['Verified Certificate', 'Earn shareable PDF credential', '#certificate'],
          ['Student Reviews', 'Read real graduate stories', '#testimonials'],
        ],
        caption: 'Figure 2.6: Four high-utility Sitelinks dominating above-the-fold SERP space.',
      },
    }),
    makeGadsSlide({
      code: '2.7',
      title: 'Callouts, Structured Snippets, Call, Lead Form & Image Assets',
      body: [
        'Beyond Sitelinks, layer non-clickable and direct-action assets to turn a 3-line ad into a miniature billboard: **Callouts** (short trust bullets), **Structured Snippets** (catalog lists like `Courses: Excel, Ads, CapCut`), **Call Assets**, and **Image Assets**.',
        'Image Assets require 1:1 square (`1200×1200`) and 1.91:1 landscape (`1200×628`) crisp photos with **zero text overlays**.',
      ],
      bullets: [
        'Callouts (<=25 chars): "Self-Paced 24/7", "Hands-On Projects", "Verified Certificate", "Beginner Friendly".',
        'Call Assets: Lets mobile searchers tap to call your sales line directly from Google Search.',
        'Lead Form Assets: Captures Name/Phone/Email inside Search/YouTube without waiting for page load.',
      ],
      notes: 'Remember: Google rejects Image Assets containing text, logos, or promotional stickers ("50% OFF"). Use clean photography or sharp device/workspace scenes without embedded words.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'All Assets',
        dialogTitle: 'Complete Ad Asset Stack Audit',
        outputBadge: 'Ad Rank Boosted',
        adMetrics: [
          { label: 'Sitelinks', value: '6 Active', delta: 'Extra deep links' },
          { label: 'Callouts', value: '6 Active', delta: 'Trust punchlines' },
          { label: 'Structured Snippets', value: '2 Headers', delta: 'Topic catalog' },
          { label: 'Image Assets', value: '4 Clean', delta: '1:1 + 1.91:1 ratios' },
        ],
        caption: 'Figure 2.7: Multi-asset layering increases total screen dominance.',
      },
    }),
    makeGadsSlide({
      code: '2.8',
      title: 'Automated Account Assets Trap (Audit Dynamic Sitelinks & Callouts)',
      body: [
        'Inside **Assets -> More -> Account-level automated assets**, Google enables automatic sitelinks, dynamic images, and dynamic callouts pulled automatically from your website.',
        'Often Google scrapes awkward footer text like *"Privacy Policy"* or *"Copyright 2024"*! Once you upload strong manual assets, consider disabling weak automated asset types.',
      ],
      bullets: [
        'Manual Assets ALWAYS outperform generic scraped automated snippets.',
        'Inspect Automated Asset Performance report monthly for off-brand copy.',
        'Keep Seller Ratings ON if you have 100+ verified Google Customer Reviews.',
      ],
      notes: 'Open `Assets -> Associations -> More -> Account-level automated assets` on any audit to ensure Google isn\'t attaching outdated webpage captions to your clean ads.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Asset Hygiene',
        flowNodes: [
          { step: 'AUDIT', title: 'Check Automated Assets', detail: 'Spot weak dynamic sitelinks scraped from footer links.' },
          { step: 'BUILD', title: 'Upload Manual Assets', detail: 'Add 4+ Sitelinks, 4+ Callouts, Snippets, and clean Image Assets.' },
          { step: 'VERIFY', title: 'Review Asset CTR', detail: 'Pause low-performing asset variants every 30 days.' },
        ],
        caption: 'Figure 2.8: Replacing scraped dynamic assets with deliberate manual copy.',
      },
    }),
    makeGadsSlide({
      code: '2.9',
      title: 'Message Match & Conversion-Focused Landing Page Architecture',
      body: [
        'A click is only half the cost—your **Landing Page** determines whether $1 becomes $0 or $5. The #1 conversion killer is **Message Mismatch**: promising *"CapCut Editing Course"* in the ad, then dropping users onto a cluttered generic homepage.',
        'Every ad group should land on a matching section where the **Above-the-Fold Hero Headline**, **Subheadline**, **Proof**, and **Primary CTA** echo the exact ad promise.',
      ],
      bullets: [
        '5-Second Clarity Rule: Visitor immediately knows What it is, Who it helps, and How to start.',
        'Single Clear Primary CTA: Enroll / Book Consultation / Chat WhatsApp — avoid 12 competing popups.',
        'Mobile-First Speed: Target Largest Contentful Paint (LCP) under 2.5 seconds on 3G/4G.',
      ],
      notes: 'Before blaming Google Ads for "bad traffic", test your own checkout or form on a real smartphone over mobile data. Slow pages and broken buttons quietly waste 50% of paid clicks.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Message Match',
        flowNodes: [
          { step: 'SEARCH QUERY', title: '"excel mastery certificate"', detail: 'Buyer seeks structured Excel certification.' },
          { step: 'SEARCH AD', title: 'Excel Mastery | 64 Slides + Lab', detail: 'Ad promises hands-on Excel formulas + certificate.' },
          { step: 'LANDING PAGE', title: 'Exact Above-the-Fold Match', detail: 'Shows Excel syllabus, Formula Lab preview, reviews & 1-click Enroll CTA.' },
        ],
        caption: 'Figure 2.9: End-to-end message match from query -> ad -> landing hero.',
      },
    }),
    makeGadsSlide({
      code: '2.10',
      title: 'Landing Page Speed, Mobile UX, Trust Signals & Friction Removal',
      body: [
        'In mobile-heavy markets, over **75% of Search and YouTube clicks** happen on smartphones. Heavy uncompressed hero PNGs or aggressive full-screen chat widgets ruin Landing Page Experience scores.',
        'Compress images into `.webp`, keep lead forms to 3 essential fields (Name, Email, Phone/WhatsApp), and place real student testimonials near the CTA.',
      ],
      bullets: [
        'Compress images < 150 KB and minimize heavy third-party tracking scripts.',
        'Add tangible Trust Anchors: verified student count, transparent pricing, refund/support policy.',
        'Make Tap Targets >= 44px high with legible 16px body fonts on mobile.',
      ],
      notes: 'Every extra unnecessary form field ("Company Address", "Fax Number", "Birthdate") cuts conversion rate by 8%–15%. Ask only what your sales team actually needs to follow up.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'LP Speed',
        dialogTitle: 'Landing Page Conversion Health Audit',
        outputBadge: 'CVR: 11.4% (Target > 5%)',
        adMetrics: [
          { label: 'Mobile LCP', value: '1.6s', delta: 'Fast 4G load' },
          { label: 'Form Fields', value: '3 Fields', delta: 'Low friction' },
          { label: 'Trust Anchors', value: 'Reviews+SSL', delta: 'High credibility' },
          { label: 'CTA Visibility', value: 'Above Fold', delta: 'Zero scroll needed' },
        ],
        caption: 'Figure 2.10: Core technical and UX metrics driving above-average landing conversion.',
      },
    }),
    makeGadsSlide({
      code: '2.11',
      title: 'Ad Asset Details Report & A/B Copy Testing Discipline',
      body: [
        'Inside any Responsive Search Ad, click **"View asset details"** to see Google\'s **Performance Rating** (`Best`, `Good`, `Low`, or `Learning`) alongside impression share per headline.',
        'Never delete an entire winning campaign just to test copy. Keep your control RSA running and launch **1 challenger RSA** inside the same Ad Group changing one major angle (e.g., Price-led vs Outcome-led).',
      ],
      bullets: [
        'Wait for at least 1,000 impressions or 100 clicks before declaring an A/B winner.',
        'Replace ONLY "Low"-rated RSA headlines—leave "Best" and "Good" lines untouched.',
        'Track Ad Variations (`Experiments -> Ad Variations`) across hundreds of ads at once.',
      ],
      notes: 'Set Ad Rotation to **"Optimize: Prefer best performing ads"** once you have multiple RSAs, or **"Do not optimize"** briefly only during strict manual split tests.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Asset Details',
        dialogTitle: 'RSA Asset Performance Ratings -> Iterate Low Lines',
        outputBadge: 'Statistical Rigor',
        gridHeaders: ['Asset Text', 'Type', 'Impressions', 'Rating', 'Action'],
        gridRows: [
          ['110+ Illustrated Slides', 'Headline', '8,420', 'Best', 'Keep & replicate'],
          ['Build Real Campaigns Live', 'Headline', '6,190', 'Good', 'Keep'],
          ['Trusted Digital Institute', 'Headline', '4,100', 'Low', 'Replace w/ ROI benefit'],
        ],
        caption: 'Figure 2.11: Pruning Low-rated RSA lines cleanly.',
      },
    }),
    makeGadsSlide({
      code: '2.12',
      title: 'Ad Customizers & Location Insertion for Multi-City Campaigns',
      body: [
        'Serving 12 cities cleanly without duplicating 12 campaigns? **Location Insertion** (`{LOCATION(City):Nigeria}`) automatically swaps the searcher\'s city directly inside your Headline!',
        'Someone searching in Abuja sees *"Excel Training in Abuja"*, while someone in Port Harcourt sees *"Excel Training in Port Harcourt"* from one clean Ad Group.',
      ],
      bullets: [
        'Syntax: `{LOCATION(City):Default}` or `{LOCATION(State):Default}`.',
        'Verify your Landing Page acknowledges nationwide/online or multi-city coverage so message match stays honest.',
        'Watch 30-char ceiling: long city names fall back automatically to your Default word.',
      ],
      notes: 'Location Insertion paired with clear fallback text (e.g., `Online`) keeps copy hyper-personal without creating nightmare account bloat.',
      visual: {
        kind: 'gads-serp',
        ribbonTab: 'Geo Insertion',
        formulaBar: 'video editing course',
        outputBadge: 'City: Abuja Inserted',
        serpDisplayUrl: 'https://intech.org.ng/CapCut-Training',
        serpHeadline: 'CapCut Video Editing Course in Abuja | Practice Projects Included',
        serpDescriptions: [
          'Using {LOCATION(City):Nigeria} lifts local click relevance while keeping all keyword data unified in one Ad Group.',
        ],
        caption: 'Figure 2.12: Geo-personalized headline via Location Insertion.',
      },
    }),
    makeGadsSlide({
      code: '2.13',
      title: 'Bidding Foundations: Manual CPC vs Enhanced CPC vs Smart Bidding',
      body: [
        'Google Ads bidding falls into two eras: **Manual/Click Bidding** (`Manual CPC`, `Maximize Clicks`) and **AI Smart Bidding** (`Maximize Conversions`, `Target CPA`, `Maximize Conversion Value`, `Target ROAS`).',
        'Think of Smart Bidding like an experienced pilot: it adjusts bids dynamically on every auction using device, time, browser, and user intent—**but only flies safely when your conversion tracking is accurate!**',
      ],
      bullets: [
        'Manual CPC / Max Clicks (with Max CPC Bid Cap!): Great for Day 1 initial data gathering.',
        'Maximize Conversions: Best once conversion tracking fires cleanly on real leads/sales.',
        'Target CPA / Target ROAS: Precision scaling once you record 30+ verified conversions per month.',
      ],
      notes: 'Critical rule for `Maximize Clicks`: ALWAYS click **"Set a maximum cost per click bid limit"**! Left uncapped, Google can pay $8 for a single click that was only worth $0.80.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Bidding Ladder',
        flowNodes: [
          { step: 'PHASE 1 (0–15 Conv)', title: 'Max Clicks (With CPC Cap)', detail: 'Gather clean Search Terms & CTR data while blocking runaway CPC.' },
          { step: 'PHASE 2 (15–30 Conv)', title: 'Maximize Conversions', detail: 'Shift AI optimization toward actual purchases/leads once pixels fire cleanly.' },
          { step: 'PHASE 3 (30+ Conv)', title: 'Target CPA / Target ROAS', detail: 'Enforce strict profitability guardrails while scaling budget upward.' },
        ],
        caption: 'Figure 2.13: Proven 3-stage bidding progression for new and scaling campaigns.',
      },
    }),
    makeGadsSlide({
      code: '2.14',
      title: 'Setting Up Maximize Clicks Safely Without Overpaying',
      body: [
        'On brand-new accounts with zero historical conversions, launching immediately on strict Target CPA often starves delivery because Google has no idea who buys yet.',
        'Starting on **Maximize Clicks** with a sensible **Max CPC Bid Limit** (informed by Keyword Planner\'s Low-to-Mid Top of Page bid) guarantees steady clicks while you audit Search Terms.',
      ],
      bullets: [
        'Set Max CPC Limit based on unit economics (e.g., Target CPA × Est. CVR).',
        'Monitor Search Impression Share Lost Due to Rank vs Budget.',
        'Switch to Maximize Conversions once 15–20 real conversions confirm tracking works.',
      ],
      notes: 'Never obsess over getting Position #1 on every click if Position #2 or #3 costs 40% less and hits a better CPA.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Bid Strategy',
        dialogTitle: 'Maximize Clicks Settings · Bid Ceiling Guardrail',
        outputBadge: 'Cap: $1.20 Max CPC',
        adMetrics: [
          { label: 'Strategy', value: 'Max Clicks', delta: 'Launch Phase 1' },
          { label: 'Max CPC Limit', value: '$1.20', delta: 'Prevents $6 spikes' },
          { label: 'Actual Avg CPC', value: '$0.68', delta: 'Below ceiling' },
          { label: 'Clicks / Day', value: '35–42', delta: 'Steady test volume' },
        ],
        caption: 'Figure 2.14: Capping Max CPC protects launch budgets during initial data collection.',
      },
    }),
    makeGadsSlide({
      code: '2.15',
      title: 'Smart Bidding Mechanics: Maximize Conversions & Target CPA',
      body: [
        'Once conversion tracking verifies real signups or purchases, **Maximize Conversions** seeks the highest possible number of conversions within your daily budget.',
        'Adding an optional **Target CPA** tells Google: *"Only bid aggressively when an auction is likely to produce conversions at or below $15 each."*',
      ],
      bullets: [
        'Avoid setting an unrealistically low Target CPA on Day 1 (e.g., $2 when historical CPA is $18)—delivery will freeze completely.',
        'Start Target CPA near your current 30-day actual average CPA, then tighten gradually by 10% every 2 weeks.',
        'Give algorithms a 7–14 day Learning Period without constant daily edits.',
      ],
      notes: 'Tweaking budgets and Target CPA every single morning resets Google\'s "Learning" status repeatedly. Batch strategic edits once every 7–10 days.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Target CPA',
        dialogTitle: 'Smart Bidding Stabilization & Learning Curve',
        outputBadge: 'Active · Post-Learning',
        gridHeaders: ['Week', 'Bid Setting', 'Conversions', 'Actual CPA'],
        gridRows: [
          ['Week 1–2', 'Max Clicks ($0.90 cap)', '18', '$14.20'],
          ['Week 3–4', 'Max Conversions (No Cap)', '31', '$11.80'],
          ['Week 5–6', 'Target CPA ($11.50)', '44', '$10.40'],
        ],
        caption: 'Figure 2.15: Stepping smoothly from clicks -> conversions -> Target CPA.',
      },
    }),
    makeGadsSlide({
      code: '2.16',
      title: 'Value-Based Bidding: Maximize Conversion Value & Target ROAS',
      body: [
        'Not every sale is worth the same. An e-commerce store selling ₦15,000 accessories AND ₦450,000 laptops cannot treat both checkouts as equal "1 conversion".',
        'Passing real transaction revenue values into Google Ads unlocks **Maximize Conversion Value** and **Target ROAS** (Return On Ad Spend = Revenue ÷ Ad Cost × 100%).',
      ],
      bullets: [
        '400% Target ROAS means generating $4.00 revenue for every $1.00 ad spend.',
        'Requires dynamic purchase value tracking (`value` + `currency`) via GTM or Shopify/WooCommerce.',
        'B2B & Lead Gen can assign Estimated Offline Lead Values (e.g., Qualified Lead = $50, Closed Deal = $500).',
      ],
      notes: 'Value-Based Bidding (VBB) is how senior growth marketers beat agencies stuck chasing cheap low-quality leads: teach Google which buyers spend 5× more!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Target ROAS',
        dialogTitle: 'Value-Based Bidding Impact Report',
        outputBadge: '460% Actual ROAS',
        adMetrics: [
          { label: 'Ad Spend', value: '$1,200', delta: '30-day window' },
          { label: 'Conv. Value', value: '$5,520', delta: 'Dynamic checkout sum' },
          { label: 'Target ROAS', value: '400%', delta: '4.0x floor rule' },
          { label: 'Actual ROAS', value: '460%', delta: '+60% above goal' },
        ],
        caption: 'Figure 2.16: Optimizing toward actual revenue rather than flat conversion counts.',
      },
    }),
    makeGadsSlide({
      code: '2.17',
      title: 'Avoiding Algorithm Shock: The 20% Budget Scaling Rule',
      body: [
        'When a campaign hits great ROAS, beginners often jump budget from $20/day straight to $200/day overnight—shocking Smart Bidding into low-intent broad queries.',
        'Scale budgets smoothly by **15% to 20% every 4–7 days** so bidding models expand into higher impression share cleanly without losing efficiency.',
      ],
      bullets: [
        'Wait 5–7 days between major bid or budget jumps to inspect true stabilized CPA.',
        'Check "Search Impr. Share Lost (Budget)"—only raise budget if losing profitable share!',
        'Watch Marginal CPA: doubling spend often raises cost per customer slightly.',
      ],
      notes: 'If you must scale 3× fast for a short 4-day Black Friday flash sale, consider **Seasonality Adjustments** rather than distorting long-term tCPA targets.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Safe Scaling',
        flowNodes: [
          { step: 'STEP 1', title: 'Confirm Lost IS (Budget)', detail: 'Verify campaign is capped by budget while hitting profitable CPA.' },
          { step: 'STEP 2', title: 'Raise +20% Only', detail: 'Example: $25/day -> $30/day -> $36/day cleanly.' },
          { step: 'STEP 3', title: 'Hold 5–7 Days', detail: 'Verify marginal ROAS holds steady before next budget bump.' },
        ],
        caption: 'Figure 2.17: Controlled scaling rule protecting algorithm stability.',
      },
    }),
    makeGadsSlide({
      code: '2.18',
      title: 'Shared Budgets vs Portfolio Bid Strategies',
      body: [
        '**Portfolio Bid Strategies** (`Tools -> Budgets & Bidding -> Bid Strategies`) let multiple campaigns share one combined pool of conversion data—and let Target CPA/Maximize Conversions campaigns access **Max CPC Bid Caps** via advanced options!',
        'In contrast, **Shared Budgets** are best reserved for similar-priority campaigns rather than mixing Star Products with Experimental tests.',
      ],
      bullets: [
        'Portfolio Max CPC Cap Hack: Inside a Portfolio Target CPA strategy -> Advanced options, set a Maximum Bid Limit to stop $15 outlier clicks!',
        'Pools low-volume campaigns together to cross the 30 conversions/month Smart Bidding threshold faster.',
        'Keep Brand Defense in its own separate budget so Generic Search never starves it.',
      ],
      notes: 'The Portfolio Target CPA + Max CPC Bid Cap setting is a hidden pro trick that protects high-competition industries like legal, finance, and SaaS.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Portfolio Bids',
        dialogTitle: 'Portfolio Target CPA + Advanced Max Bid Cap',
        outputBadge: 'Protected Smart Bid',
        adMetrics: [
          { label: 'Grouped Campaigns', value: '3 Search', delta: 'Combined 54 conv/mo' },
          { label: 'Target CPA', value: '$14.00', delta: 'Portfolio target' },
          { label: 'Max Bid Limit', value: '$2.40', delta: 'Outlier guard active' },
          { label: 'Min Bid Limit', value: '$0.15', delta: 'Baseline floor' },
        ],
        caption: 'Figure 2.18: Combining AI Target CPA with a hard Max CPC safeguard.',
      },
    }),
    makeGadsSlide({
      code: '2.19',
      title: 'Diagnosing Delivery Issues Using Impression Share Metrics',
      body: [
        'Why isn\'t your campaign spending its budget or getting enough conversions? Enable **Search Impression Share**, **Search Lost IS (Budget)**, and **Search Lost IS (Rank)**.',
        'These three percentages diagnose whether you need **more money** (Lost to Budget) or **better bids & Quality Score** (Lost to Rank).',
      ],
      bullets: [
        'High Lost IS (Budget) > 25% -> Campaign could generate more profitable clicks if you raise daily budget.',
        'High Lost IS (Rank) > 40% -> Improve Ad Relevance, Landing Page Speed, or raise bids/tCPA.',
        'Top Impression Share vs Absolute Top (Pos #1): Track visibility on competitive keywords.',
      ],
      notes: 'If "Search Lost IS (Rank)" is 80%, raising your daily budget from $30 to $300 will NOT spend extra money—you must raise your bid or fix Quality Score first!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Impression Share',
        dialogTitle: 'Impression Share Bottleneck Matrix',
        outputBadge: 'Exact Root Diagnosis',
        gridHeaders: ['Metric', 'Reading', 'Meaning', 'Correct Action'],
        gridRows: [
          ['Search Impr. Share', '38%', 'Showing on 38% of eligible searches', 'Room to scale'],
          ['Lost IS (Budget)', '45%', 'Ads paused midday due to daily cap', 'Raise daily budget (+20%)'],
          ['Lost IS (Rank)', '17%', 'Bids/Quality lost to higher rivals', 'Healthy; refine RSA/LP'],
        ],
        caption: 'Figure 2.19: Impression Share tells you immediately whether Budget or Rank is the cap.',
      },
    }),
    makeGadsSlide({
      code: '2.20',
      title: 'Competitor Auction Insights Report: Tracking Who Enters Your SERP',
      body: [
        'The **Auction Insights** report reveals the exact rival domains competing inside your auctions—alongside their **Impression Share**, **Overlap Rate**, **Position Above Rate**, and **Outranking Share**.',
        'When your CPA suddenly spikes 30% in a week while CTR drops, check Auction Insights immediately to spot a new aggressive competitor flooding bids.',
      ],
      bullets: [
        'Overlap Rate: How often a rival showed an ad in the exact same auction as you.',
        'Position Above Rate: Percentage of shared auctions where their ad ranked higher than yours.',
        'Track month-over-month shifts to spot seasonal aggressive players early.',
      ],
      notes: 'Export Auction Insights screenshots into monthly client reports—clients love seeing tangible proof of how Intech outranks direct market rivals!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Auction Insights',
        dialogTitle: 'Competitor Landscape -> Search Auctions',
        outputBadge: 'You Lead #1 Share',
        gridHeaders: ['Domain', 'Impr. Share', 'Overlap Rate', 'Pos. Above Rate', 'Top of Page'],
        gridRows: [
          ['You (intech.org.ng)', '64.2%', '—', '—', '89.1%'],
          ['rivalacademy.com', '41.5%', '52.0%', '24.8%', '71.0%'],
          ['globalbootcamp.io', '28.3%', '38.4%', '31.2%', '68.5%'],
        ],
        caption: 'Figure 2.20: Benchmarking ad rank against live SERP competitors.',
      },
    }),
    makeGadsSlide({
      code: '2.21',
      title: 'Search Experiments & Safe Split Testing Without Ruining History',
      body: [
        'Unsure whether Maximize Conversions beats Manual CPC, or whether a new Video Landing Page doubles signups? Use Google Ads **Experiments** (`Campaigns -> Experiments`).',
        'Google splits traffic cleanly **50/50** between your Control campaign and Trial variant so you measure true lift with statistical confidence before applying changes.',
      ],
      bullets: [
        'Test one hypothesis at a time: Bidding Strategy OR Landing Page OR Broad vs Exact.',
        'Run for at least 14–21 days after initial Learning period settles.',
        'Click "Apply Experiment" with one button if the challenger wins cleanly.',
      ],
      notes: 'Never declare a winner after 2 days of testing. Let statistical significance bars inside the Experiments header guide permanent changes.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Experiments',
        flowNodes: [
          { step: 'ARM A (50%)', title: 'Control: Standard Page', detail: 'Current landing page at $13.80 CPA baseline.' },
          { step: 'ARM B (50%)', title: 'Trial: Demo Video Page', detail: 'New hero video page hitting $10.10 CPA (-26.8% cost).' },
          { step: 'OUTCOME', title: 'Apply Winner Cleanly', detail: 'Promote Arm B to 100% traffic with zero lost account history.' },
        ],
        caption: 'Figure 2.21: 50/50 scientific split test inside Google Ads Experiments.',
      },
    }),
    makeGadsSlide({
      code: '2.22',
      title: 'Module II Review: Copy, Assets & Smart Bidding Readiness',
      body: [
        'You now know how to craft multi-angle Responsive Search Ads, dominate SERP real estate with Sitelinks/Callouts/Images, align Landing Page message match, and transition safely onto Smart Bidding.',
        'Next, Module III tackles the foundation that makes all Smart Bidding possible: **Google Tag Manager, GA4 Conversion Tracking, and Enhanced Conversions**.',
      ],
      bullets: [
        '12–15 diverse RSA headlines across Query, Outcome, Proof, and CTA buckets.',
        'Full Asset stack (Sitelinks + Callouts + Snippets + clean Image Assets).',
        'Smart Bidding unlocked only after accurate conversion tracking is verified.',
      ],
      notes: 'Practice writing your 4-bucket Responsive Search Ad copy and Sitelinks inside the Google & YouTube Ads Studio tab right after reading Module III.',
      visual: {
        kind: 'gads-serp',
        ribbonTab: 'Summary',
        formulaBar: 'google ads training certification',
        outputBadge: 'High-CTR Copy Verified',
        serpDisplayUrl: 'https://intech.org.ng/Google-Ads/Lab',
        serpHeadline: 'Master Google & YouTube Ads | Build Real Campaigns Today',
        serpDescriptions: [
          '110+ illustrated slides, interactive campaign simulator, conversion setup & YouTube Ads workflows.',
        ],
        serpExtensions: ['Live Ads Lab', '110+ Visuals', 'Verify Certificate'],
        caption: 'Figure 2.22: Production-ready Search Ad blueprint combining relevance, trust, and extensions.',
      },
    }),
  ],

  'course08-mod-3': [
    makeGadsSlide({
      code: '3.1',
      title: 'Why Conversion Tracking Is the Oxygen of Google Ads',
      body: [
        'Running ads without conversion tracking is like driving blindfolded: you know how much fuel (clicks) you bought, but have zero idea whether you reached your destination (sales or qualified leads).',
        'More importantly, Google\'s Smart Bidding algorithms learn **from your recorded conversion signals**. Feed them fake button taps, and they will find cheap clickers who never buy.',
      ],
      bullets: [
        'Primary Conversions: High-value actions used for Bidding optimization (Purchases, Completed Forms, Qualified Calls).',
        'Secondary Conversions: Observation-only micro-metrics ("Page Scroll 50%", "Syllabus Download") not counted in Bids.',
        'Avoid Double-Counting: Never import BOTH a Google Ads Native Purchase tag AND a GA4 Purchase import as Primary at the same time!',
      ],
      notes: 'The #1 audit error on client accounts is **Double Counting**—importing GA4 Purchase AND firing a GTM Google Ads Purchase tag both marked Primary, making ROAS look falsely 2× higher than reality!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Conversions',
        flowNodes: [
          { step: 'PRIMARY', title: 'Paid Enrollment / Lead', detail: 'Included in "Conversions" column -> trains Smart Bidding AI directly.' },
          { step: 'SECONDARY', title: 'Click WhatsApp / Scroll', detail: 'Observation-only diagnostic -> never distorts automated CPA bids.' },
          { step: 'DEDUPE', title: 'Transaction ID Guard', detail: 'Prevents page refreshes from counting the same purchase twice.' },
        ],
        caption: 'Figure 3.1: Separating Primary bid-training goals from Secondary observations.',
      },
    }),
    makeGadsSlide({
      code: '3.2',
      title: 'Primary vs Secondary Conversion Actions & Goal Grouping',
      body: [
        'Inside **Goals -> Conversions -> Summary**, group every action under standard categories (`Purchase`, `Submit lead form`, `Book appointment`, `Phone call lead`).',
        'Set true business goals to **Primary action used for bidding optimization** and early funnel steps like *Begin Checkout* or *Add to Cart* to **Secondary action not used for bidding**.',
      ],
      bullets: [
        'Check "All Conversions" column to view Secondary engagement alongside Primary results.',
        'Count Setting: Choose **"Every"** for E-commerce purchases (1 buyer buying twice = 2 sales); choose **"One"** for Leads (1 user submitting form 3 times = 1 unique lead!).',
        'Attribution Window: Set Click-through window cleanly (e.g., 30 days or 90 days for B2B).',
      ],
      notes: 'Always set Lead Form count to **One** instead of Every! Otherwise, an impatient prospect hitting Submit twice inflates your conversion count by 100%.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Goal Settings',
        dialogTitle: 'Conversion Action Configuration Standards',
        outputBadge: 'Clean Signal Architecture',
        gridHeaders: ['Action Name', 'Optimization', 'Count Rule', 'When Used'],
        gridRows: [
          ['Course_Purchase', 'Primary', 'Every', 'E-commerce / Paid Checkout'],
          ['Submit_Admission_Form', 'Primary', 'One', 'Lead generation forms'],
          ['Click_To_WhatsApp', 'Secondary (or Primary)', 'One', 'Direct chat funnel'],
          ['View_Syllabus_PDF', 'Secondary', 'One', 'Observation engagement'],
        ],
        caption: 'Figure 3.2: Proper Primary/Secondary and Count rules per funnel action.',
      },
    }),
    makeGadsSlide({
      code: '3.3',
      title: 'Google Tag Manager (GTM) Architecture: Container, Tags, Triggers & Variables',
      body: [
        '**Google Tag Manager** is a free wrapper container installed once in your website `<head>` and `<body>` so marketers can deploy Google Ads tags, GA4, Meta Pixel, and LinkedIn tags without editing HTML code every week.',
        'Every GTM setup consists of three simple building blocks: **Tags** (what fires), **Triggers** (when it fires), and **Variables** (dynamic values like price, URL, or click text).',
      ],
      bullets: [
        'Tag = Google Ads Conversion Tracking (`AW-123456789` + Conversion Label).',
        'Conversion Linker Tag: MUST fire on **All Pages** inside GTM to capture the `GCLID` click cookie!',
        'Trigger = Page View (`/thank-you`), Form Submission, or Custom DataLayer Event (`purchase`).',
      ],
      notes: 'Forgetting the **Conversion Linker Tag** inside GTM breaks Google Ads attribution on modern browsers like Safari! Make it the very first tag you publish inside every new container.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'GTM Blueprint',
        flowNodes: [
          { step: 'TAG 1 (ALL PAGES)', title: 'Conversion Linker', detail: 'Stores GCLID ad click parameter safely in first-party cookies.' },
          { step: 'TRIGGER', title: 'Thank-You / Purchase Event', detail: 'Fires strictly after payment or verified form validation succeeds.' },
          { step: 'TAG 2 (CONVERT)', title: 'Google Ads Conversion Tag', detail: 'Sends Conversion ID, Label, Value, Currency & Transaction ID.' },
        ],
        caption: 'Figure 3.3: Essential GTM Tag + Trigger + Linker pipeline.',
      },
    }),
    makeGadsSlide({
      code: '3.4',
      title: 'Step-by-Step: Creating a Google Ads Tag in GTM & Testing in Tag Assistant',
      body: [
        'In Google Ads, create a Website Conversion Action -> choose **"Use Google Tag Manager"** to copy two pieces: your **Conversion ID** (e.g. `1098765432`) and **Conversion Label** (`AbC_dEf123`).',
        'Never hit Publish blindly! Always click **Preview (Tag Assistant)** in GTM, run a live test purchase/form submission on your site, and verify the tag transitions to **Tags Fired** cleanly.',
      ],
      bullets: [
        'Check GTM Summary -> Tags Fired vs Tags Not Fired on your `/thank-you` screen.',
        'Verify `value` and `currency` populate dynamically rather than hardcoding `$0`.',
        'After preview passes, click **Submit -> Publish** with a clear version note like "Added Purchase Tag".',
      ],
      notes: 'Half of broken GTM setups fail simply because someone clicked Save on a tag and forgot the final blue **Submit -> Publish** step! Un-published workspace edits never reach real users.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Tag Assistant',
        dialogTitle: 'GTM Preview Debugger · /enrollment-confirmed',
        outputBadge: 'Tags Fired Successfully',
        adMetrics: [
          { label: 'Conversion Linker', value: 'Fired (All)', delta: 'GCLID preserved' },
          { label: 'GAds Purchase', value: 'Fired (#1)', delta: 'AW-1098 / Tx#884' },
          { label: 'Revenue Value', value: '$45.00', delta: 'Currency: USD' },
          { label: 'Container Status', value: 'Published v4', delta: 'Live on domain' },
        ],
        caption: 'Figure 3.4: Verifying tag firing inside Google Tag Assistant before live spend.',
      },
    }),
    makeGadsSlide({
      code: '3.5',
      title: 'Tracking Thank-You Pages vs Custom Form / WhatsApp Events',
      body: [
        'Redirecting users after checkout or form submission to a dedicated **`/thank-you`** confirmation page is the simplest, most reliable trigger—make sure search engines (`noindex`) cannot index that URL or organic visitors might fire fake conversions.',
        'For single-page apps or WhatsApp Lead funnels without page reloads, fire a **Custom DataLayer Push** (`window.dataLayer.push({ event: "qualified_lead" })`) or filtered Click-URL trigger.',
      ],
      bullets: [
        'WhatsApp Funnel Tip: Track clicks on `https://wa.me/...` ONLY if paired with a thank-you bridge or pre-qualifying micro-form—random icon taps can include bots.',
        'Form Validation Warning: Standard "Form Submit" triggers can misfire on empty invalid forms; prefer Element Visibility ("Success message shown") or DataLayer events.',
      ],
      notes: 'If you run ads to a WhatsApp-first service business, place a clean 2-field modal ("Your Name + Need -> Open WhatsApp Chat") before redirecting to `wa.me` so real intent triggers cleanly.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Triggers',
        dialogTitle: 'Trigger Reliability Comparison',
        outputBadge: 'Zero False Positives',
        gridHeaders: ['Funnel Style', 'Recommended Trigger', 'Accuracy', 'Watch Out For'],
        gridRows: [
          ['Dedicated Thank-You URL', 'Page View -> Page Path contains /thank-you', 'Very High', 'Block page in Google Search'],
          ['AJAX / React SPA Form', 'Custom Event via dataLayer.push', 'Highest', 'Avoid raw All-Clicks triggers'],
          ['WhatsApp Lead Funnel', 'Pre-form submit -> wa.me redirect', 'High', 'Exclude casual footer icon taps'],
        ],
        caption: 'Figure 3.5: Matching website architecture to bulletproof GTM triggers.',
      },
    }),
    makeGadsSlide({
      code: '3.6',
      title: 'Linking Google Analytics 4 (GA4) & Cross-Checking Attribution',
      body: [
        'Linking **GA4 -> Google Ads** (`Admin -> Product Links -> Google Ads Links`) lets you import GA4 Key Events, export GA4 Remarketing Audiences straight into YouTube & Search campaigns, and inspect post-click **Engagement Rate** & **Bounce Rate**.',
        'Enable **Personalized Advertising** inside the link so GA4 cart-abandoner and video-watcher audiences populate automatically inside Google Ads Audience Manager.',
      ],
      bullets: [
        'Watch Discrepancies: Google Ads attributes conversions to **Ad Click Date**; GA4 reports on **Conversion Event Date** (up to 7–30 days later!).',
        'Direct GAds Tag vs GA4 Import: Native Google Ads tags typically capture 5%–15% more cross-device/view-through conversions than GA4 imports.',
        'Check Average Engagement Time per Ad Group inside GA4 Acquisition -> Google Ads Campaigns.',
      ],
      notes: 'When a client asks why GA4 shows 42 conversions while Google Ads shows 49, explain click-date attribution vs event-date attribution—plus Google Ads view-through tracking.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'GA4 Link',
        dialogTitle: 'GA4 <-> Google Ads Bidirectional Integration',
        outputBadge: 'Audiences + Auto-Tagging ON',
        adMetrics: [
          { label: 'Auto-Tagging', value: 'GCLID ON', delta: 'Session params synced' },
          { label: 'Key Events', value: 'Synced', delta: 'Secondary cross-check' },
          { label: 'Audience Sync', value: 'Active', delta: 'Cart & high-time users' },
          { label: 'Avg Eng. Time', value: '2m 18s', delta: 'Strong traffic quality' },
        ],
        caption: 'Figure 3.6: Connected GA4 insights validating post-click landing quality.',
      },
    }),
    makeGadsSlide({
      code: '3.7',
      title: 'Enhanced Conversions & First-Party Data Hashing (SHA-256)',
      body: [
        'With Safari ITP, cookie blockers, and mobile browsers blocking third-party cookies, **15%–30% of real ad conversions** go unmeasured without **Enhanced Conversions**.',
        'Enhanced Conversions hashes user-submitted first-party fields (**Email**, **Phone Number**, **Name/Address**) locally via secure **SHA-256** encryption and matches them against logged-in Google accounts.',
      ],
      bullets: [
        'Privacy Safe: Raw emails never travel in plain text—only irreversible SHA-256 hashes.',
        'Requires Google Terms acceptance in Conversions Settings + User-Provided Data variable in GTM.',
        'Check Status Diagnostics ("Recording" with green shield) inside Google Ads after 72 hours.',
      ],
      notes: 'Turning on Enhanced Conversions takes 10 minutes inside GTM ("Include user-provided data from your website") and immediately feeds Google Ads higher-fidelity purchase matches.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Enhanced Conv.',
        flowNodes: [
          { step: 'CAPTURE', title: 'Checkout Email / Phone', detail: 'User completes checkout or lead form cleanly on your site.' },
          { step: 'HASH', title: 'One-Way SHA-256 Encryption', detail: 'Browser converts email into irreversible secure cryptographic hash.' },
          { step: 'RECOVER', title: '+18% Attributed Sales', detail: 'Matches cross-device logged-in Google impressions & clicks.' },
        ],
        caption: 'Figure 3.7: First-party Enhanced Conversions privacy & recovery pipeline.',
      },
    }),
    makeGadsSlide({
      code: '3.8',
      title: 'Consent Mode v2 & Regional Privacy Readiness',
      body: [
        'If your ads target the **UK or European Economic Area (EEA)**, Google strictly enforces **Consent Mode v2** (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`) via a certified Consent Management Platform (CMP).',
        'Without Consent Mode v2 signals in EEA/UK campaigns, Remarketing lists stop growing and conversion modeling degrades.',
      ],
      bullets: [
        'Basic vs Advanced Consent Mode: Advanced sends cookieless pings for AI conversion modeling when cookies are declined.',
        'Verify banner fires cleanly before GTM marketing tags.',
        'Check GTM Consent Overview panel to audit default state per region.',
      ],
      notes: 'Even for Nigerian or US businesses running global campaigns targeting UK diaspora buyers, deploying a lightweight Consent Mode banner safeguards remarketing lists.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Consent Mode',
        dialogTitle: 'Consent Mode v2 Signal Health Check',
        outputBadge: '4 Signals Active',
        adMetrics: [
          { label: 'ad_storage', value: 'Configured', delta: 'CMP managed' },
          { label: 'analytics_storage', value: 'Configured', delta: 'GA4 safe' },
          { label: 'ad_user_data', value: 'v2 Required', delta: 'EEA/UK compliant' },
          { label: 'ad_personalization', value: 'v2 Required', delta: 'Remarketing ready' },
        ],
        caption: 'Figure 3.8: Monitoring all four Consent Mode v2 flags in GTM.',
      },
    }),
    makeGadsSlide({
      code: '3.9',
      title: 'Phone Call Conversion Tracking & Forwarding Numbers',
      body: [
        'For service businesses—clinics, solar installers, auto repair, schools—over half of conversions occur via **phone calls** rather than online forms.',
        'Google provides free **Google Forwarding Numbers** on Call Assets AND dynamic **Website Call Conversions** (swapping your visible site number with a trackable forwarding number for ad visitors only).',
      ],
      bullets: [
        'Minimum Call Duration: Set conversion threshold to **>= 60 seconds** so accidental dial-and-hangup calls never train Smart Bidding!',
        'Verify country eligibility for Google Forwarding Numbers inside your target nation.',
        'Track Call Asset taps separately from Website Call swaps.',
      ],
      notes: 'A 10-second phone call is usually a wrong number or spam. Always set "Call Length" to at least **60 seconds** inside Google Ads Call Conversion settings.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Call Tracking',
        flowNodes: [
          { step: 'CLICK', title: 'Ad Click -> Call / Site', detail: 'User taps Call Asset or visits landing page with GCLID.' },
          { step: 'SWAP', title: 'Forwarding Number Routes', detail: 'Call rings your normal office line seamlessly while timing duration.' },
          { step: 'QUALIFY', title: 'Duration >= 60s Logged', detail: 'Only meaningful sales calls count as Primary Conversions.' },
        ],
        caption: 'Figure 3.9: Filtering meaningful phone leads via minimum call duration rules.',
      },
    }),
    makeGadsSlide({
      code: '3.10',
      title: 'Offline Conversion Imports (OCI): Optimizing for Closed Revenue, Not Junk Leads',
      body: [
        'In high-ticket B2B, real estate, or education admissions, raw lead forms can include tire-kickers who never pay. If you only tell Google about form fills, AI chases the cheapest possible leads.',
        'With **Offline Conversion Imports (OCI)**, capture the hidden `GCLID` inside your CRM/HubSpot/Google Sheet and upload **only Qualified Demos & Closed Paid Deals** back into Google Ads.',
      ],
      bullets: [
        'Captures GCLID in a hidden form field or Enhanced Conversions for Leads (using hashed email/phone!).',
        'Upload weekly via Zapier, HubSpot integration, or scheduled Google Sheets import.',
        'Result: Smart Bidding shifts budget straight toward keywords producing actual revenue.',
      ],
      notes: 'Enhanced Conversions for Leads now eliminates complex GCLID hidden fields in many CRMs—simply export hashed customer Email + Conversion Time + Deal Value!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'CRM / OCI',
        flowNodes: [
          { step: 'DAY 1', title: 'Lead Fills Form ($0)', detail: 'Form captures Name, Email, Phone + hidden GCLID into CRM.' },
          { step: 'DAY 9', title: 'Sales Team Closes Deal', detail: 'Prospect pays $800 tuition / invoice -> marked "Closed Won".' },
          { step: 'SYNC', title: 'Upload $800 Back to Ads', detail: 'Google learns exactly which keyword & YouTube hook closed cash!' },
        ],
        caption: 'Figure 3.10: Closing the loop between ad clicks and offline CRM revenue.',
      },
    }),
    makeGadsSlide({
      code: '3.11',
      title: 'Attribution Models: Why Data-Driven Attribution (DDA) Won',
      body: [
        'Real buyers rarely click one Search ad and buy immediately. They might watch a **YouTube ad** Monday, click a generic Search ad Wednesday, and convert via a **Brand Search** click Friday.',
        'Under **Data-Driven Attribution (DDA)** (now Google\'s default), machine learning distributes fractional credit (`0.4 + 0.3 + 0.3`) across every touchpoint rather than giving 100% credit only to the final click.',
      ],
      bullets: [
        'Deprecated Models: First Click, Linear, Time Decay, and Position-Based were sunset in favor of DDA & Last Click.',
        'Check Attribution -> Conversion Paths report to prove YouTube assists Search conversions!',
        'Compare "Cost/Conv." alongside "Assisted Conversions" before pausing upper-funnel YouTube ads.',
      ],
      notes: 'Clients often pause YouTube or generic Search campaigns mistakenly looking at Last-Click spreadsheets—check **Conversion Paths** in Google Ads before cutting top-of-funnel spend.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Attribution',
        dialogTitle: 'Data-Driven Multi-Touch Customer Journey Example',
        outputBadge: 'Fractional Credit',
        gridHeaders: ['Touchpoint Day', 'Channel Seen / Clicked', 'Last-Click Credit', 'Data-Driven Credit'],
        gridRows: [
          ['Monday', 'YouTube In-Stream Hook', '0.00', '0.35 (Assisted)'],
          ['Wednesday', 'Generic Search: "ads course"', '0.00', '0.40 (Mid-Funnel)'],
          ['Friday', 'Brand Search: [intech academy]', '1.00', '0.25 (Closer)'],
        ],
        caption: 'Figure 3.11: How Data-Driven Attribution credits upper-funnel discovery properly.',
      },
    }),
    makeGadsSlide({
      code: '3.12',
      title: 'Audience Signals, Custom Segments & Remarketing Lists',
      body: [
        'Beyond keywords, Google lets you layer rich **Audiences** (`Observation` vs `Targeting` mode). In **Search campaigns**, attach Audiences in **Observation mode** so Google collects free conversion data without shrinking reach.',
        'Build **Custom Segments** targeting users who recently searched competitor keywords on Google OR browsed competitor domains!',
      ],
      bullets: [
        'Observation Mode (Search): Watch how "Past Site Visitors" or "In-Market Education" convert, then apply bid boosts.',
        'Targeting Mode (YouTube / Display): Restrict ads strictly to your chosen warm or custom-intent audience.',
        'Customer Match Lists: Upload opted-in past student emails/phones to cross-sell or suppress existing buyers.',
      ],
      notes: 'Adding 10 relevant In-Market and Website Remarketing audiences in **Observation** mode onto every Search campaign gives you huge free market insights.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Audiences',
        dialogTitle: 'Audience Layering: Observation vs Targeting',
        outputBadge: 'Observation on Search',
        gridHeaders: ['Audience List', 'Campaign Mode', 'CVR vs Baseline', 'Recommended Action'],
        gridRows: [
          ['Visited Pricing (30d)', 'Observation (Search)', '2.8x Higher', '+30% Bid / Dedicated Retargeting'],
          ['In-Market: Digital Marketing', 'Observation (Search)', '1.4x Higher', 'Keep & train Smart Bid'],
          ['Custom Intent: Rival URLs', 'Targeting (YouTube)', 'Strong Cold', 'Show comparison demo video'],
        ],
        caption: 'Figure 3.12: Smart Audience setup isolating Observation from strict Targeting.',
      },
    }),
    makeGadsSlide({
      code: '3.13',
      title: 'Excluding Existing Customers & Converters Cleanly',
      body: [
        'Nothing irritates a paid customer more than seeing aggressive *"Sign up for 20% off first month!"* ads two hours after paying full price.',
        'Add your **All Converters (Last 90 Days)** or **Customer Match Purchasers** list under **Audience Exclusions** on cold prospecting campaigns to protect budget.',
      ],
      bullets: [
        'SaaS / Courses: Exclude enrolled cohorts from Acquisition campaigns; move them into Upsell/Next-Course campaigns!',
        'Retargeting Windows: Exclude 1–30 day buyers from 30-day Cart Abandoner campaigns.',
        'Saves 5%–12% wasted clicks from existing users logging back in via ads.',
      ],
      notes: 'Many students Google their own school or SaaS app just to log in—clicking your Brand Search ad every morning! Excluding active portal members saves immediate budget.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Exclusions',
        flowNodes: [
          { step: 'SEGMENT A', title: 'Visited Sales Page (No Buy)', detail: 'Include in warm YouTube & Demand Gen retargeting pool.' },
          { step: 'SEGMENT B', title: 'Completed Enrollment', detail: 'EXCLUDE from intro course ads -> save budget immediately.' },
          { step: 'SEGMENT C', title: 'Alumni (Day 30+)', detail: 'Cross-sell next advanced track (e.g., Video Editing or Excel).' },
        ],
        caption: 'Figure 3.13: Dynamic remarketing exclusion & alumni cross-sell logic.',
      },
    }),
    makeGadsSlide({
      code: '3.14',
      title: 'Google Ads Diagnostics: Troubleshooting "Tracking Status: Inactive / Unverified"',
      body: [
        'Inside **Goals -> Summary**, check the **Status** column next to each conversion action: `Unverified`, `No recent conversions`, `Tag inactive`, or `Recording conversions`.',
        'Use the built-in **Troubleshoot** button to open Tag Assistant directly on your live website and click through until you see green checkmarks.',
      ],
      bullets: [
        'Unverified: Google hasn\'t detected a single hit yet—run GTM Preview or Troubleshoot tool now.',
        'No Recent Conversions: Tag works, just 0 ad clicks converted inside the last 7 days.',
        'Duplicate ID Errors: Confirm exact Conversion Label matches between Google Ads and GTM.',
      ],
      notes: 'Never scale ad spend while a Primary goal sits in red `Tag Inactive` or `Unverified` status.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Status Diagnostics',
        dialogTitle: 'Conversion Health Monitor',
        outputBadge: 'All Primary Active',
        gridHeaders: ['Goal Name', 'Status Badge', 'Enhanced Conv.', '7-Day Hits'],
        gridRows: [
          ['Course_Enroll_Pay', 'Recording conversions', 'Active (Green)', '64'],
          ['Lead_Form_Submit', 'Recording conversions', 'Active (Green)', '112'],
          ['Old_WP_Test_Goal', 'Tag inactive', 'Disabled', '0 (Archive/Remove)'],
        ],
        caption: 'Figure 3.14: Auditing conversion health badges inside Goals Summary.',
      },
    }),
    makeGadsSlide({
      code: '3.15',
      title: 'UTM Tagging Strategy & ValueTrack Parameters',
      body: [
        'While Auto-Tagging (`GCLID`) connects Google Ads to GA4 automatically, CRMs, WhatsApp tools, and custom analytics love clean human-readable **UTM parameters**.',
        'Configure **Account-Level Tracking Templates** using Google **ValueTrack parameters** (`{campaignid}`, `{adgroupid}`, `{keyword}`, `{matchtype}`) once so every campaign tags automatically!',
      ],
      bullets: [
        'Recommended Final URL Suffix: `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}`.',
        'Place ValueTrack tags in **Final URL Suffix** (not hardcoded inside every ad URL) so editing never wipes ad history!',
        'Test via "Test" button inside Account Tracking settings before saving.',
      ],
      notes: 'Changing a Final URL directly inside an ad resets its stats and forces policy re-review; putting UTMs in **Final URL Suffix** updates tracking cleanly with zero reset!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'ValueTrack',
        dialogTitle: 'Account-Level Final URL Suffix Pattern',
        outputBadge: 'Zero Ad History Reset',
        gridHeaders: ['Parameter', 'Resolved Value Example', 'Where Analyzed'],
        gridRows: [
          ['utm_source=google&utm_medium=cpc', 'google / cpc', 'GA4 & CRM Source'],
          ['utm_campaign={campaignid}', '20891445120', 'Spreadsheet / Looker Studio'],
          ['utm_term={keyword}', 'youtube_ads_course', 'Lead form hidden attribution'],
          ['utm_content={device}', 'm (Mobile) / c (Computer)', 'CRO split reporting'],
        ],
        caption: 'Figure 3.15: Dynamic ValueTrack parameters inside Final URL Suffix.',
      },
    }),
    makeGadsSlide({
      code: '3.16',
      title: 'Looker Studio Reporting: Turning Raw Metrics Into Client Dashboards',
      body: [
        'Clients never want 14 messy CSV files—they want a crisp live dashboard showing **Spend**, **Clicks**, **Conversions**, **CPA**, and **ROAS** at a glance.',
        'Connect Google Ads + GA4 straight into **Google Looker Studio** (100% free) to share an always-updated interactive executive report link.',
      ],
      bullets: [
        'Blend Spend + Leads + CRM Closed Sales on one executive page.',
        'Add Date Range Control + Campaign Filter dropdowns at top of page.',
        'Schedule automated Monday 8 AM PDF email snapshots straight to client inboxes.',
      ],
      notes: 'Include plain-English "Weekly Wins & Next Tests" callout boxes at the top of client reports—data tells what happened, strategy explains why you matter!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Looker Studio',
        dialogTitle: 'Executive Client KPI Report (Auto-Synced)',
        outputBadge: 'ROAS: 4.3x · CPA: $11.20',
        adMetrics: [
          { label: 'Total Ad Spend', value: '$1,850', delta: 'On monthly budget' },
          { label: 'Verified Leads', value: '165', delta: '+24% vs prior month' },
          { label: 'Cost Per Lead', value: '$11.21', delta: '-$2.40 improved' },
          { label: 'Attributed Rev.', value: '$7,955', delta: '430% Blended ROAS' },
        ],
        caption: 'Figure 3.16: Client-ready executive scorecard summarizing business impact.',
      },
    }),
    makeGadsSlide({
      code: '3.17',
      title: 'Click Fraud, Invalid Clicks & Monitoring Bot Activity',
      body: [
        'Google filters out known bot farms and repeated competitor clicks automatically—you can expose the **"Invalid Clicks"** and **"Invalid Click Rate"** columns to verify what Google already refunded before billing you.',
        'Still, unusual click spikes paired with 0-second GA4 engagement should prompt immediate IP Exclusions and placement reviews.',
      ],
      bullets: [
        'Enable "Invalid Clicks" column inside Campaigns view to track automatic credits.',
        'Exclude suspicious IP ranges inside Campaign Settings -> IP Exclusions (Search/Display).',
        'Avoid broad cheap Display mobile app placements notorious for toddler accidental taps.',
      ],
      notes: 'On Display campaigns, add placement category exclusions or block `adsenseformobileapps.com` / gaming app categories when seeing high CTR with near-zero site engagement.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Traffic Quality',
        dialogTitle: 'Invalid Clicks & Traffic Protection Panel',
        outputBadge: 'Bot Refunds Verified',
        adMetrics: [
          { label: 'Valid Clicks', value: '3,410', delta: 'Real human sessions' },
          { label: 'Invalid Filtered', value: '188', delta: '$0.00 charged to you' },
          { label: 'Excluded IPs', value: '4 Ranges', delta: 'Blocked spam cluster' },
          { label: 'Bounce Health', value: '38%', delta: 'Normal intent range' },
        ],
        caption: 'Figure 3.17: Auditing invalid clicks and IP protection rules.',
      },
    }),
    makeGadsSlide({
      code: '3.18',
      title: 'E-Commerce Google Shopping & Merchant Center Overview',
      body: [
        'For physical retail stores, **Google Shopping Ads** (and PMax Retail) showcase product photo, price, store name, and star reviews right at the top of Search—converting buyers faster than text ads alone.',
        'Shopping feeds live inside **Google Merchant Center Next**, syncing SKU titles, prices, availability, and GTINs straight from Shopify/WooCommerce.',
      ],
      bullets: [
        'Optimize Product Title Front-Loading: `[Brand] + [Product Type] + [Color/Size/Spec]` (Shopping has NO keywords—titles act as keywords!).',
        'Zero Disapprovals: Keep feed price & stock synchronized 100% with live checkout pages.',
        'Add Product Ratings & Shipping Speed badges to boost Shopping CTR.',
      ],
      notes: 'Because Shopping campaigns have no keyword tab, your **Product Title** and **Negative Keywords** control 90% of which searches show your product card.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Merchant Center',
        flowNodes: [
          { step: 'STORE FEED', title: 'Shopify / WooCommerce', detail: 'Syncs live SKUs, NGN/USD prices, stock & HD product photos.' },
          { step: 'GMC NEXT', title: 'Google Merchant Center', detail: 'Validates policy, shipping rules, GTIN & product title SEO.' },
          { step: 'ADS ENGINE', title: 'Standard Shopping / PMax', detail: 'Displays visual product cards + prices at top of Google Search.' },
        ],
        caption: 'Figure 3.18: E-commerce Google Shopping product feed architecture.',
      },
    }),
    makeGadsSlide({
      code: '3.19',
      title: 'Local Services, Google Business Profile & Maps Pin Ads',
      body: [
        'Brick-and-mortar academies, clinics, restaurants, and offices can link their verified **Google Business Profile (GBP)** inside Google Ads Assets to unlock **Location Assets** and **Google Maps Promoted Pins**.',
        'When locals search *"computer training near me"*, your ad displays distance, opening hours, and 1-tap **Get Directions** directly inside Google Maps.',
      ],
      bullets: [
        'Requires linked verified Google Business Profile with active address & reviews.',
        'Track "Get Directions" and "Local Store Visits / Calls" separately inside Conversions.',
        'Keep GBP reviews >= 4.5 stars—star ratings strongly lift local map ad clicks!',
      ],
      notes: 'Always ask happy physical-center graduates to leave an honest Google Maps review—higher star ratings lower your local Search & Maps CPA automatically.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Maps & Local',
        dialogTitle: 'Google Business Profile Linked Location Assets',
        outputBadge: '4.9★ Local Pin Active',
        adMetrics: [
          { label: 'Maps Reviews', value: '4.9 ★ (184)', delta: 'High trust badge' },
          { label: 'Direction Taps', value: '312', delta: 'Walk-in intent' },
          { label: 'Local Calls', value: '148', delta: '>= 60s qualified' },
          { label: 'Geo Fence', value: '15 km Radius', delta: 'Strict Presence Only' },
        ],
        caption: 'Figure 3.19: Connecting physical GBP pins to local Search conversions.',
      },
    }),
    makeGadsSlide({
      code: '3.20',
      title: 'Automated Rules & Alerts for Busy Account Managers',
      body: [
        'Managing multiple client campaigns means you shouldn\'t manually refresh dashboards at midnight. Use **Google Ads Automated Rules** (`Tools -> Bulk Actions -> Rules`) to guard budgets and notify you on anomalies.',
        'Create safety rules that email you immediately if Daily Spend > 120% target, Conversion Volume drops to 0 for 48h, or CPA exceeds 1.5× ceiling.',
      ],
      bullets: [
        'Holiday Pause/Enable Rules: Auto-pause seasonal promo ads at 11:59 PM on closing night.',
        'Anomaly Alert Rule: Email trigger whenever `Clicks > 150` AND `Conversions = 0`.',
        'Never create aggressive auto-bid-cut rules that slash bids every morning during Learning.',
      ],
      notes: 'Safety Alert Rules act like a 24/7 junior analyst catching broken landing pages or expired SSL certificates within hours instead of weeks.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Auto Rules',
        flowNodes: [
          { step: 'RULE 1', title: 'Zero-Conversion Guard', detail: 'Alert immediately if 72h Spend > $100 with 0 Conversions (broken pixel!).' },
          { step: 'RULE 2', title: 'Promo Deadline Switch', detail: 'Auto-pause "Early Bird Cohort" ads cleanly on deadline midnight.' },
          { step: 'RULE 3', title: 'CPA Spike Watch', detail: 'Email team if weekly Cost/Conv. rises > 35% above baseline.' },
        ],
        caption: 'Figure 3.20: Automated monitoring rules protecting account health.',
      },
    }),
    makeGadsSlide({
      code: '3.21',
      title: 'Full Pre-Spend Tracking Verification Walkthrough',
      body: [
        'Before turning any client campaign from Paused to Enabled, walk through this exact 5-minute verification checklist so every single initial click feeds clean telemetry.',
        'Confirm Tag Assistant firing, Primary/Secondary goal labels, deduplication Transaction ID, Auto-Tagging, and Enhanced Conversions health.',
      ],
      bullets: [
        'Step 1: Verify `Conversion Linker` + `Google Ads Conversion Tag` live in GTM Preview.',
        'Step 2: Confirm Purchase/Lead is Primary; soft micro-clicks are Secondary.',
        'Step 3: Confirm `GCLID` Auto-Tagging + GA4 Link + Enhanced Conversions active.',
      ],
      notes: 'Never launch paid traffic first and "fix tracking next week"—those early wasted days distort your baseline metrics and client trust.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Audit Sign-Off',
        dialogTitle: 'Pre-Launch Conversion Verification Checklist',
        outputBadge: '5/5 Verified Green',
        adMetrics: [
          { label: 'GTM Linker', value: 'Published', delta: 'All pages active' },
          { label: 'Primary Goal', value: '1 Clean Goal', delta: 'Zero double counting' },
          { label: 'Enhanced SHA256', value: 'Enabled', delta: 'First-party match' },
          { label: 'GA4 + UTMs', value: 'Synced', delta: 'ValueTrack active' },
        ],
        caption: 'Figure 3.21: Conversion readiness gate before enabling campaigns.',
      },
    }),
    makeGadsSlide({
      code: '3.22',
      title: 'Module III Review: Preparing for YouTube Ads Mastery',
      body: [
        'With conversion tracking, Enhanced Conversions, GA4 attribution, and Audiences cleanly configured, your Google Ads foundation is agency-grade.',
        'Now step into **Module IV: YouTube Ads Mastery**—where creative hooks, CPV vs Target CPA bidding, In-Stream vs Shorts formats, and YouTube audience targeting unlock massive profitable scale!',
      ],
      bullets: [
        'GTM + Conversion Linker + SHA-256 Enhanced Conversions verified via Tag Assistant.',
        'Strict Primary vs Secondary goal separation with Data-Driven Attribution.',
        'Custom Segments & Remarketing pools ready for YouTube Video campaigns.',
      ],
      notes: 'Remember that YouTube campaigns can share your exact same Conversion Goals—so Data-Driven Attribution tracks when a YouTube viewer later converts via Google Search!',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'YouTube Ready',
        youtubeCard: {
          title: 'Next Up: Mastering YouTube In-Stream, Shorts & In-Feed Video Ads',
          channel: 'Sponsored · Intech Digital Academy',
          hookSecond: '0:00 - 0:05 CRITICAL HOOK',
          ctaLabel: 'Start Module IV',
          format: 'Skippable In-Stream Preview',
          cpv: 'Ready for Conversion Sync',
        },
        adMetrics: [
          { label: 'GA4 Video Pool', value: 'Linked', delta: 'Channel viewers synced' },
          { label: 'Conversion Goal', value: 'Verified', delta: 'Drive Conversions ready' },
          { label: 'Custom Intent', value: 'Built', delta: 'Search keywords -> YT' },
        ],
        caption: 'Figure 3.22: Bridging Google conversion intelligence into Module IV YouTube Ads.',
      },
    }),
  ],
};
