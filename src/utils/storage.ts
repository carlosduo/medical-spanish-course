import type { Progress } from "../types/course";
import { MAX_HEARTS, STORAGE_KEY } from "../types/course";

const today = () => new Date().toISOString().slice(0, 10);

export function defaultProgress(): Progress {
  return {
    xp: 0,
    streak: 0,
    hearts: MAX_HEARTS,
    lastPlayedDate: "",
    completedLessons: [],
    textScale: "normal",
    highContrast: false,
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return { ...defaultProgress(), ...JSON.parse(raw) };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: Progress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function lessonKey(unitId: string, lessonIndex: number): string {
  return `${unitId}-${lessonIndex}`;
}

export function updateStreak(progress: Progress): Progress {
  const t = today();
  if (progress.lastPlayedDate === t) return progress;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = yesterday.toISOString().slice(0, 10);

  const streak =
    progress.lastPlayedDate === yStr || progress.lastPlayedDate === ""
      ? progress.streak + (progress.lastPlayedDate === "" ? 0 : 1)
      : 1;

  return { ...progress, streak: progress.lastPlayedDate === "" ? 1 : streak, lastPlayedDate: t };
}

export function isLessonUnlocked(
  unitId: string,
  lessonIndex: number,
  units: { id: string; lessons: unknown[] }[],
  completed: string[]
): boolean {
  const unitIdx = units.findIndex((u) => u.id === unitId);
  if (unitIdx < 0) return false;
  if (lessonIndex === 0) {
    if (unitIdx === 0) return true;
    const prevUnit = units[unitIdx - 1];
    const lastLesson = prevUnit.lessons.length - 1;
    return completed.includes(lessonKey(prevUnit.id, lastLesson));
  }
  return completed.includes(lessonKey(unitId, lessonIndex - 1));
}

export function isLessonCompleted(
  unitId: string,
  lessonIndex: number,
  completed: string[]
): boolean {
  return completed.includes(lessonKey(unitId, lessonIndex));
}
