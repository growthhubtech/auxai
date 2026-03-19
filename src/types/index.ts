import { Timestamp } from 'firebase/firestore';

export interface Recommendation {
  career: string;
  likelihood: number;
}

export interface UserRecord {
  name: string;
  email: string;
  phone: string;
  recommendations: Recommendation[];
  usageCounter: number;
  updatedAt: Timestamp;
  createdAt: Timestamp;
}

export interface ProfileInput {
  name: string;
  age: number;
  email: string;
  phone: string;
  sex: string;
  currentCareer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
}

export interface QAPair {
  question: string;
  answer: string;
}

export interface SessionState {
  profile: ProfileInput;
  questions: QuizQuestion[];
  answers: string[];
  currentQuestionIndex: number;
  recommendations: Recommendation[];
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface CheckLimitRequest { email: string; phone: string; }
export type CheckLimitResponse = { allowed: true } | { redirect: string };

export interface GenerateQuestionsRequest { name: string; age: number; sex: string; career: string; }
export interface GenerateQuestionsResponse { questions: QuizQuestion[]; }

export interface AnalyzeRequest {
  profile: { name: string; age: number; sex: string; career: string };
  qaPairs: QAPair[];
  ragEnabled?: boolean;
}
export interface AnalyzeResponse { recommendations: Recommendation[]; }

export interface SaveResultRequest { name: string; email: string; phone: string; recommendations: Recommendation[]; }
export type SaveResultResponse = { success: true } | { error: string };
