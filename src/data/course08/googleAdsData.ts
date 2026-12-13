import type { CourseModuleData } from '../../types/academy';
import { GADS_MOD_1_SET_A, GADS_MOD_1_SET_B } from './module1Questions';
import { GADS_MOD_2_SET_A, GADS_MOD_2_SET_B } from './module2Questions';
import { GADS_MOD_3_SET_A, GADS_MOD_3_SET_B } from './module3Questions';
import { GADS_MOD_4_SET_A, GADS_MOD_4_SET_B } from './module4Questions';
import { GADS_MOD_5_SET_A, GADS_MOD_5_SET_B } from './module5Questions';
import { GOOGLE_ADS_MODULE_SLIDES } from './googleAdsSlides';

export const COURSE_08_INFO = {
  code: 'Best Seller · Google & YouTube Ads',
  title: 'Google Ads Mastery & YouTube Advertising (Beginner to Agency)',
  subtitle:
    'Complete 110-slide illustrated Google & YouTube Ads curriculum with Instructor Notes, interactive campaign practice projects, Search/RSA/Bidding, GTM/GA4 Enhanced Conversions, YouTube ABCD & Shorts funnels, PMax scaling, and 500 exam questions.',
  totalModules: 5,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 500,
};

export const COURSE_08_MODULES: CourseModuleData[] = [
  {
    id: 'course08-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'Google Ads Architecture, Auction Mechanics & Keyword Strategy',
    subtitle:
      'Expert Mode, MCC hierarchy, Ad Rank & Quality Score, Presence-Only geo fencing, Match Types (`[Exact]`, `"Phrase"`), STAGs & Negative Keyword lists.',
    learningObjectives: [
      'Configure clean 4-tier Expert Mode campaigns while avoiding Smart Mode, Display expansion, and Interest-based geo leaks.',
      'Calculate Actual CPC, Ad Rank, and Quality Score diagnostics (Expected CTR, Ad Relevance, Landing Page Experience).',
      'Research high-intent buyer keywords in Keyword Planner and structure Single-Theme Ad Groups (STAGs).',
      'Audit Search Terms and maintain Shared Negative Keyword Exclusion lists to eliminate wasted ad spend.',
    ],
    sections: GOOGLE_ADS_MODULE_SLIDES['course08-mod-1'],
    setA: GADS_MOD_1_SET_A,
    setB: GADS_MOD_1_SET_B,
  },
  {
    id: 'course08-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 2,
    title: 'Responsive Search Ads, Ad Assets, Landing CRO & Smart Bidding',
    subtitle:
      '4-bucket 30ch RSA copywriting, DKI & Location Insertion, Sitelinks/Callouts/Images, Landing Page message match, Max Clicks -> tCPA -> Target ROAS & Experiments.',
    learningObjectives: [
      'Write high-CTR 15-headline Responsive Search Ads across Query, Benefit, Proof, and Action CTA angles without over-pinning.',
      'Layer Sitelinks, Callouts, Structured Snippets, Call, Lead Form, and clean Image Assets to expand SERP visibility.',
      'Architect fast mobile-first landing pages (<2.5s LCP) with crisp hero message match and zero unnecessary form friction.',
      'Progress safely from capped Maximize Clicks -> Maximize Conversions -> Target CPA / Target ROAS using the 20% scaling rule.',
    ],
    sections: GOOGLE_ADS_MODULE_SLIDES['course08-mod-2'],
    setA: GADS_MOD_2_SET_A,
    setB: GADS_MOD_2_SET_B,
  },
  {
    id: 'course08-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 3,
    title: 'Conversion Tracking, GTM, GA4, Enhanced Conversions & Attribution',
    subtitle:
      'Primary vs Secondary goals, GTM Conversion Linker & Tag Assistant QA, SHA-256 Enhanced Conversions, Consent Mode v2, Offline CRM Imports, DDA & Looker Studio.',
    learningObjectives: [
      'Separate Primary bidding conversions from Secondary observations while eliminating double-counting and transaction duplication.',
      'Deploy Google Ads Conversion tags + Conversion Linker inside Google Tag Manager and verify hits in Tag Assistant Preview.',
      'Implement first-party SHA-256 Enhanced Conversions, GA4 bidirectional links, Call Conversions (>=60s), and Offline CRM Imports.',
      'Interpret Data-Driven Attribution paths, configure Observation vs Targeting audiences, and build executive Looker Studio scorecards.',
    ],
    sections: GOOGLE_ADS_MODULE_SLIDES['course08-mod-3'],
    setA: GADS_MOD_3_SET_A,
    setB: GADS_MOD_3_SET_B,
  },
  {
    id: 'course08-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 4,
    title: 'YouTube Ads Mastery: In-Stream, Shorts, ABCD Hooks & Demand Gen',
    subtitle:
      'Skippable In-Stream, Shorts 9:16 Safe Zones, ABCD 0–5s hooks, Custom Search-Intent targeting, Quartile retention diagnostics, Demand Gen Lookalikes & EVCs.',
    learningObjectives: [
      'Match YouTube formats (Skippable In-Stream, Shorts 9:16, In-Feed, Bumpers) and CPV vs Conversion Action bidding accurately.',
      'Script and structure high-retention 60-second video ads anchored by a 0–5s ABCD hook before the Skip button appears.',
      'Target high-converting Custom Search-Intent Segments, niche channel placements, and warm remarketing audiences while blocking TV Screens & kids inventory.',
      'Optimize creative retention via 25%/50%/75% quartile metrics, modular 3-Hook swaps, Demand Gen Lookalikes, and Engaged-View attribution.',
    ],
    sections: GOOGLE_ADS_MODULE_SLIDES['course08-mod-4'],
    setA: GADS_MOD_4_SET_A,
    setB: GADS_MOD_4_SET_B,
  },
  {
    id: 'course08-mod-5',
    romanNumeral: 'V',
    moduleNumber: 5,
    pageRef: 5,
    title: 'Performance Max, Optimization Routines, Ads Editor & Agency Scaling',
    subtitle:
      'PMax Asset Groups & Brand Exclusions, 30-min weekly optimization sprints, Funnel troubleshooting, Google Ads Editor bulk CSV workflows & Freelance/Agency retainers.',
    learningObjectives: [
      'Configure Performance Max Asset Groups with custom videos, Search Themes, Brand Exclusions, and Final URL safeguards.',
      'Execute disciplined weekly 30-minute optimization routines and 30-day device/geo/keyword efficiency audits.',
      'Troubleshoot broken funnels systematically, disable risky Auto-Apply defaults, and bulk-edit campaigns in Google Ads Editor.',
      'Audit existing client accounts in 15 minutes, pass Advertiser Verification, package high-value Ads + Video retainers, and deliver capstone projects.',
    ],
    sections: GOOGLE_ADS_MODULE_SLIDES['course08-mod-5'],
    setA: GADS_MOD_5_SET_A,
    setB: GADS_MOD_5_SET_B,
  },
];
