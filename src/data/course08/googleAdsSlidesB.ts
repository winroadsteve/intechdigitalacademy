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

// Modules 4 & 5 — 22 illustrated slides each = 44 slides (Total Course 08 = 110 illustrated slides!)
export const GOOGLE_ADS_SLIDES_PART_B: Record<string, CourseModuleSection[]> = {
  'course08-mod-4': [
    makeGadsSlide({
      code: '4.1',
      title: 'Why YouTube Ads Are Google\'s Secret Weapon for Scalable Demand',
      body: [
        'Search Ads capture the 3% of buyers searching right now—**YouTube Ads create demand among the other 97%** while targeting them with Google\'s exact Search history!',
        'You can show a persuasive 60-second video demo exclusively to people who searched *"how to learn Excel"* or *"best video editing course"* on Google in the last 7 days.',
      ],
      bullets: [
        '2.5+ Billion logged-in monthly viewers consuming tutorials, reviews, and Shorts.',
        'Video builds instant trust & human credibility that 3-line text ads can never match.',
        'Direct Integration: Run YouTube campaigns right inside your same Google Ads dashboard.',
      ],
      notes: 'YouTube is the world\'s #2 search engine—owned by Google! Pairing Google Search intent signals with visual video storytelling is the closest thing to a cheat code in paid media.',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'YouTube Overview',
        youtubeCard: {
          title: 'Show Video Demos Directly to Recent Google Searchers',
          channel: 'Sponsored · Intech Academy',
          hookSecond: '0:00 - 0:05 HOOK',
          ctaLabel: 'Explore Syllabus',
          format: 'Video Action / Demand Gen',
          cpv: 'Est. CPV: $0.02–$0.05',
        },
        adMetrics: [
          { label: 'Intent Signal', value: 'Search History', delta: 'Google proprietary' },
          { label: 'Free Exposure', value: '0–30s Skips', delta: 'Zero cost under 30s (CPV)' },
          { label: 'Trust Lift', value: '3.4x', delta: 'Face + screen demo' },
        ],
        caption: 'Figure 4.1: Connecting Google Search intent with persuasive YouTube Video Ads.',
      },
    }),
    makeGadsSlide({
      code: '4.2',
      title: 'YouTube Ad Formats: Skippable In-Stream, In-Feed, Shorts & Bumpers',
      body: [
        'Choosing the right YouTube format determines both cost and user behavior. **Skippable In-Stream** plays before/during videos with a "Skip Ad" button at 5 seconds—ideal for direct response leads and sales.',
        '**In-Feed Video Ads** appear as thumbnails inside YouTube Search & Watch Next feeds; **YouTube Shorts Ads** blend vertically (`9:16`) between rapid short clips; **Bumpers** are unskippable 6-second awareness bursts.',
      ],
      bullets: [
        'Skippable In-Stream: Best all-around workhorse for conversions, webinars, and course enrollments.',
        'YouTube Shorts (9:16): Captures massive cheap mobile reach with vertical native hooks.',
        'In-Feed Video: Pays only when someone intentionally taps your thumbnail to watch.',
        '6s Bumper & 15s Non-Skippable: Reserved strictly for mass brand recall, NOT cold direct sales.',
      ],
      notes: 'On CPV Skippable In-Stream campaigns, if someone hits "Skip Ad" at second 6, you pay **$0.00**! You only pay when they watch **30 seconds** (or the full ad if shorter) or click your CTA.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Ad Formats',
        dialogTitle: 'YouTube Ad Formats Matrix & Billing Rules',
        outputBadge: 'Match Goal to Format',
        gridHeaders: ['Format', 'Aspect Ratio', 'How You Pay', 'Best Objective'],
        gridRows: [
          ['Skippable In-Stream', '16:9 (or 9:16)', 'CPA/CPM (Action) or CPV (30s/Click)', 'Leads, Course Sales, Traffic'],
          ['YouTube Shorts Ad', '9:16 Vertical', 'CPA / CPM / CPV', 'Fast hooks & Creator/App offers'],
          ['In-Feed Video Ad', '16:9 Thumbnail', 'CPC when thumbnail clicked', 'Subscribers & deep tutorials'],
          ['6s Bumper Ad', '16:9 / 9:16', 'CPM (per 1,000 impressions)', 'Brand recall & retargeting echo'],
        ],
        caption: 'Figure 4.2: Selecting the optimal YouTube placement and aspect ratio.',
      },
    }),
    makeGadsSlide({
      code: '4.3',
      title: 'Linking Your YouTube Channel & Creating Brand-Safe Video Assets',
      body: [
        'Before scaling YouTube Ads, link your official channel under **Tools -> Linked Accounts -> YouTube** so Google Ads unlocks **Channel Engagement Metrics** (Earned Views, Earned Subscribers) and **YouTube Viewer Remarketing Lists**.',
        'Upload ad videos as **Unlisted** (not Public unless you want ads mixed into your public upload feed, though Public builds social proof too) and keep a clean, click-worthy thumbnail.',
      ],
      bullets: [
        'Unlisted Video Uploads: Keeps A/B test ad variations off your main public subscriber feed.',
        'Companion Banner (300×60): Automatically generated or uploaded custom banner sitting top-right on Desktop watch pages.',
        'Verify Audio Levels (-14 LUFS) and zero copyright music claims before launching.',
      ],
      notes: 'Never launch a YouTube ad containing copyrighted commercial pop songs—YouTube will mute or block ad delivery mid-campaign. Always use licensed/royalty-free audio beds!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Channel Link',
        flowNodes: [
          { step: 'STEP 1', title: 'Upload Unlisted HD', detail: 'Upload 16:9 & 9:16 master edits to your YouTube channel.' },
          { step: 'STEP 2', title: 'Link Channel to Ads', detail: 'Sync tools -> unlock Earned Likes, Views & Viewer Remarketing.' },
          { step: 'STEP 3', title: 'Add Companion Banner', detail: 'Supply crisp 300×60 desktop banner + clear 10-char CTA button.' },
        ],
        caption: 'Figure 4.3: Preparing clean channel linking and companion assets.',
      },
    }),
    makeGadsSlide({
      code: '4.4',
      title: 'Video Campaign Types: Video Action Campaigns / Demand Gen vs Video Views',
      body: [
        'In Google Ads, picking **"Sales" or "Leads" -> Video** launches conversion-focused **Video Action / Demand Gen** delivery across Skippable In-Stream, In-Feed, and Shorts automatically.',
        'Conversely, picking **"Brand Awareness & Reach"** or **"Video Views"** optimizes purely for cheap views (`CPV`)—ideal for warming audiences cheaply or growing subscribers, NOT direct checkouts.',
      ],
      bullets: [
        'Maximize Conversions / Target CPA (Action): Shows prominent blue/green CTA button + headline overlay.',
        'Target CPV (Video Views): Great for testing 5 hooks cheaply ($10/day) to measure 30-sec View Rate before scaling conversions!',
        'Demand Gen Upgrade: Unifies YouTube (In-Stream, Shorts, In-Feed) + Discover + Gmail visual feeds.',
      ],
      notes: 'Beware of launching "Video Views" expecting immediate purchases! Google\'s CPV model finds viewers who love watching videos silently without ever clicking checkout links—use **Conversions** bidding when you want buyers.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Video Goals',
        dialogTitle: 'Choosing Video Objective: Action vs Views',
        outputBadge: 'Match Bid to Outcome',
        gridHeaders: ['Campaign Subtype', 'Bidding Model', 'CTA Button Prominence', 'Expected Result'],
        gridRows: [
          ['Video Action / Demand Gen', 'Max Conversions / tCPA', 'Prominent Interactive CTA + Sitelinks', 'Leads, Signups, Purchases'],
          ['Video Views', 'Target CPV ($0.02)', 'Minimal soft overlay', 'Cheap reach, warm view pools'],
          ['Ad Sequence', 'Target CPM', 'Storytelling series (Hook -> Proof -> Offer)', 'High-ticket brand launches'],
        ],
        caption: 'Figure 4.4: Aligning YouTube campaign subtypes with real business metrics.',
      },
    }),
    makeGadsSlide({
      code: '4.5',
      title: 'The ABCD Framework & Mastering the First 5 Seconds (Before "Skip Ad")',
      body: [
        'In Skippable In-Stream, the viewer\'s thumb hovers directly over **"Skip Ad"** from second 1.0 to 5.0. If your first 5 seconds open with a slow spinning logo or *"Hi guys, welcome to..."*, 85% of your audience vanishes immediately.',
        'Follow Google\'s **ABCD Framework**: **Attract** (visual + verbal hook in 0–3s), **Brand** (early organic logo/name integration), **Connect** (relatable pain/story), **Direct** (explicit spoken + on-screen CTA).',
      ],
      bullets: [
        'Pattern Interrupt Hook: Call out the exact audience & problem inside second 0–3.',
        'Disqualifier Magic: Saying *"If you run ads in Nigeria and hate burning budget, don\'t skip"* repels wrong viewers while locking buyers in!',
        'Visual Motion: Cut camera angles, b-roll, or kinetic captions every 2–3 seconds to sustain retention.',
      ],
      notes: 'Repelling the wrong audience inside the first 5 seconds is actually GOOD on YouTube Ads: on CPV ads they skip early for free, and on Conversion ads they scroll past without clicking your landing page!',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'ABCD Script',
        youtubeCard: {
          title: '"Stop wasting money boosting posts—here is how real Google & YouTube funnels convert"',
          channel: '0–5s Pain Callout + Pattern Interrupt',
          hookSecond: '0:00 - 0:05 ATTRACT',
          ctaLabel: 'See How ->',
          format: 'ABCD High-Retention Hook',
          cpv: 'View Rate: 41.2%',
        },
        adMetrics: [
          { label: 'Attract (0–5s)', value: 'Pattern Break', delta: 'Clear audience callout' },
          { label: 'Brand (5–10s)', value: 'Natural Fit', delta: 'Show product/brand early' },
          { label: 'Connect (10–40s)', value: 'Proof & Demo', delta: 'Screen walkthrough + story' },
          { label: 'Direct (40–60s)', value: 'Explicit CTA', delta: '"Click below now"' },
        ],
        caption: 'Figure 4.5: Applying Google ABCD architecture inside a 60-second YouTube ad.',
      },
    }),
    makeGadsSlide({
      code: '4.6',
      title: 'High-Converting YouTube Ad Script Structure (60–90 Seconds)',
      body: [
        'Once your 5-second hook earns attention, your body script needs tight persuasion—never rambling without structure. Use the 4-part **Hook -> Agitate Pain -> Proof/Demo -> Explicit CTA** template.',
        'Remember that **30%–50% of clicks happen right after the spoken CTA**—so reserve your final 10 seconds to visually point toward the button and tell viewers what happens on the next page.',
      ],
      bullets: [
        '0:00–0:05 (Hook): Bold claim, question, or shocking visual result.',
        '0:05–0:20 (Problem): Name the exact frustration they tried before and why it failed.',
        '0:20–0:45 (Solution & Demo): Show the software, classroom, or client metrics visually.',
        '0:45–1:00 (Offer & CTA): "Tap the button below to grab the syllabus and start the live lab today."',
      ],
      notes: 'Keep 5–8 seconds of a clean "End Card" holding your CTA message at the end of the video—giving viewers extra moments to tap the link before the ad finishes.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Script Beat',
        flowNodes: [
          { step: '0:00 – 0:05', title: 'Hook & Qualify', detail: 'Call out target buyer + big outcome before Skip button activates.' },
          { step: '0:05 – 0:45', title: 'Agitate -> Visual Proof', detail: 'Demonstrate screen walkthrough, results, and student testimonials.' },
          { step: '0:45 – 1:00', title: 'CTA + End Card Hold', detail: 'Tell user literally where to tap and what free value awaits.' },
        ],
        caption: 'Figure 4.6: 60-second direct-response YouTube script timeline.',
      },
    }),
    makeGadsSlide({
      code: '4.7',
      title: 'YouTube Audience Targeting #1: Custom Intent From Google Search Keywords',
      body: [
        'The highest-performing cold YouTube audience is rarely a broad interest category—it is a **Custom Segment built from Google Search terms** (`Audiences -> Custom Segments -> People who searched for any of these terms on Google`).',
        'Paste 15 to 25 high-intent Search keywords (e.g. `best google ads course`, `capcut video editing class`, `excel training certificate`) so YouTube shows your video to people who literally Googled those topics hours earlier!',
      ],
      bullets: [
        'Search-Intent Custom Segments act like Search Ads with video persuasion.',
        'Keep each Custom Segment themed tightly (15–30 closely aligned keywords).',
        'Pair with a matching video hook ("If you\'ve been searching for an Excel course...").',
      ],
      notes: 'Important Note: In Google Ads, "People who searched for these terms on Google" works powerfully on YouTube & Demand Gen networks—even though Google calls it a Custom Segment rather than Keyword Placement.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Custom Intent',
        dialogTitle: 'Custom Search-Intent Audience for YouTube Campaign',
        outputBadge: 'Highest Cold ROAS',
        gridHeaders: ['Seed Google Query', 'Window', 'Intent Match', 'YouTube Ad Hook Paired'],
        gridRows: [
          ['how to run google ads', 'Recent Searcher', 'High Learning Intent', '"Stop guessing Google Ads..."'],
          ['excel data analytics course', 'Recent Searcher', 'Career Upskilling', '"Want Excel mastery in 4 weeks?"'],
          ['capcut editing tutorial', 'Recent Searcher', 'Creator Intent', '"Learn pro CapCut cuts & captions"'],
        ],
        caption: 'Figure 4.7: Harvesting live Google Search queries to fuel YouTube targeting.',
      },
    }),
    makeGadsSlide({
      code: '4.8',
      title: 'YouTube Targeting #2: Competitor Channel Placements, Videos & Topics',
      body: [
        'Want your ad to play directly before specific competitor tutorials, viral niche videos, or industry podcasts? Use **Content Targeting -> Placements** (specific Channels or individual YouTube Video URLs).',
        'For example, placing a CapCut Course ad before popular free smartphone-filming tutorials captures viewers actively eager to upgrade their editing skills.',
      ],
      bullets: [
        'Curate 30–100 active monetized niche videos/channels (too few = low daily delivery!).',
        'Verify placements accept ads (many educational kids channels or unmonetized clips don\'t run In-Stream).',
        'Important Warning: Exclude **TV Screens** if targeting direct link clicks (people don\'t tap links easily on smart TVs!).',
      ],
      notes: 'On direct-response YouTube Action campaigns, go to **Devices** and uncheck **TV Screens** (`-100%` or unchecked) when launching on tight budgets—TV viewers rarely scan QR codes compared to mobile/desktop clicks!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Placements',
        dialogTitle: 'Curated YouTube Channel & Video Placement List',
        outputBadge: 'TV Screens Disabled',
        gridHeaders: ['Target Channel / Video', 'Topic Match', 'Est. Daily Impr.', 'Action'],
        gridRows: [
          ['Tech Creator Tutorials (Playlist)', 'Filmmaking & Mobile Edit', '18,500', 'Show CapCut Course Ad'],
          ['Small Business Marketing Hub', 'Digital Growth', '12,200', 'Show Google Ads Ad'],
          ['Smart TV Living Room Inventory', 'Zero direct click path', '—', 'EXCLUDE Device: TV Screens'],
        ],
        caption: 'Figure 4.8: Placement targeting paired with TV-screen exclusion for clicks.',
      },
    }),
    makeGadsSlide({
      code: '4.9',
      title: 'YouTube Targeting #3: In-Market, Life Events & Detailed Demographics',
      body: [
        'Google categorizes active shoppers into **In-Market Audiences** (e.g., *Post-Secondary Education*, *Business Productivity Software*, *Digital Marketing Services*) and **Life Events** (*Starting a Business*, *Graduating Soon*, *Moving*).',
        'Combine In-Market layers with **Age & Household Income** brackets cleanly inside Ad Groups so budget aligns with buyer purchasing power.',
      ],
      bullets: [
        'Wait before blocking "Unknown" age/gender: ~25% of legitimate mobile users fall into "Unknown" when signed out!',
        'Test Affinity (broad hobbies) cautiously; favor In-Market & Custom Intent for direct sales.',
        'Keep 1 clean Audience Strategy per Ad Group so you know which pool converted.',
      ],
      notes: 'Never exclude "Unknown" demographics by default! Many privacy-conscious high-income iOS and desktop users show as "Unknown" and convert wonderfully.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Demographics',
        dialogTitle: 'Audience Performance Breakdown (30 Days)',
        outputBadge: 'Keep "Unknown" Active',
        gridHeaders: ['Segment', 'Views', 'Clicks', 'Conv.', 'CPA'],
        gridRows: [
          ['In-Market: Business Software', '24,100', '412', '34', '$9.80'],
          ['Custom Intent: Google Ads', '18,900', '388', '41', '$8.10'],
          ['Demographics: Unknown Age', '9,400', '165', '15', '$10.40'],
        ],
        caption: 'Figure 4.9: Benchmarking cold audience tiers side-by-side.',
      },
    }),
    makeGadsSlide({
      code: '4.10',
      title: 'YouTube Shorts Ads (9:16 Vertical): Native Hooks, Safe Zones & Sound',
      body: [
        '**YouTube Shorts** delivers massive vertical (`1080×1920`) inventory where users swipe full-screen on mobile. Repurposing a tiny letterboxed 16:9 horizontal video into Shorts looks sloppy and gets instant swipes.',
        'Edit dedicated **9:16 Shorts Ads** (using **CapCut**—covered in Course 09!) keeping text & captions strictly inside the **Safe Zone** so YouTube\'s Like/Comment buttons and bottom CTA bar never cover your words.',
      ],
      bullets: [
        'Duration Sweet Spot: 15 to 45 seconds crisp pacing.',
        'Native UGC Look: Talking-head + kinetic captions outperforms polished TV commercials on Shorts!',
        'Safe Zone Rule: Leave bottom 22% and right 15% completely clear of vital headlines.',
      ],
      notes: 'Here is where **Course 08 (Google/YouTube Ads)** and **Course 09 (CapCut Video Editing)** combine into an unstoppable skill stack: you shoot/edit thumb-stopping Shorts in CapCut, then scale them profitably in Google Ads!',
      visual: {
        kind: 'capcut-captions',
        ribbonTab: 'Shorts 9:16',
        captionPreview: {
          line: 'STOP BURNING',
          highlightWord: 'AD BUDGET',
          styleTag: 'YouTube Shorts 9:16 Safe Zone Blueprint',
          ratio: '9:16',
        },
        dialogFields: [
          { label: 'Aspect Ratio', value: '9:16 (1080×1920)', checked: true },
          { label: 'Bottom CTA Clearance', value: 'Keep bottom 22% clear', checked: true },
          { label: 'Caption Style', value: 'Bold Center-Safe Kinetic', checked: true },
        ],
        caption: 'Figure 4.10: Designing Shorts Ads inside YouTube mobile UI safe zones.',
      },
    }),
    makeGadsSlide({
      code: '4.11',
      title: 'YouTube Remarketing Engine: Harvesting Channel & Site Visitors',
      body: [
        'Every time someone watches your organic YouTube videos, visits your website, or views at least 10 seconds of a prior video ad, you can follow up with warm **Testimonial & Objection-Busting Video Ads**.',
        'Because warm retargeting pools convert **2× to 4× higher**, run 10%–20% of total budget exclusively on warm Remarketing.',
      ],
      bullets: [
        'Segment 1: Visited Checkout/Enroll page in past 14 days (didn\'t buy) -> Show FAQ / Risk-Reversal Ad.',
        'Segment 2: Watched any YouTube channel video in past 60 days -> Show Student Success Case Study.',
        'Frequency Cap: Limit retargeting impressions to max **3 views per week** so you never annoy prospects!',
      ],
      notes: 'Always set a **Frequency Cap** on warm Display & YouTube retargeting (e.g., 3 impressions per user every 7 days) so small audiences don\'t get hammered 20 times a day.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Retargeting',
        flowNodes: [
          { step: 'COLD TOUCH', title: '60s Problem/Solution Ad', detail: 'Filters out wrong traffic; builds warm viewer pool.' },
          { step: 'WARM TOUCH', title: '14-Day Site Visitors', detail: 'Shows student results + FAQ walkthrough (Capped 3/wk).' },
          { step: 'CLOSER', title: 'Deadline / Bonus Offer', detail: 'Prompts final checkout or WhatsApp admission chat.' },
        ],
        caption: 'Figure 4.11: Three-step YouTube remarketing sequence.',
      },
    }),
    makeGadsSlide({
      code: '4.12',
      title: 'Video Analytics Masterclass: View Rate, Earned Actions & Quartile Drop-Off',
      body: [
        'Inside the **Videos** tab, analyze **View Rate** (`Views ÷ Impressions`), **Earned Subscribers**, and the four retention quartiles: **Video Played to 25%, 50%, 75%, and 100%**.',
        'If Played to 25% drops below 30%, your **first 5-second hook** failed. If 25% is strong (45%+) yet CTR is weak (<0.8%), your **body proof or spoken CTA** failed.',
      ],
      bullets: [
        'Healthy Skippable View Rate Benchmark: 25%–40%.',
        'Healthy Direct-Response CTR Benchmark: 0.8%–2.0%+.',
        'Check "Video Played to 25%" first before recording a whole new video—often simply swapping the first 5 seconds fixes an entire ad!',
      ],
      notes: 'Creative Iteration Secret: Shoot 1 strong middle body script + **3 different 5-second openings (Hooks A, B, C)**! Swapping only the first 5 seconds takes 5 minutes in CapCut and produces 3 testable variations.',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'Quartile Audit',
        youtubeCard: {
          title: 'Diagnosing Creative Drop-Off via Retention Quartiles',
          channel: 'Creative Testing Framework',
          hookSecond: 'Hook A vs Hook B Test',
          ctaLabel: 'Fix First 5s',
          format: 'Retention Diagnostic',
          cpv: 'View Rate: 38.4%',
        },
        adMetrics: [
          { label: 'Played to 25%', value: '44.0%', delta: 'Strong Hook (>35%)' },
          { label: 'Played to 50%', value: '31.5%', delta: 'Steady pacing' },
          { label: 'Played to 75%', value: '22.0%', delta: 'Ready for CTA' },
          { label: 'Link CTR', value: '1.65%', delta: 'Above 1.0% goal' },
        ],
        caption: 'Figure 4.12: Using 25%/50%/75% quartile metrics to isolate hook vs body weaknesses.',
      },
    }),
    makeGadsSlide({
      code: '4.13',
      title: 'Brand Lift & Video Ad Sequencing (Hook -> Educate -> Offer)',
      body: [
        'With **Video Ad Sequencing**, YouTube automatically shows Video 1 (15s Hook) only once, then unlocks Video 2 (60s Deep Case Study) only to people who watched Video 1, finishing with Video 3 (Urgency Offer).',
        'Sequential storytelling prevents creative fatigue and builds multi-stage persuasion effortlessly.',
      ],
      bullets: [
        'Step 1 (Tease): Intriguing 15s problem/question video.',
        'Step 2 (Teach): 60s practical tutorial or student transformation story.',
        'Step 3 (Offer): Direct 30s enrollment bonus + clear CTA.',
      ],
      notes: 'Video Ad Sequencing requires slightly higher daily budgets ($30+/day) so enough Step 1 viewers accumulate to feed Step 2 and Step 3 smoothly.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Ad Sequence',
        flowNodes: [
          { step: 'VIDEO 1', title: '15s Intrigue Hook', detail: 'Introduces core problem quickly to build curious viewers.' },
          { step: 'VIDEO 2', title: '60s Case Study', detail: 'Shown strictly to Video 1 viewers -> proves method works.' },
          { step: 'VIDEO 3', title: '30s Direct Offer', detail: 'Closes warm prospects straight into checkout.' },
        ],
        caption: 'Figure 4.13: Automated 3-video sequence inside YouTube Ads.',
      },
    }),
    makeGadsSlide({
      code: '4.14',
      title: 'Demand Gen Campaigns: Unifying YouTube, Shorts, Discover & Gmail',
      body: [
        '**Demand Gen** evolved from Discovery Campaigns into Google\'s premier social-style visual powerhouse—placing swipeable carousels, static posters, and vertical Shorts across **YouTube Home/Shorts**, **Google Discover**, and **Gmail Promotions**.',
        'Unlike Search, Demand Gen includes **Lookalike Segments** built straight from your Customer Match buyer lists or converters!',
      ],
      bullets: [
        'Lookalike Tiers: Test **Narrow (2.5%)** for strict buyer similarity or **Balanced (5%)** for scale.',
        'Channel Controls: You can now choose exactly which channels (e.g., YouTube Shorts Only vs All) each Demand Gen Ad Group targets!',
        'Pair 3–5 aspect ratios (`16:9`, `1:1`, `9:16`) so creative fills every placement crisply.',
      ],
      notes: 'Think of Demand Gen as Google\'s answer to Meta/Instagram Ads—complete with Lookalike Audiences and visual video/image carousels powered by Google user behavior!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Demand Gen',
        dialogTitle: 'Demand Gen · Channels & Lookalike Segment Control',
        outputBadge: '2.5% Lookalike Active',
        adMetrics: [
          { label: 'YouTube Shorts', value: 'Enabled', delta: '9:16 native edit' },
          { label: 'YouTube In-Feed', value: 'Enabled', delta: '16:9 thumbnail + hook' },
          { label: 'Discover & Gmail', value: 'Enabled', delta: '1:1 + 1.91:1 visual' },
          { label: 'Lookalike Tier', value: 'Narrow 2.5%', delta: 'Seeded w/ 500 buyers' },
        ],
        caption: 'Figure 4.14: Multi-feed visual delivery with Lookalike targeting in Demand Gen.',
      },
    }),
    makeGadsSlide({
      code: '4.15',
      title: 'Sitelinks, Product Feeds & Lead Forms Inside YouTube Video Ads',
      body: [
        'Modern YouTube Action campaigns aren\'t limited to one tiny blue button! Attach **4 Sitelink Assets** (appearing below mobile video ads) OR connect your **Merchant Center Shopping Feed** so swipeable product cards slide out directly underneath your video!',
        'You can also attach **Lead Form Assets** so mobile viewers submit Name & Phone without leaving YouTube.',
      ],
      bullets: [
        'Product Feed on YouTube: Huge ROAS booster for apparel, gadgets, and cosmetics brands.',
        'Video Sitelinks: Route undecided viewers directly to "Course Pricing" or "Free Demo".',
        'Keep Primary CTA button short & punchy (10 chars max: "Learn more", "Enroll now", "Get quote").',
      ],
      notes: 'Adding Sitelinks underneath mobile YouTube Action ads lets users browse your exact course modules while watching your instructor demo!',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'Video Assets',
        youtubeCard: {
          title: 'Interactive Sitelinks & Shopping Product Cards Under Video',
          channel: 'Intech Academy · Mobile Watch View',
          hookSecond: 'SITELINKS ACTIVE',
          ctaLabel: 'Enroll Now',
          format: 'In-Stream + 4 Sitelinks',
          cpv: 'CTR Lift: +29%',
        },
        adMetrics: [
          { label: 'Primary CTA', value: 'Enroll Now', delta: '10-char limit fit' },
          { label: 'Long Headline', value: '90 chars', delta: 'Value proposition' },
          { label: 'Sitelinks', value: '4 Active', delta: 'Below video player' },
        ],
        caption: 'Figure 4.15: Enhancing mobile YouTube watch pages with clickable Sitelinks.',
      },
    }),
    makeGadsSlide({
      code: '4.16',
      title: 'Placement Exclusions: Stopping Kids Channels & Junk App Spend',
      body: [
        'Even on tightly targeted Video campaigns, automated placement expansion can accidentally deliver ads onto nursery-rhyme kids channels (parents handing phones to toddlers!) or foreign-language music mixes.',
        'Inspect **Content -> Where ads showed** weekly and exclude off-brand channels or blanket-exclude `Kids & Family` content categories on adult/B2B offers.',
      ],
      bullets: [
        'Content Suitability (`Tools -> Content Suitability`): Set Inventory Type to Standard or Limited; exclude Sensitive categories.',
        'Check "Where ads showed" -> Sort by Cost -> Exclude irrelevant cartoon/gaming channels.',
        'Disable Display Expansion inside Video Campaigns targeting conversions unless retargeting.',
      ],
      notes: 'Kids clicking Skip or accidentally tapping ads on their mom\'s tablet can quietly drain 20% of beginner YouTube budgets. Always audit "Where ads showed"!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Brand Safety',
        dialogTitle: 'YouTube "Where Ads Showed" Placement Audit',
        outputBadge: 'Kids Channels Blocked',
        gridHeaders: ['Placement Name', 'Category', 'Views', 'Action'],
        gridRows: [
          ['Nursery Rhymes 24/7 Live', 'Kids / Toddlers', '4,120', 'EXCLUDE Channel Now'],
          ['Excel & Finance Tutorials', 'B2B / Education', '2,890', 'KEEP (12 Conversions)'],
          ['African Tech Founders Pod', 'Business / Career', '1,740', 'KEEP (8 Conversions)'],
        ],
        caption: 'Figure 4.16: Removing accidental kid/entertainment inventory from B2B YouTube spend.',
      },
    }),
    makeGadsSlide({
      code: '4.17',
      title: 'Measuring View-Through Conversions & Assisted Search Impact',
      body: [
        'Many YouTube viewers will **never click your video link directly**—instead, they finish watching, open a fresh browser tab two hours later, and type your brand name into Google Search!',
        'Measure true YouTube impact using **View-Through Conversions (VTC)**, **Engaged-View Conversions (EVC)** (watched >= 10s then converted within 3 days), and rising Brand Search volume.',
      ],
      bullets: [
        'Engaged-View Conversion (EVC): Google counts a conversion if viewer watches >=10s (without skipping) and converts later.',
        'View-Through Conversion: Add this column in Dashboard to quantify passive recall impact.',
        'Watch Brand Search Impressions: When YouTube scales up, Branded Search clicks rise automatically!',
      ],
      notes: 'Enable **"Engaged-View"** and **"View-Through Conversions"** columns whenever presenting YouTube results to clients—otherwise YouTube gets unfairly under-credited compared to last-click Search.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Video Attribution',
        dialogTitle: 'True Full-Funnel YouTube Attribution Columns',
        outputBadge: 'EVCs + Assisted Lift',
        adMetrics: [
          { label: 'Direct Click Conv.', value: '38', delta: 'Clicked CTA button' },
          { label: 'Engaged-View Conv.', value: '27', delta: 'Watched >=10s -> bought' },
          { label: 'View-Through Conv.', value: '19', delta: 'Impression recall' },
          { label: 'Brand Search Lift', value: '+44%', delta: 'Organic/Brand echo' },
        ],
        caption: 'Figure 4.17: Capturing click, engaged-view, and search-lift value from YouTube.',
      },
    }),
    makeGadsSlide({
      code: '4.18',
      title: 'Audio & Visual Checklist for DIY YouTube Ads (Smartphone + CapCut)',
      body: [
        'You do NOT need a $5,000 cinema camera to shoot profitable YouTube Ads. In fact, raw authentic **smartphone talking-head + crisp screen recording** often outperforms over-polished studio commercials!',
        'Invest 90% of effort into two pillars: **Crystal-clear Voice Audio** (clip-on mic + noise reduction) and **Fast Visual B-Roll / Screen Proof** every 3 seconds.',
      ],
      bullets: [
        'Lighting: Sit facing a bright window or soft LED key light (never sit with a bright window behind you!).',
        'Audio: Record close to phone or use a ₦15k lavalier mic; level voice clearly over soft background music (-20 dB).',
        'Text Hook Banner: Add bold legible top caption summarizing the promise even if muted!',
      ],
      notes: 'Up to 35% of mobile YouTube Feeds & Shorts start muted—add crisp kinetic subtitles in CapCut so silent scrollers still read your entire 5-second hook!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Production Sync',
        dialogTitle: 'High-Converting YouTube Ad Edit Recipe (In CapCut)',
        outputBadge: 'Ready for Ads Export',
        ribbonButtons: ['Cut Silences', 'B-Roll Screen Proof', 'Auto Captions', 'Duck Music -20dB'],
        timelineTracks: [
          { track: 'V2', label: 'Screen Proof', tone: 'blue', segments: [{ text: 'Live Dashboard / Product Demo', widthPct: 55 }] },
          { track: 'V1', label: 'A-Roll Founder', tone: 'emerald', segments: [{ text: '0–5s Hook', widthPct: 22 }, { text: 'Story', widthPct: 48 }, { text: 'CTA', widthPct: 30 }] },
          { track: 'T1', label: 'Kinetic Captions', tone: 'amber', segments: [{ text: 'Readable on Mute', widthPct: 95 }] },
          { track: 'A1', label: 'Clean Vocal Mix', tone: 'slate', segments: [{ text: 'Voice -14 LUFS + Music -20dB', widthPct: 100 }] },
        ],
        caption: 'Figure 4.18: Combining CapCut A-Roll, B-Roll proof, captions, and audio ducking for YouTube Ads.',
      },
    }),
    makeGadsSlide({
      code: '4.19',
      title: 'Creative Fatigue & Testing Matrix: Testing 3 Hooks at a Time',
      body: [
        'Over 4–8 weeks, small audiences get tired of seeing the exact same opening frame—causing CTR to dip and CPA to drift upward (**Creative Fatigue**).',
        'Keep winning body proof intact and test **3 fresh Hooks (`Hook 1`, `Hook 2`, `Hook 3`)** against **2 Audience Pools** inside cleanly named Ad Groups.',
      ],
      bullets: [
        'Naming Convention: `YT_Action_CustomIntent_HookA_Demo_60s`.',
        'Test Angle Variety: Question Hook vs Contrarian Myth-Bust vs Case-Study Result Hook.',
        'Monitor Frequency: When cold frequency exceeds 3.5–4.0 per 30 days, rotate fresh hooks.',
      ],
      notes: 'A clean creative naming convention (`Audience_CreativeHook_Length`) saves hours later when analyzing Looker Studio creative leaderboards.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Creative Matrix',
        dialogTitle: '3-Hook Testing Matrix Results (14 Days)',
        outputBadge: 'Hook B Wins (-34% CPA)',
        gridHeaders: ['Video Variation', 'Opening Style', '25% Play Rate', 'Link CTR', 'CPA'],
        gridRows: [
          ['Hook A (Question)', '"Want to learn Google Ads?"', '28%', '0.82%', '$16.40'],
          ['Hook B (Myth Bust)', '"Stop boosting posts—watch this"', '46%', '1.78%', '$10.80'],
          ['Hook C (Case Study)', '"How Chidi cut CPA 40%..."', '41%', '1.52%', '$11.90'],
        ],
        caption: 'Figure 4.19: Isolating winning creative angles via disciplined naming.',
      },
    }),
    makeGadsSlide({
      code: '4.20',
      title: 'YouTube Ads for Course Creators, E-Commerce & Local Businesses',
      body: [
        'Adapt your video angle to your business model. **Course Creators** win with mini-lessons + curriculum walkthroughs; **E-Commerce** wins with unboxing, before/after demos, and UGC reviews; **Local Clinics/Offices** win with founder tours + patient trust.',
        'Keep Geo Fence tight (e.g., Lagos/Abuja radius) for physical services so view spend concentrates locally.',
      ],
      bullets: [
        'E-Commerce: Hook with problem + tactile product zoom in first 3s; attach GMC Product Feed.',
        'Coaching / EdTech: Teach 1 real micro-tip in 25 seconds so viewers feel immediate competence.',
        'Local Brick-and-Mortar: Show recognizable neighborhood street/office in seconds 0–4.',
      ],
      notes: 'Showing a recognizable local landmark or speaking directly to a city ("Business owners in Abuja...") skyrockets local YouTube View Rates.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Niche Angles',
        flowNodes: [
          { step: 'EDTECH / B2B', title: 'Mini-Tutorial + Proof', detail: 'Teach 1 fast trick -> offer complete 110-slide interactive track.' },
          { step: 'E-COMMERCE', title: 'Unboxing & Demo + GMC', detail: '3s tactile close-up -> swipeable shopping cards underneath.' },
          { step: 'LOCAL SERVICE', title: 'Founder Tour + Radius', detail: 'Verify location in seconds 0–4 -> drive WhatsApp/Call leads.' },
        ],
        caption: 'Figure 4.20: Tailoring YouTube creative structure to business vertical.',
      },
    }),
    makeGadsSlide({
      code: '4.21',
      title: 'YouTube Campaign Pre-Flight Checklist',
      body: [
        'Before switching a new YouTube campaign live, verify every silent leak point: Channel linked, Unlisted video plays cleanly, Conversion goal = Action (if seeking sales), TV Screens excluded (for link clicks), and Kids/Games filtered.',
        'Confirm both 16:9 horizontal and 9:16 vertical assets exist if running Demand Gen or multi-placement Video Action.',
      ],
      bullets: [
        'Verify Companion Banner (`300×60`) + Headline + Long Headline + clean Display URL.',
        'Apply Content Suitability exclusions & Kids channel exclusions.',
        'Set realistic launch daily budget (>= 2× Target CPA) so AI exits Learning cleanly.',
      ],
      notes: 'Double-check your **CTA Button Label** (`Enroll Now` / `Learn More`) and landing page mobile speed before submitting for video policy approval (usually takes 2–12 hours).',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'YT Pre-Flight',
        dialogTitle: 'YouTube Ads Launch Gate',
        outputBadge: 'Ready to Scale',
        adMetrics: [
          { label: 'Channel Link', value: 'Verified', delta: 'Viewer pools active' },
          { label: 'Aspect Coverage', value: '16:9 + 9:16', delta: 'In-Stream + Shorts' },
          { label: 'Devices', value: 'TV Excluded', delta: 'Click efficiency' },
          { label: 'Content Safety', value: 'Filtered', delta: 'Kids categories blocked' },
        ],
        caption: 'Figure 4.21: Final pre-flight safeguard before enabling YouTube spend.',
      },
    }),
    makeGadsSlide({
      code: '4.22',
      title: 'Module IV Review: Ready for Full-Funnel Scaling & Agency Mastery',
      body: [
        'You can now script, structure, target, and diagnose YouTube In-Stream, Shorts, and Demand Gen campaigns backed by Search-Intent Custom Segments and quartile retention analytics.',
        'Module V brings the entire Google Ads ecosystem together: **Performance Max (PMax), Campaign Optimization Routines, Troubleshooting, and Freelance/Agency Client Delivery**.',
      ],
      bullets: [
        'ABCD Hook framework built specifically for the critical 0–5s window.',
        'Custom Search-Intent Segments + Competitor Placements + Warm Remarketing.',
        'Creative testing via Hook variations tracked by 25%/50%/75% quartile metrics.',
      ],
      notes: 'Try building a full YouTube Skippable In-Stream + Shorts Campaign configuration inside the interactive **Google & YouTube Ads Studio** tab!',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'Module IV Done',
        youtubeCard: {
          title: 'Next: Performance Max, Full-Account Scaling & Agency Client Playbook',
          channel: 'Module V Preview',
          hookSecond: 'FULL FUNNEL SYNC',
          ctaLabel: 'Continue to Mod V',
          format: 'Search + YouTube + PMax',
          cpv: 'Ready to Scale',
        },
        caption: 'Figure 4.22: Bridging YouTube creative mastery into Performance Max & agency scaling.',
      },
    }),
  ],

  'course08-mod-5': [
    makeGadsSlide({
      code: '5.1',
      title: 'Understanding Performance Max (PMax): Strengths, Risks & Prerequisites',
      body: [
        '**Performance Max (PMax)** is Google\'s goal-based AI campaign running from a single budget across **all 7 channels simultaneously**: Search, YouTube, Display, Discover, Gmail, Shopping, and Maps.',
        'When fed clean conversion history and rich creative assets, PMax scales revenue impressively; launched too early without negative controls, it can burn cash on cheap Display spam or steal your Brand Search credit.',
      ],
      bullets: [
        'Prerequisite:Wait until account records >= 30 verified Primary conversions/month OR uses strict Shopping feeds.',
        'Protect Search First: Never run PMax without first launching dedicated Brand Defense + Core Exact Search!',
        'Supply ALL formats (Text, Images, AND custom YouTube videos)—otherwise Google auto-generates ugly robotic slideshow videos!',
      ],
      notes: 'Critical rule: If you omit a Video inside a PMax Asset Group, Google automatically stitches your images into an awkward bouncy slideshow ad on YouTube! Always upload at least one crisp 16:9 and 9:16 video.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'PMax Engine',
        flowNodes: [
          { step: 'INPUTS', title: 'Text + Images + Video + Feed', detail: 'Complete creative assets across 1:1, 1.91:1, 9:16 & 16:9 ratios.' },
          { step: 'SIGNALS', title: 'Search Themes + Buyer Lists', detail: 'Steers PMax AI toward high-intent pools on Day 1.' },
          { step: 'OUTPUT', title: '7-Channel Delivery', detail: 'Search, Shopping, YouTube, Maps, Gmail, Discover & Display.' },
        ],
        caption: 'Figure 5.1: How inputs and audience signals guide Performance Max delivery.',
      },
    }),
    makeGadsSlide({
      code: '5.2',
      title: 'Structuring PMax Asset Groups, Search Themes & Audience Signals',
      body: [
        'Inside Performance Max, **Asset Groups** replace traditional Ad Groups. Organize Asset Groups cleanly by **Product Category or Service Line** (e.g., *Asset Group 1: Excel Training*, *Asset Group 2: Video Editing*), each pointing to its dedicated URL.',
        'Attach **Search Themes** (up to 25 high-intent keyword concepts per group) + **Audience Signals** (past converters + Custom Search Segments) to accelerate Learning.',
      ],
      bullets: [
        'Search Themes act like directional hints—not strict keyword locks.',
        'Turn OFF "Final URL Expansion" initially unless your site only sells one clear catalog without blog/careers clutter!',
        'Review "Asset Group Performance" ratings monthly to swap Low-rated headlines/images.',
      ],
      notes: 'Leaving **Final URL Expansion** switched ON often sends paid ads straight to your `/blog`, `/about`, or `/terms` pages! Switch URL Expansion OFF (or use strict URL Exclusions) until core pages scale.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Asset Groups',
        dialogTitle: 'PMax Asset Group Architecture & Safeguards',
        outputBadge: 'URL Expansion: OFF',
        gridHeaders: ['Asset Group', 'Target URL', 'Search Themes', 'Uploaded Video'],
        gridRows: [
          ['AG_Excel_Mastery', '/courses/excel', 'excel course, xlookup, pivot', 'Yes (16:9 + 9:16)'],
          ['AG_GoogleAds', '/courses/google-ads', 'google ads, youtube ads course', 'Yes (16:9 + 9:16)'],
          ['AG_CapCut_Video', '/courses/video-edit', 'capcut training, video editing', 'Yes (16:9 + 9:16)'],
        ],
        caption: 'Figure 5.2: Organizing themed PMax Asset Groups with custom videos.',
      },
    }),
    makeGadsSlide({
      code: '5.3',
      title: 'Protecting PMax: Brand Exclusions & Account-Level Negatives',
      body: [
        'Without guardrails, PMax loves buying ultra-cheap clicks on your own company name (claiming easy credit for people who already knew you) AND chasing junk mobile apps.',
        'Apply **Account-Level Negative Keywords** (`Account Settings -> Negative Keywords`) plus **PMax Brand Exclusions** (`Campaign Settings -> Brand Exclusions`) so PMax is forced to hunt true **new customers**!',
      ],
      bullets: [
        'New Customer Acquisition Goal: Tell PMax to bid +20% higher ONLY for first-time buyers (suppressing repeat brand clicks).',
        'Brand Exclusion List: Keeps Brand Search clean inside its own dedicated Search campaign.',
        'Channel Check: Use PMax Insights -> Search Terms Insights to watch query drift.',
      ],
      notes: 'If you run Lead Gen PMax, watch closely for spam form submissions from Display placements! Enabling **reCAPTCHA / honeypot validation** on forms + Enhanced Conversions protects lead quality.',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'PMax Guards',
        dialogTitle: 'PMax Safety Controls Against Inflated Metrics',
        outputBadge: 'True New Customers',
        gridHeaders: ['Guardrail Tool', 'Where Configured', 'What It Prevents'],
        gridRows: [
          ['Brand Exclusion List', 'PMax Campaign Settings', 'Stops PMax stealing easy Brand Search credit'],
          ['Account-Level Negatives', 'Account Settings', 'Blocks "free", "jobs", "login" across PMax & Search'],
          ['URL Expansion OFF', 'PMax Asset Creation', 'Stops traffic landing on /blog or /privacy-policy'],
        ],
        caption: 'Figure 5.3: Three essential safeguards before running Performance Max.',
      },
    }),
    makeGadsSlide({
      code: '5.4',
      title: 'The Weekly 30-Minute Google Ads Optimization Routine',
      body: [
        'Great ad managers don\'t pull random levers daily—they follow a disciplined weekly rhythm that catches waste early while letting winning algorithms compound.',
        'Split checks cleanly across **Monday Health**, **Wednesday Search Terms & Placements**, and **Friday Creative & Budget Review**.',
      ],
      bullets: [
        'Check 1 (Safety): Billing balance, Ad Disapprovals, Spend pacing, and Broken URLs (404 check).',
        'Check 2 (Waste Removal): Audit Search Terms (Search) & "Where Ads Showed" (YouTube/PMax) -> add Negatives.',
        'Check 3 (Growth): Promote Exact winners, replace Low-rated RSA/Video assets, scale +20% on ROAS winners.',
      ],
      notes: 'Never change bids, budgets, keywords, AND landing pages all on the same afternoon—if CPA changes tomorrow, you won\'t know which edit helped or hurt!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Weekly Rhythm',
        flowNodes: [
          { step: 'MONDAY (10m)', title: 'Health, Policy & Pacing', detail: 'Confirm tracking fires, cards valid, zero disapproved ads.' },
          { step: 'WEDNESDAY (10m)', title: 'Search Terms & Placements', detail: 'Block junk queries and kids/app placements; mine Exact keywords.' },
          { step: 'FRIDAY (10m)', title: 'Bids, Budget & Creative', detail: 'Check Impression Share, scale +20% winners, plan next hook test.' },
        ],
        caption: 'Figure 5.4: Disciplined 30-minute weekly management checklist.',
      },
    }),
    makeGadsSlide({
      code: '5.5',
      title: 'The Monthly Deep-Dive Audit: Devices, Geo, Hours & Landing CRO',
      body: [
        'Zoom out once every 30 days to inspect structural patterns invisible in 7-day snapshots: **Device Splits**, **State/City ROAS**, **Age Brackets**, and **Landing Page Conversion Rates**.',
        'Often shifting just 15% of budget out of an underperforming city or mobile OS lifts blended account ROAS cleanly without adding spend.',
      ],
      bullets: [
        'Locations Report -> Compare City CPA (e.g., Lagos vs Abuja vs Port Harcourt).',
        'Devices Report -> Check if Mobile CVR lags Desktop badly (signals mobile UX bugs!).',
        'Keyword Pruning -> Pause keywords with >3× Target CPA and 0 conversions over 60–90 days.',
      ],
      notes: 'If Desktop converts at 9% while Mobile converts at 1.5% for the exact same keywords, open your checkout page on a cheap Android phone immediately—there is likely a broken sticky footer blocking the Pay button!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Monthly Audit',
        dialogTitle: '30-Day Structural Segment Breakdown',
        outputBadge: 'Found Mobile UX Leak',
        gridHeaders: ['Segment', 'Spend', 'Conv.', 'CVR', 'CPA'],
        gridRows: [
          ['Desktop / Laptop', '$620', '74', '9.2%', '$8.38'],
          ['Mobile Phone', '$1,180', '51', '2.1%', '$23.14 (Inspect LP!)'],
          ['Tablet', '$50', '4', '6.0%', '$12.50'],
        ],
        caption: 'Figure 5.5: Spotting mobile landing page friction through Device CPA splits.',
      },
    }),
    makeGadsSlide({
      code: '5.6',
      title: 'Diagnosing High-Spend / Zero-Conversion Campaigns (Root-Cause Tree)',
      body: [
        'When a campaign spends budget with zero sales or leads, diagnose systematically along the 4-link funnel chain rather than panicking and rebuilding blindly.',
        'Check **1) Impressions**, **2) CTR**, **3) Search Terms / Placement Relevance**, and **4) Landing Page Conversion Rate & Pixel Firing**.',
      ],
      bullets: [
        'High Impressions + Low CTR (<2% Search / <0.5% YT) -> Weak Ad Copy or Weak 5s Hook.',
        'Good CTR + Garbage Search Terms -> Match Types too broad / missing Negatives.',
        'Clean Clicks + 0 Conversions -> Landing page slow, price mismatch, or broken GTM conversion tag!',
      ],
      notes: 'Every broken campaign fails at ONE specific link in that chain: `Impressions -> CTR -> Relevance -> Landing CVR -> Tracking`. Pinpoint which metric breaks first and fix that exact layer.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Troubleshooting',
        flowNodes: [
          { step: 'LOW CTR?', title: 'Fix Ad Copy / Hook', detail: 'Rewrite 4-bucket RSA headlines or re-cut YouTube first 5 seconds.' },
          { step: 'JUNK CLICKS?', title: 'Fix Keywords / Placements', detail: 'Tighten to Exact/Phrase, add Negatives, switch Presence Only.' },
          { step: 'HIGH CLICKS, 0 SALE?', title: 'Fix Page & Tag Test', detail: 'Test checkout live on mobile, verify GTM fires & price matches.' },
        ],
        caption: 'Figure 5.6: Funnel diagnostic tree isolating exact root causes.',
      },
    }),
    makeGadsSlide({
      code: '5.7',
      title: 'Troubleshooting "Campaign Eligible (Learning)" & Low Search Volume',
      body: [
        'Notice **"Limited by Budget"** vs **"Bid Strategy Learning"** vs **"Low Search Volume"**? Do not obey every automated recommendation blindly—Google\'s automated "Recommendations" tab often suggests enabling Broad Match and raising budgets aggressively.',
        'Examine Recommendations with healthy skepticism (`Dismiss` off-strategy tips so Optimization Score stays clean without hurting ROAS!).',
      ],
      bullets: [
        'Optimization Score Note: Dismissing irrelevant recommendations raises score just like applying them—never apply Broad Match or Auto-Apply blindly!',
        'Turn OFF "Auto-Apply Recommendations" in Account Settings to keep human strategic control.',
        'Low Search Volume Keywords: Consolidate overly hyper-specific 7-word queries into Phrase Match.',
      ],
      notes: 'Rule #1 for agency credibility: open **Recommendations -> Auto-Apply** on day one of taking over any client account and uncheck aggressive automated changes like "Add Broad Match keywords" or "Upgrade your bidding".',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Auto-Apply Guard',
        dialogTitle: 'Auto-Apply Recommendations -> Safe Human Control',
        outputBadge: 'Auto-Broad Disabled',
        adMetrics: [
          { label: 'Remove Redundant KW', value: 'Review Manually', delta: 'Case-by-case' },
          { label: 'Add Broad Match', value: 'UNCHECKED', delta: 'Prevents query bloat' },
          { label: 'Auto Bidding Shifts', value: 'UNCHECKED', delta: 'Human decision only' },
          { label: 'Optimization Score', value: '91%', delta: 'Clean dismissals' },
        ],
        caption: 'Figure 5.7: Disabling risky auto-apply toggles while maintaining clean account hygiene.',
      },
    }),
    makeGadsSlide({
      code: '5.8',
      title: 'Google Ads Editor: Bulk Desktop Editing at 10× Speed',
      body: [
        'Clicking around web forms to build 20 Ad Groups or update 500 URLs wastes hours. Download free **Google Ads Editor** (Windows/Mac) to bulk-create campaigns offline, Find-and-Replace ad copy, copy negative lists across 10 campaigns, and audit errors before posting live.',
        'Just remember the golden sequence: **Get Recent Changes -> Edit -> Check Changes -> Post**.',
      ],
      bullets: [
        'CSV Import ("Make multiple changes"): Build entire campaign sheets in Excel (Course 06!) and paste straight into Google Ads Editor.',
        'Offline Safety Net: Review yellow/red policy warnings locally before pushing edits to live spend.',
        'Instant Clone: Duplicate entire regional structures across Lagos -> Abuja -> Ghana in 60 seconds.',
      ],
      notes: 'Pairing Microsoft Excel (Course 06) with Google Ads Editor turns a 4-hour web UI build into a clean 15-minute CSV import!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Ads Editor',
        flowNodes: [
          { step: '1. DOWNLOAD', title: 'Get Recent Changes', detail: 'Sync latest live campaigns locally into Google Ads Editor.' },
          { step: '2. BULK EDIT', title: 'Paste From Excel / CSV', detail: 'Create dozens of Ad Groups, RSAs & Negatives offline cleanly.' },
          { step: '3. POST LIVE', title: 'Validate & Publish', detail: 'Resolve local character/URL alerts, then push updates live.' },
        ],
        caption: 'Figure 5.8: Bulk agency production workflow via Google Ads Editor.',
      },
    }),
    makeGadsSlide({
      code: '5.9',
      title: 'Budget Pacing, Seasonal Spikes & Promo Calendar Planning',
      body: [
        'Google Ads can spend **up to 2× your Daily Budget** on high-traffic days while guaranteeing you never pay more than **Daily Budget × 30.4** across a full billing month.',
        'Track mid-month pacing (`Monthly Target ÷ 30.4`) and prepare Black Friday / Back-to-School **Seasonality Adjustments** when conversion rates spike for 1–7 days.',
      ],
      bullets: [
        'Monthly Cap Formula: $30/day budget = Max $912/month (never exceeds 30.4× rule!).',
        'Short Promo Rule: Avoid pausing/restarting campaigns constantly; use Ad Schedules or clean Promo Ad variations.',
        'Seasonality Adjustment: Alerts Smart Bidding of temporary 3-day conversion rate surges (e.g., 2x flash sale).',
      ],
      notes: 'Clients often panic seeing $45 spent on a $30/day campaign on Tuesday! Explain the **2× daily flexibility / 30.4× monthly cap rule** upfront during onboarding.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Pacing Math',
        dialogTitle: '30.4-Day Monthly Budget Pacing Monitor',
        outputBadge: 'Protected Monthly Cap',
        adMetrics: [
          { label: 'Daily Budget Set', value: '$30.00', delta: 'Target anchor' },
          { label: 'Max Single Day', value: 'Up to $60.00', delta: '2x peak day allowance' },
          { label: 'Monthly Ceiling', value: '$912.00', delta: 'Strict 30.4x rule' },
          { label: 'Pacing Day 15', value: '$448.00', delta: '98% on track' },
        ],
        caption: 'Figure 5.9: Understanding Google Ads daily flexibility vs monthly spend cap.',
      },
    }),
    makeGadsSlide({
      code: '5.10',
      title: 'Multi-Channel Synergy: Search + YouTube + Meta + Email Loop',
      body: [
        'Winning brands never treat Google Search, YouTube, Instagram/Meta, or Email in silos. When a TikTok/Meta video goes viral, buyers immediately **Google your brand and product reviews**—and your Search + Brand campaigns harvest that demand cleanly!',
        'Conversely, YouTube retargeting follows up with Search clickers who bounced without buying.',
      ],
      bullets: [
        'Cross-Channel Retargeting: Use GA4 audiences to retarget Meta/IG traffic on Google Display & YouTube.',
        'Brand Defense During Virality: Raise Brand Search budget whenever running influencer or TV/Radio campaigns!',
        'Track Blended MER (Marketing Efficiency Ratio = Total Business Revenue ÷ Total Ad Spend across all platforms).',
      ],
      notes: 'Measuring **Blended MER** alongside platform ROAS protects business truth: when YouTube & Instagram push demand, Search & Direct revenue jump together!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Omnichannel',
        flowNodes: [
          { step: 'DISCOVERY', title: 'YouTube Shorts & Meta Reels', detail: 'Educates & sparks viral curiosity among new buyers.' },
          { step: 'HARVEST', title: 'Google Search & Brand Ads', detail: 'Captures buyers googling reviews, pricing & official site.' },
          { step: 'CLOSE', title: 'YouTube Retargeting + Email', detail: 'Addresses objections -> maximizes LTV & Blended MER.' },
        ],
        caption: 'Figure 5.10: Full-funnel omnichannel synergy boosting blended ROAS.',
      },
    }),
    makeGadsSlide({
      code: '5.11',
      title: 'Auditing an Existing Client Account in 15 Minutes (Interview & Sales Skill)',
      body: [
        'Whether interviewing for a Performance Marketing job or pitching a retainer client, performing a sharp **15-Minute Google Ads Audit** proves immediate expertise.',
        'Scan 6 high-impact leaks: Tracking accuracy, Location Options (`Presence`), Display inside Search, Search Terms waste, RSA Ad Strength, and Auto-Apply traps.',
      ],
      bullets: [
        'Leak #1: Double-counted or missing Primary Conversions.',
        'Leak #2: Search campaigns burning budget on Display Network or "Interest" abroad.',
        'Leak #3: Zero Negative Keywords & kids/app placements inside YouTube/PMax.',
        'Leak #4: Sending clicks to slow generic homepages instead of message-matched sections.',
      ],
      notes: 'Record a 5-minute personalized Loom/CapCut screen audit pointing out 3 real leaks inside a prospect\'s account—this closes freelance retainers faster than sending generic PDF proposals!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: '15-Min Audit',
        dialogTitle: '6-Point Client Account Audit Scorecard',
        outputBadge: 'Instant Pitch Value',
        gridHeaders: ['Audit Area', 'Common Broken State', 'Recommended Quick Fix'],
        gridRows: [
          ['Conversions', 'Button clicks marked Primary / Double-count', 'Isolate verified Purchase/Lead only'],
          ['Locations & Nets', 'Presence/Interest + Display ON in Search', 'Strict Presence Only + Display OFF'],
          ['Negatives & YT', 'No Negatives + TV/Kids active on YT', 'Apply Shared Negatives + Exclude TV/Kids'],
        ],
        caption: 'Figure 5.11: Instant value audit rubric for client pitches & job interviews.',
      },
    }),
    makeGadsSlide({
      code: '5.12',
      title: 'Pricing & Packaging Freelance / Agency Google & YouTube Ads Services',
      body: [
        'With Google & YouTube Ads skills, you can earn remotely servicing Nigerian, UK, US, and global businesses. Structure pricing cleanly around **Setup + Monthly Management Retainer** (never charge 100% hourly for strategy).',
        'Typical structures: Starter Local Setup, Monthly Retainer (Flat Fee or % of Spend with minimum floor), or Creative-Backed Growth Partner.',
      ],
      bullets: [
        'Onboarding Must-Haves: Always keep client ad account under client ownership via MCC link (never hold client data hostage!).',
        'Creative Upsell: Combine Course 08 + Course 09 to sell "Google/YouTube Management + 4 Monthly Edited CapCut Video Ads" at 2× higher retainers!',
        'Clear Boundaries: Define SLA reporting cadence, landing-page recommendations, and ad spend billing directly on client card.',
      ],
      notes: 'Offering **both** Media Buying (Google/YouTube Ads) AND Video Ad Editing (CapCut Shorts & In-Stream edits) makes you a rare full-stack growth asset clients hate to lose.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Agency Tiers',
        dialogTitle: 'Freelance & Agency Service Packaging Blueprint',
        outputBadge: 'Full-Stack Premium',
        adMetrics: [
          { label: 'Setup + Audit', value: 'One-Time', delta: 'GTM + GA4 + Search' },
          { label: 'Core Retainer', value: 'Monthly Flat', delta: 'Weekly optimization + Looker' },
          { label: 'Ads + Video Bundle', value: '2x Retainer', delta: 'Includes CapCut hooks' },
          { label: 'Ownership Rule', value: 'Client Card/MCC', delta: 'Transparent trust' },
        ],
        caption: 'Figure 5.12: Packaging media buying + video creative into premium retainers.',
      },
    }),
    makeGadsSlide({
      code: '5.13',
      title: 'Client Onboarding Checklist: Access, MCC Linking, Assets & KPIs',
      body: [
        'Smooth client onboarding prevents awkward launch delays. Send one structured **Onboarding Form** collecting their 10-digit Customer ID, GTM/GA4 Admin invite, YouTube Channel link, raw brand footage, and exact target CPA/margin numbers.',
        'Agree in writing on **90-Day Milestones**: Month 1 (Tracking + Search Baseline), Month 2 (Testing + YouTube/CRO), Month 3 (ROAS Scaling).',
      ],
      bullets: [
        'MCC Request: Enter client\'s 10-digit ID (`XXX-XXX-XXXX`) inside Manager Account -> Link.',
        'Verify Domain Ownership & Advertiser Identity Verification deadlines immediately.',
        'Collect 3 top objections from client sales calls to inspire YouTube & RSA copy!',
      ],
      notes: 'Asking "What are the 3 most common questions prospects ask right before buying?" gives you goldmine RSA headlines and YouTube script hooks in 5 minutes.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Onboarding',
        flowNodes: [
          { step: 'DAY 1', title: 'Link MCC, GA4 & GTM', detail: 'Secure proper Admin access without sharing raw passwords.' },
          { step: 'DAY 2–3', title: 'Verify Tracking & Offer', detail: 'Publish GTM conversion tags; confirm target CPA / unit economics.' },
          { step: 'DAY 4–7', title: 'Launch Clean Blueprint', detail: 'Enable Search + YouTube hooks; share Looker Studio live link.' },
        ],
        caption: 'Figure 5.13: Clean 7-day agency onboarding timeline.',
      },
    }),
    makeGadsSlide({
      code: '5.14',
      title: 'Google Ads Policy Appeals & Advertiser Verification Deep Dive',
      body: [
        'Every active advertiser globally must eventually complete **Google Advertiser Verification** (uploading Government ID or CAC Incorporation papers matching the Payments Profile). Missing the 30-day deadline pauses all campaigns until verified.',
        'If an ad triggers a policy warning like *"Destination Mismatch"* or *"Circumventing"*, inspect SSL certificates, redirect chains, and site security (zero hacked scripts) before filing a clean single appeal.',
      ],
      bullets: [
        'Verification Tip: Ensure Payment Profile Name matches CAC/ID document letter-for-letter.',
        'Website Hygiene: Ensure your landing page never uses deceptive redirects or broken links.',
        'If suspended: Gather domain registration proof, business docs, and bank statement before submitting ONE thorough appeal.',
      ],
      notes: 'Spamming 5 rapid angry appeals into Google Support delays manual review—fix every technical red flag completely first, then submit one calm, evidence-backed appeal.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Verification',
        dialogTitle: 'Advertiser Identity & Policy Shield Status',
        outputBadge: 'Compliant Account',
        adMetrics: [
          { label: 'Identity Check', value: 'Verified', delta: 'Matches billing profile' },
          { label: 'Business Ops', value: 'Verified', delta: 'Authorized agency link' },
          { label: 'SSL / Malware Scan', value: 'Clean', delta: 'HTTPS valid' },
          { label: 'Disapproved Ads', value: '0', delta: '100% policy clear' },
        ],
        caption: 'Figure 5.14: Completing Advertiser Verification cleanly prevents sudden ad pauses.',
      },
    }),
    makeGadsSlide({
      code: '5.15',
      title: 'Building High-Trust Portfolio Case Studies (Even From Starter Budgets)',
      body: [
        'Employers and clients hire proof over certificates alone. Document your **practice lab projects** and early campaigns inside clean **1-Page Case Studies**: **Starting Problem -> Strategy Built -> Tracking Setup -> Before/After Metrics**.',
        'Use anonymized Looker Studio screenshots showing CTR, CPA drop, and conversion volume growth.',
      ],
      bullets: [
        'Case Study Formula: Context -> Hypothesis -> Exact Execution -> Verified Result.',
        'Highlight waste removed (e.g., "Cut out-of-geo & kids placement waste by 31%").',
        'Link your verified Intech Digital Academy Certificate & Ads Lab badge on LinkedIn!',
      ],
      notes: 'Even on a small $150 starter campaign, showing how you cut CPA from $18 down to $7.50 through Search Terms cleanup + YouTube hooks proves sharp analytical skill.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Portfolio',
        flowNodes: [
          { step: 'PROBLEM', title: 'Baseline Challenge', detail: 'High $19 CPA, zero conversion tracking, Smart Campaign waste.' },
          { step: 'SOLUTION', title: 'Expert Rebuild', detail: 'GTM Enhanced Conv., STAG Search + ABCD YouTube hooks.' },
          { step: 'RESULT', title: 'Verified Outcome', detail: 'CPA cut to $8.40 (-56%), 3.8x ROAS tracked in Looker Studio.' },
        ],
        caption: 'Figure 5.15: Turning campaign metrics into compelling career case studies.',
      },
    }),
    makeGadsSlide({
      code: '5.16',
      title: 'Preparing for Official Google Ads Certifications (Search, Video, Measurement)',
      body: [
        'Everything inside Modules I–V aligns closely with Google\'s official **Skillshop Certifications** (**Google Ads Search**, **Google Ads Video**, **Google Ads Measurement**, and **AI-Powered Performance**).',
        'Combining Intech Digital Academy\'s practical walkthroughs + hands-on Ads Studio Projects prepares you comfortably for both client retainers and Skillshop exams.',
      ],
      bullets: [
        'Search Exam Focus: Ad Rank, Match Types, RSA Assets, Smart Bidding, Optimization Score.',
        'Video Exam Focus: ABCD framework, YouTube Formats (Action vs Views vs Bumper), Brand Lift.',
        'Measurement Exam Focus: Primary/Secondary goals, DDA attribution, Enhanced Conversions, GA4.',
      ],
      notes: 'Remember: Google Skillshop exams test Google\'s recommended best practices—while Intech Academy also teaches you the real-world safeguards (like turning off Auto-Apply and Display expansion in Search) that protect client cash!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Certifications',
        dialogTitle: 'Career Credential Alignment Map',
        outputBadge: 'Industry Aligned',
        adMetrics: [
          { label: 'Intech Cert.', value: '110+ Slides', delta: '500 Exam Questions' },
          { label: 'Ads Practice Lab', value: '12 + 4 Projects', delta: 'Hands-on blueprint' },
          { label: 'Search + Video', value: 'Covered 100%', delta: 'Skillshop aligned' },
          { label: 'Measurement/GTM', value: 'Covered 100%', delta: 'Agency standard' },
        ],
        caption: 'Figure 5.16: Curriculum alignment with real-world and industry certifications.',
      },
    }),
    makeGadsSlide({
      code: '5.17',
      title: 'AI Tools & Gemini Prompt Workflows for Ad Copy & Research (Without Slop)',
      body: [
        'AI speeds up brainstorming keyword themes, negative keyword lists, and YouTube script outlines by 5×—**but pasting generic AI clichés ("Unlock your potential in today\'s fast-paced world") kills CTR.**',
        'Feed AI specific customer reviews, target price, exact 30-character headline caps, and instruct it to write concrete, plain-spoken copy tailored to your market.',
      ],
      bullets: [
        'Great AI Use: "Generate 30 negative keyword ideas for an offline Lagos laptop repair shop."',
        'Great AI Use: "Write 5 distinct 5-second YouTube hooks calling out Excel beginners."',
        'Always human-edit character lengths, verify policy rules, and inject real proof numbers.',
      ],
      notes: 'Paste 10 real 5-star customer reviews into your prompt and tell the model to extract exact customer phrasing for your headlines—real customer words convert 2× better than marketing buzzwords!',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'AI Workflow',
        flowNodes: [
          { step: 'FEED REAL DATA', title: 'Reviews + Objections', detail: 'Paste real student/buyer quotes and strict 30ch/90ch limits.' },
          { step: 'DRAFT ANGLES', title: 'Hooks & Negatives', detail: 'Generate 15 headline buckets & 40 potential waste negatives.' },
          { step: 'HUMAN POLISH', title: 'Policy & Proof Edit', detail: 'Verify character count, strip clichés, add exact metrics.' },
        ],
        caption: 'Figure 5.17: High-signal AI copy workflow grounded in real customer quotes.',
      },
    }),
    makeGadsSlide({
      code: '5.18',
      title: 'Practice Project Preview #1: Local Business High-Intent Search Build',
      body: [
        'Inside the **Google & YouTube Ads Studio**, you will build **4 Complete Capstone Projects** plus 12 step-by-step guided challenges—just like writing live code challenges!',
        'Capstone 1 challenges you to architect a zero-waste Search campaign for a local service/academy: Expert settings, Presence Only, Exact/Phrase keywords, Negative exclusions, 30ch Headlines, and Sitelinks.',
      ],
      bullets: [
        'Validate Presence-Only geo targeting & Display disabled.',
        'Configure clean Negative keyword list blocking "free", "jobs", and "crack".',
        'Hit >= 8/10 projected Quality Score inside live campaign simulator.',
      ],
      notes: 'Switch right up to the **Google & YouTube Ads Lab** button above the lesson viewer whenever ready to test your configuration with instant automated checks!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Capstone 1',
        dialogTitle: 'Interactive Lab Capstone #1: Search Lead Machine',
        outputBadge: 'Auto-Graded Checks',
        adMetrics: [
          { label: 'Network Guard', value: 'Display OFF', delta: 'Check passed' },
          { label: 'Geo Fence', value: 'Presence Only', delta: 'Check passed' },
          { label: 'Projected QS', value: '9 / 10', delta: 'Message match' },
          { label: 'XP Reward', value: '+50 XP', delta: 'Verified project' },
        ],
        caption: 'Figure 5.18: Interactive Search Capstone preview inside the Google Ads Lab.',
      },
    }),
    makeGadsSlide({
      code: '5.19',
      title: 'Practice Project Preview #2: YouTube Skippable & Shorts Funnel',
      body: [
        'Capstone 2 tests your **YouTube Ads mastery**: pairing a 5-second pattern-interrupt Hook, Custom Search-Intent Segment, TV-screen exclusion, Skippable/Shorts format pairing, and CPV/CPA alignment.',
        'Watch live simulated **View Rate**, **Est. CPV**, and **Projected CPA** respond immediately as you refine every setting.',
      ],
      bullets: [
        'Configure Custom Intent Search keywords instead of broad vague interests.',
        'Set crisp 10-char CTA button + 5-second hook script.',
        'Apply Kids/App safety filters and measure projected Conversion Lift.',
      ],
      notes: 'Every lab stage persists locally and awards Academy XP onto your Student Profile leaderboard.',
      visual: {
        kind: 'gads-youtube',
        ribbonTab: 'Capstone 2',
        youtubeCard: {
          title: 'Interactive Lab Capstone #2: YouTube Demand & Conversion Funnel',
          channel: 'Live Simulator · Intech Ads Lab',
          hookSecond: '0:00 - 0:05 VERIFIED HOOK',
          ctaLabel: 'Run Checks',
          format: 'In-Stream + Shorts',
          cpv: 'Simulated ROAS: 3.9x',
        },
        caption: 'Figure 5.19: Live YouTube Ad simulator previewing hook strength and metrics.',
      },
    }),
    makeGadsSlide({
      code: '5.20',
      title: 'Practice Project Preview #3 & #4: Tracking/GTM & PMax Profit Scaling',
      body: [
        'Capstone 3 walks you through **Conversion Tracking & Enhanced Conversions** setup (Primary vs Secondary goals, GCLID Linker, SHA-256 hashing, and avoiding double-count inflation).',
        'Capstone 4 challenges you to **Rescue & Scale an Unprofitable Account**—diagnosing Search Lost IS, fixing PMax Brand Exclusions, blocking junk queries, and calculating 20% safe scaling.',
      ],
      bullets: [
        'Practice debugging broken tracking scenarios safely without risking real client money.',
        'Run instant automated rules checks seeing exact green pass / red fix feedback per requirement.',
        'Complete all 12 Guided Challenges + 4 Capstones to master end-to-end execution.',
      ],
      notes: 'Completing all challenges inside the Ads Studio cements every concept before taking your Set A and Set B graded module assessments.',
      visual: {
        kind: 'gads-flow',
        ribbonTab: 'Capstones 3–4',
        flowNodes: [
          { step: 'CAPSTONE 3', title: 'GTM & Tracking Repair', detail: 'Fix double-counting, configure Linker & Enhanced Conversions.' },
          { step: 'CAPSTONE 4', title: 'PMax & ROAS Rescue', detail: 'Audit leaked spend, isolate Brand, hit >= 3.5x simulated ROAS.' },
          { step: 'CERTIFICATE', title: '5 Modules + Lab Ready', detail: 'Pass module assessments (70%+) to unlock your official PDF certificate!' },
        ],
        caption: 'Figure 5.20: Progression across tracking and full-account rescue projects.',
      },
    }),
    makeGadsSlide({
      code: '5.21',
      title: '30-Day Post-Course Action Plan to Land First Results or Clients',
      body: [
        'Knowledge without action stays theoretical. Follow a tight **30-Day Execution Sprint** right after finishing this course: Week 1 build lab projects & tracking demos, Week 2 record 3 Loom audits, Week 3 launch a clean test campaign, Week 4 publish your case study.',
        'Pair Google Ads mastery with **Video Editing & CapCut Edit (Course 09)** so you can produce high-CTR YouTube & Shorts creatives yourself.',
      ],
      bullets: [
        'Week 1: Finish all 16 Ads Studio challenges & Set A/B assessments.',
        'Week 2: Set up a clean MCC account + practice GTM container on a test landing page.',
        'Week 3–4: Audit 5 real business SERPs, pitch 15-minute video audits, deliver clean reports.',
      ],
      notes: 'Keep a tidy folder of your practice Looker reports and campaign blueprints—hiring managers love seeing structured portfolios!',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: '30-Day Plan',
        dialogTitle: 'From Graduate to Confident Google & YouTube Ads Specialist',
        outputBadge: 'Portfolio Ready',
        adMetrics: [
          { label: 'Slides Completed', value: '110 / 110', delta: '5 full modules' },
          { label: 'Practice Projects', value: '12 + 4 Labs', delta: 'Interactive verification' },
          { label: 'Question Bank', value: '500 Qs', delta: 'Set A + Set B exams' },
          { label: 'Next Skill Pair', value: 'Course 09', delta: 'CapCut Video Ads' },
        ],
        caption: 'Figure 5.21: Complete Intech Google & YouTube Ads Mastery milestone summary.',
      },
    }),
    makeGadsSlide({
      code: '5.22',
      title: 'Course 08 Complete: Launch the Practice Lab & Earn Your Certificate',
      body: [
        'Congratulations on completing all **110 illustrated slides** across **Google & YouTube Ads Mastery**! You have mastered account architecture, Ad Rank & Quality Score, RSA copy & Assets, GTM/GA4/Enhanced Conversions, YouTube ABCD video funnels, and PMax scaling.',
        'Now open the **Google & YouTube Ads Lab** right above this workspace to pass all 4 Capstone Projects, then complete Set A & Set B tests (`>= 70%`) across all 5 modules to generate your formatted **PDF Certificate of Completion**!',
      ],
      bullets: [
        'Open "Google & YouTube Ads Lab" tab -> Complete 12 Challenges + 4 Capstone Projects.',
        'Complete Set A (50 Questions) & Set B (50 Questions) per module for +150 XP per pass.',
        'Download your verified Intech Digital Academy PDF Certificate from the Student Portal.',
      ],
      notes: 'Good luck! Every great media buyer started by respecting conversion tracking, protecting client budgets from waste, and testing creatives relentlessly.',
      visual: {
        kind: 'gads-dashboard',
        ribbonTab: 'Graduation',
        dialogTitle: 'Course 08 Mastery Achieved · Next Actions',
        outputBadge: '110 Illustrated Slides Done',
        ribbonButtons: ['Launch Ads Practice Lab', 'Take Module Set A Exam', 'Earn PDF Certificate'],
        adMetrics: [
          { label: 'Search Mastery', value: '100%', delta: 'Auction, RSA, Negatives' },
          { label: 'Tracking & GA4', value: '100%', delta: 'GTM + SHA256 Enhanced' },
          { label: 'YouTube & Shorts', value: '100%', delta: 'ABCD + CPV/CPA' },
          { label: 'PMax & Agency', value: '100%', delta: 'Scaling + Audits' },
        ],
        caption: 'Figure 5.22: Ready for the interactive Ads Practice Studio and final exams.',
      },
    }),
  ],
};
