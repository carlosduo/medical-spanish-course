export interface Term {
  en: string;
  es: string;
  example_es: string;
  bodyPart?: string;
}

export interface Lesson {
  title: string;
  terms: Term[];
}

export interface Unit {
  id: string;
  unit: string;
  unitEs: string;
  color: string;
  lessons: Lesson[];
}

export interface Course {
  title: string;
  subtitle: string;
  units: Unit[];
}

export type ExerciseType =
  | "multiple-choice"
  | "type-answer"
  | "match-pairs"
  | "listening"
  | "body-diagram-tap"
  | "body-diagram-name";

export interface Exercise {
  id: string;
  type: ExerciseType;
  term: Term;
  options?: string[];
  allTerms: Term[];
  bodyPart?: string;
  reverse?: boolean;
}

export interface LessonRef {
  unitId: string;
  lessonIndex: number;
}

export interface SessionStats {
  correct: number;
  wrong: number;
  xpEarned: number;
}

export interface Progress {
  xp: number;
  streak: number;
  hearts: number;
  lastPlayedDate: string;
  completedLessons: string[];
  textScale: "normal" | "large" | "xlarge";
  highContrast: boolean;
}

export const MAX_HEARTS = 5;
export const XP_PER_CORRECT = 10;
export const STORAGE_KEY = "medical-spanish-progress";
