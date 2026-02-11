
export type OperationCategory = 'SUMES' | 'RESTES' | 'MULTIPLICACIONS' | 'DIVISIONS';

export interface StudentProgress {
  currentLevel: number;
  bestStreak: number;
  totalCorrect: number;
}

export interface StudentData {
  id: number;
  name: string;
  icon: string;
  progress: Record<OperationCategory, StudentProgress>;
  lastCategory?: OperationCategory;
}

export interface Problem {
  question: string;
  answer: number;
  display: string;
  isDecimal?: boolean;
}

export enum GameState {
  MENU = 'MENU',
  CATEGORY_SELECT = 'CATEGORY_SELECT',
  LEVEL_SELECT = 'LEVEL_SELECT',
  PLAYING = 'PLAYING',
  LEVEL_UP = 'LEVEL_UP',
  TEACHER_DASHBOARD = 'TEACHER_DASHBOARD'
}

export interface LevelDefinition {
  id: number;
  title: string;
  description: string;
  example?: string;
}
