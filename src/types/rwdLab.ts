export type RwdStageNumber = 1 | 2 | 3 | 4;

export type RwdClassKind = 'workshop' | 'certification-project';

export interface RwdTestCheck {
  id: string;
  description: string;
  /**
   * Assertion descriptor evaluated deterministically against the student's live
   * sanitized HTML DOM and normalized CSS rules/computed styles.
   */
  rule:
    | {
        type: 'selector-exists';
        selector: string;
        minCount?: number;
      }
    | {
        type: 'selector-text';
        selector: string;
        minLength?: number;
        contains?: string;
      }
    | {
        type: 'selector-attr';
        selector: string;
        attr: string;
        expected?: string;
        nonEmpty?: boolean;
      }
    | {
        type: 'html-contains';
        pattern: string;
        isRegex?: boolean;
      }
    | {
        type: 'css-rule';
        selectorPattern: string;
        property: string;
        valuePattern: string;
      }
    | {
        type: 'css-contains';
        pattern: string;
        isRegex?: boolean;
      }
    | {
        type: 'css-media-rule';
        mediaQueryPattern: string;
        bodyPattern: string;
      }
    | {
        type: 'computed-style';
        selector: string;
        property: string;
        expectedValues: string[];
      };
}

export interface RwdChallengeStep {
  id: string;
  stepNumber: number;
  title: string;
  instruction: string;
  hint: string;
  focusFile: 'html' | 'css';
  starterHtml: string;
  starterCss: string;
  /** Optional progressive starter applied if advancing from previous step cleanly */
  checks: RwdTestCheck[];
  xpReward: number;
}

export interface RwdClassModule {
  id: string;
  number: number;
  stage: RwdStageNumber;
  stageTitle: string;
  kind: RwdClassKind;
  title: string;
  shortTitle: string;
  conceptSummary: string;
  estimatedMinutes: number;
  steps: RwdChallengeStep[];
}

export interface RwdStepProgress {
  completed: boolean;
  html: string;
  css: string;
  updatedAt: number;
}

export interface RwdTestResult {
  checkId: string;
  description: string;
  passed: boolean;
  reason?: string;
}
