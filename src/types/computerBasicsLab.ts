export type ComputerBasicsBlockKind = 'Theory' | 'Review' | 'Quiz';

export interface ComputerBasicsCheckQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ComputerBasicsStep {
  id: string;
  stepNumber: number;
  blockId: string;
  kind: ComputerBasicsBlockKind;
  title: string;
  readingMinutes: number;
  intro: string;
  paragraphs: string[];
  keyTakeaways: string[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  checkQuestions: ComputerBasicsCheckQuestion[];
  xpReward: number;
}

export interface ComputerBasicsBlock {
  id: string;
  number: number;
  kind: ComputerBasicsBlockKind;
  title: string;
  description: string;
  steps: ComputerBasicsStep[];
}

export interface ComputerBasicsProgressStore {
  passedStepIds: Record<string, boolean>;
  answersByStep: Record<string, Record<string, number>>;
}
