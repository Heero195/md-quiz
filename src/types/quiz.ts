export type GenerationMode = "structured" | "offline-notes" | "ai";

export type AIProvider = "gemini" | "openai";

export type QuizDifficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  correctIndices?: number[];
  explanation?: string;
}

export interface QuizSet {
  id: string;
  title: string;
  sourceName: string;
  mode: GenerationMode;
  createdAt: string;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  quizId: string;
  answers: Record<string, number | number[]>;
  elapsedSeconds: number;
  completedAt: string;
  score: number;
  total: number;
}

export interface AISettings {
  provider: AIProvider;
  apiKey: string;
  model: string;
  baseUrl: string;
}
