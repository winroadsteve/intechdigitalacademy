export type TrackScope = 'all' | 'web' | 'ai' | 'design' | 'cloud';

export type NavTab = 'home' | 'courses' | 'quest' | 'plan' | 'arcade' | 'about' | 'admin';

export type VoicePresetId = 'cyber-oracle' | 'quest-commander' | 'arcade-hype' | 'warm-classic';

export type SparkTopic =
  | 'Frontend'
  | 'AI Systems'
  | 'Career'
  | 'Productivity'
  | 'Design'
  | 'Cloud';

export interface LessonModule {
  id: string;
  moduleNumber: number;
  track: Exclude<TrackScope, 'all'>;
  trackLabel: string;
  title: string;
  summary: string;
  durationMinutes: number;
  xpReward: number;
  keyTakeaways: string[];
  deepDive: string[];
  codeExample: string;
  practicePrompt: string;
  reflectionQuestion: string;
}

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

export interface LearningPlanConfig {
  lessonsPerDay: number;
  trackScope: TrackScope;
  startModule: number;
  planStartDate: string;
  hasStartedPlan: boolean;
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

export interface UserDayProgress {
  uid: string;
  dayNumber: number;
  completedModuleIndices: number[];
  targetLessonCount: number;
  isDayCompleted: boolean;
  briefingCompleted: boolean;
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

export interface DailyRollEntry {
  uid: string;
  username: string;
  dayNumber: number;
  trackScope: TrackScope;
}

export type CommentCategory = 'breakthrough' | 'question' | 'note';

export interface StudyComment {
  commentId: string;
  uid: string;
  username: string;
  dayNumber: number;
  moduleTitle: string;
  category: CommentCategory;
  text: string;
  likesCount: number;
  createdAt?: unknown;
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

export type ArcadeGameId = 'fill-stack' | 'tech-blitz' | 'skill-surf';

export type DifficultyTier = 'Beginner' | 'Pro' | 'Architect';

export interface FillStackQuestion {
  id: string;
  difficulty: DifficultyTier;
  topic: string;
  prompt: string;
  codeBefore: string;
  codeAfter: string;
  blankLabel: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BlitzQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SkillSurfGate {
  id: string;
  question: string;
  lanes: [string, string, string];
  correctLane: 0 | 1 | 2;
  topic: string;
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

export interface CourseModuleSection {
  code: string;
  title: string;
  body: string[];
  bullets?: string[];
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


