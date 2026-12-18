export type TrackScope = 'all' | 'web' | 'ai' | 'design' | 'cloud';

export type NavTab = 'home' | 'courses' | 'portal' | 'about' | 'admin';

export type SparkTopic =
  | 'Computer Basics'
  | 'Windows OS'
  | 'MS Word'
  | 'MS Excel'
  | 'Excel Analytics'
  | 'PowerPoint'
  | 'Cybersecurity'
  | 'HTML & CSS'
  | 'JavaScript & React'
  | 'AI & Video'
  | 'Google & YouTube Ads'
  | 'Video & CapCut Edit'
  | 'Digital Career';

export interface DailySpark {
  id: string;
  topic: SparkTopic;
  tipText: string;
  reference: string;
  commentary: string;
  codeSnippet?: string;
  isAiGenerated?: boolean;
}

export interface SavedSparkState {
  sparkId: string;
  topic: string;
  tipText: string;
  reference: string;
  commentary: string;
  saved: boolean;
  liked: boolean;
  note: string;
  updatedAt?: string;
}

export interface UserProfile {
  uid: string;
  username: string;
  displayName: string;
  email: string;
  completedDayNumbers: number[];
  currentStreak: number;
  bestStreak: number;
  totalModulesCompleted: number;
  xp: number;
  lessonsPerDay: number;
  trackScope: TrackScope;
  startModule: number;
  planStartDate: string;
  learningGoals: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PublicStreak {
  uid: string;
  username: string;
  displayName: string;
  currentStreak: number;
  bestStreak: number;
  totalModulesCompleted: number;
  xp: number;
  trackScope: TrackScope;
}

export interface AppConfig {
  announcement: string;
  whatsappUrl: string;
  cohortBannerTitle: string;
  cohortBannerSubtitle: string;
  activeLearnersBaseline: number;
}

export interface SiteVisitRecord {
  visitId: string;
  uid: string;
  path: string;
  visitedAt?: unknown;
}

export type TrafficEventType =
  | 'page_view'
  | 'course_open'
  | 'checkout_open'
  | 'inquiry_submit'
  | 'signup_complete';

export type TrafficChannel =
  | 'direct'
  | 'whatsapp'
  | 'google'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'x'
  | 'linkedin'
  | 'utm'
  | 'referral';

export type TrafficDevice = 'mobile' | 'tablet' | 'desktop';

export interface TrafficLogRecord {
  logId: string;
  visitorId: string;
  sessionId: string;
  dayKey: string;
  eventType: TrafficEventType;
  path: string;
  courseId: string;
  channel: TrafficChannel;
  utmSource: string;
  utmCampaign: string;
  device: TrafficDevice;
  isReturning: boolean;
  isAuthenticated: boolean;
  createdAt?: unknown;
}

export type CourseTestSetId = 'setA' | 'setB';

export interface ModuleQuizQuestion {
  id: string;
  sectionRef: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type SlideVisualKind =
  | 'excel-workspace'
  | 'excel-ribbon'
  | 'excel-grid'
  | 'excel-dialog'
  | 'excel-pivot'
  | 'excel-powerquery'
  | 'excel-chart'
  | 'excel-flow'
  | 'word-workspace'
  | 'word-ribbon'
  | 'word-page'
  | 'word-table'
  | 'word-dialog'
  | 'gads-dashboard'
  | 'gads-serp'
  | 'gads-keywords'
  | 'gads-youtube'
  | 'gads-flow'
  | 'capcut-workspace'
  | 'capcut-timeline'
  | 'capcut-captions'
  | 'capcut-color'
  | 'capcut-export'
  | 'web-code'
  | 'web-dom'
  | 'web-boxmodel'
  | 'web-flexgrid'
  | 'web-responsive'
  | 'web-cascade'
  | 'web-browser';

export interface SlideVisualSpec {
  kind: SlideVisualKind;
  caption: string;
  ribbonTab?: string;
  ribbonButtons?: string[];
  activeCell?: string;
  formulaBar?: string;
  gridHeaders?: string[];
  gridRows?: string[][];
  outputBadge?: string;
  dialogTitle?: string;
  dialogFields?: { label: string; value: string; checked?: boolean }[];
  calloutBadges?: { num: string; label: string; detail: string }[];
  docTitle?: string;
  docAlignment?: 'left' | 'center' | 'right' | 'justify';
  docLines?: string[];
  docLayoutNote?: string;
  chartBars?: { label: string; valuePct: number; valueText: string }[];
  pivotAreas?: { area: string; fields: string[] }[];
  querySteps?: string[];
  flowNodes?: { step: string; title: string; detail: string }[];
  adMetrics?: { label: string; value: string; delta?: string }[];
  serpHeadline?: string;
  serpDisplayUrl?: string;
  serpDescriptions?: string[];
  serpExtensions?: string[];
  youtubeCard?: {
    title: string;
    channel: string;
    hookSecond: string;
    ctaLabel: string;
    format: string;
    cpv: string;
  };
  timelineTracks?: {
    track: string;
    label: string;
    tone: 'emerald' | 'blue' | 'amber' | 'slate';
    segments: { text: string; widthPct: number }[];
  }[];
  captionPreview?: {
    line: string;
    highlightWord: string;
    styleTag: string;
    ratio: '9:16' | '16:9';
  };
  colorControls?: { name: string; value: string; pct: number }[];
  exportSpecs?: { label: string; value: string; badge?: string }[];
  webCode?: {
    language: string;
    filename: string;
    codeLines: string[];
    previewTitle: string;
    previewLines: string[];
    previewAccent?: string;
  };
  filename?: string;
  language?: string;
  codeLines?: string[];
  previewTitle?: string;
  previewLines?: string[];
  previewAccent?: string;
  webDomTree?: {
    tag: string;
    role: string;
    depth: number;
    highlight?: boolean;
  }[];
  rootLabel?: string;
  nodes?: {
    tag: string;
    role?: string;
    note?: string;
    depth: number;
    highlight?: boolean;
  }[];
  webBoxModel?: {
    margin: string;
    border: string;
    padding: string;
    content: string;
    boxSizing: 'border-box' | 'content-box';
    totalWidthNote: string;
  };
  contentLabel?: string;
  padding?: string;
  border?: string;
  margin?: string;
  boxSizing?: 'border-box' | 'content-box';
  webLayout?: {
    mode: 'flexbox' | 'flex' | 'grid' | 'position';
    containerCss: string;
    axisNote: string;
    items: { label: string; note?: string; span?: string; highlight?: boolean }[];
  };
  mode?: 'flexbox' | 'flex' | 'grid' | 'position';
  containerRule?: string;
  items?: { label: string; note?: string; span?: string; highlight?: boolean }[];
  webResponsive?: {
    breakpoints: { name: string; width?: string; minWidth?: string; cols: string; layoutNote?: string; layoutSummary?: string }[];
    ruleSnippet: string;
  };
  ruleSnippet?: string;
  breakpoints?: { name: string; width?: string; minWidth?: string; cols: string; layoutNote?: string; layoutSummary?: string }[];
  webCascade?: {
    bars: { selector: string; specificity: string; pct: number; note: string; wins?: boolean }[];
    winnerRule: string;
  };
  rules?: {
    selector: string;
    specificity: string;
    wins?: boolean;
    pct?: number;
    detail?: string;
    note?: string;
  }[];
}

export interface CourseModuleSection {
  code: string;
  title: string;
  body: string[];
  bullets?: string[];
  notes?: string;
  visual?: SlideVisualSpec;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface CourseModuleData {
  id: string;
  romanNumeral: 'I' | 'II' | 'III' | 'IV' | 'V';
  moduleNumber: number;
  pageRef: number;
  title: string;
  subtitle: string;
  learningObjectives: string[];
  sections: CourseModuleSection[];
  setA: ModuleQuizQuestion[];
  setB: ModuleQuizQuestion[];
}

export type CourseId =
  | 'course01'
  | 'course02'
  | 'course03'
  | 'course04'
  | 'course05'
  | 'course06'
  | 'course07'
  | 'course08'
  | 'course09';

export interface CourseCatalogItem {
  id: CourseId;
  code: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  trackLabel: string;
  interestCategory:
    | 'computers'
    | 'office'
    | 'excel'
    | 'cybersecurity'
    | 'web'
    | 'ai'
    | 'ads'
    | 'video';
  audienceNote: string;
  recommended?: boolean;
  recommendedLabel?: string;
  isBestSeller?: boolean;
  isOpenSource?: boolean;
  openSourceRepo?: string;
  openSourceLicense?: string;
  totalModules: number;
  questionsPerSet: number;
  setsPerModule: number;
  totalQuestions: number;
  modules: CourseModuleData[];
}

export interface CourseTestBestScores {
  [key: string]: {
    bestScore: number;
    total: number;
    attempts: number;
  };
}

export interface TestAttemptRecord {
  attemptId: string;
  uid: string;
  studentName: string;
  studentEmail: string;
  username: string;
  courseCode: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  setId: CourseTestSetId;
  mode: 'exam' | 'practice';
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  submittedAt?: unknown;
}

export interface StudentActivityRecord {
  uid: string;
  displayName: string;
  email: string;
  username: string;
  activeTrack: TrackScope;
  currentCourseCode: string;
  currentCourseTitle: string;
  currentModuleTitle: string;
  enrolledCourses: string[];
  testsCompletedCount: number;
  latestTestScorePct: number;
  latestTestTitle: string;
  createdAt?: unknown;
  lastActiveAt?: unknown;
}

export interface TestDraftRecord {
  draftId: string;
  uid: string;
  courseId: CourseCatalogItem['id'];
  moduleId: string;
  setId: CourseTestSetId;
  quizMode: 'practice' | 'exam';
  currentIndex: number;
  answers: number[];
  questionOrder?: number[];
  submitted: boolean;
  updatedAt?: unknown;
}

export interface ActiveTestResumeState {
  courseId: CourseCatalogItem['id'];
  moduleId: string;
  setId: CourseTestSetId;
  quizMode: 'practice' | 'exam';
  currentIndex: number;
  updatedAt: number;
}

export interface ModuleVideoRecord {
  moduleId: string;
  courseId: CourseCatalogItem['id'];
  youtubeUrl: string;
  videoTitle: string;
  updatedBy: string;
  updatedAt?: unknown;
}

export type FlyerTheme = 'obsidian' | 'emerald' | 'blueprint' | 'paper';

export interface PromoFlyerRecord {
  flyerId: string;
  title: string;
  kicker: string;
  body: string;
  ctaLabel: string;
  imageUrl: string;
  theme: FlyerTheme;
  isPublished: boolean;
  sortOrder: number;
  updatedBy: string;
  updatedAt?: unknown;
}

export interface FlyerShareRecord {
  uid: string;
  flyerId: string;
  channel: 'whatsapp' | 'copy' | 'download';
  rewardXp: number;
  sharedAt?: unknown;
}

export type StudentSex = '' | 'Male' | 'Female' | 'Other';
export type ReceiptStatus = 'pending' | 'processed';

export interface StudentStudyMetaRecord {
  uid: string;
  fullName: string;
  passportPhotoUrl: string;
  sex: StudentSex;
  dateOfBirth: string;
  phone: string;
  address: string;
  studyDuration: string;
  adminNote: string;
  amountPaidNaira: number;
  receiptNumber: string;
  paymentCourse: string;
  paymentMethod: string;
  paymentDate: string;
  receiptStatus: ReceiptStatus;
  receiptNote: string;
  testimonialCourse: string;
  updatedBy: string;
  updatedAt?: unknown;
}

export interface TestimonialRecord {
  uid: string;
  studentName: string;
  passportPhotoUrl: string;
  courseLabel: string;
  studyDuration: string;
  rating: number;
  quote: string;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type PaymentPlan = 'full' | 'deposit50';
export type StudyMode = 'online' | 'jos' | 'lagos';
export type PaystackMode = 'test' | 'live' | 'unconfigured';

export interface PaystackPaymentRecord {
  reference: string;
  uid: string;
  studentName: string;
  studentEmail: string;
  phone: string;
  courseId: CourseId;
  courseCode: string;
  courseTitle: string;
  paymentPlan: PaymentPlan;
  studyMode: StudyMode;
  amountNaira: number;
  fullTuitionNaira: number;
  currency: 'NGN';
  status: 'success' | 'pending' | 'failed';
  channel: string;
  receiptNumber: string;
  paidAt: string;
  mode: 'test' | 'live';
  gatewayResponse: string;
}

export interface GuestPaystackPayment {
  payment: PaystackPaymentRecord;
  guestVerifyToken: string;
}

export interface CoursePricingRuntimeItem {
  courseId: CourseId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  fullTuitionNaira: number;
  defaultTuitionNaira: number;
  isFree: boolean;
  depositPct: 50;
  durationLabel: string;
  highlights: string[];
}

export interface PaystackConfigInfo {
  configured: boolean;
  mode: PaystackMode;
  publicKey: string;
  currency: 'NGN';
}

