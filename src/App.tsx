import { useCallback, useEffect, useState } from "react";
import courseData from "../data/course.json";
import type { Course, Progress, SessionStats } from "./types/course";
import { MAX_HEARTS } from "./types/course";
import {
  loadProgress,
  saveProgress,
  updateStreak,
} from "./utils/storage";
import { Header } from "./components/Header";
import { HomePath } from "./components/HomePath";
import { LessonSession } from "./components/LessonSession";

type View =
  | { screen: "home" }
  | { screen: "lesson"; unitId: string; lessonIndex: number };

const course = courseData as Course;

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => {
    const p = loadProgress();
    return updateStreak(p);
  });
  const [view, setView] = useState<View>({ screen: "home" });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.dataset.highContrast = String(progress.highContrast);
    document.documentElement.dataset.textScale = progress.textScale;
  }, [progress.highContrast, progress.textScale]);

  const handleToggleContrast = useCallback(() => {
    setProgress((p) => ({ ...p, highContrast: !p.highContrast }));
  }, []);

  const handleCycleTextScale = useCallback(() => {
    setProgress((p) => {
      const order: Progress["textScale"][] = ["normal", "large", "xlarge"];
      const idx = order.indexOf(p.textScale);
      return { ...p, textScale: order[(idx + 1) % order.length] };
    });
  }, []);

  const handleStartLesson = (unitId: string, lessonIndex: number) => {
    setProgress((p) =>
      updateStreak({
        ...p,
        hearts: p.hearts < MAX_HEARTS ? MAX_HEARTS : p.hearts,
      })
    );
    setView({ screen: "lesson", unitId, lessonIndex });
  };

  const handleLessonComplete = useCallback(
    (updated: Progress, _stats: SessionStats) => {
      setProgress(updated);
    },
    []
  );

  const handleExitLesson = useCallback(() => {
    setView({ screen: "home" });
  }, []);

  return (
    <div className="app">
      <Header
        progress={progress}
        onToggleContrast={handleToggleContrast}
        onCycleTextScale={handleCycleTextScale}
      />
      <main className="app__main">
        {view.screen === "home" ? (
          <HomePath
            course={course}
            progress={progress}
            onStartLesson={handleStartLesson}
          />
        ) : (
          <LessonSession
            course={course}
            unitId={view.unitId}
            lessonIndex={view.lessonIndex}
            progress={progress}
            onComplete={handleLessonComplete}
            onExit={handleExitLesson}
          />
        )}
      </main>
    </div>
  );
}
