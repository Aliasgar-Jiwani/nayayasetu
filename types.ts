export interface LegalRight {
  id: string;
  title: string;
  article: string;
  description: string;
  example: string;
  icon: string;
}

export interface FundamentalDuty {
  id: string;
  title: string;
  description: string;
  example: string;
}

export interface LawTopic {
  id: string;
  title: string;
  actName: string;
  simplifiedExplanation: string;
  keyPoints: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
  groundingSources?: {
    uri: string;
    title: string;
  }[];
}

export interface ScenarioResult {
  rights: string[];
  steps: string[];
  laws: string[];
  summary: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // index
  explanation: string;
}

export enum AppSection {
  HOME = 'home',
  RIGHTS = 'rights',
  DUTIES = 'duties',
  LAWS = 'laws',
  SCENARIOS = 'scenarios',
  CHAT = 'chat',
  QUIZ = 'quiz',
  HELPLINES = 'helplines'
}