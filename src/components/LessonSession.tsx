import { useCallback, useMemo, useState } from "react";
import type { Course, Exercise, Progress, SessionStats } from "../types/course";
import { MAX_HEARTS, XP_PER_CORRECT } from "../types/course";
import { generateExercises, exerciseLabel } from "../utils/exerciseGenerator";
import { lessonKey } from "../utils/storage";
import { playCorrect, playWrong, playXp } from "../hooks/useSounds";
import { speakSpanish } from "../hooks/useTTS";
import { MultipleChoice } from "./exercises/MultipleChoice";
import { TypeAnswer } from "./exercises/TypeAnswer";
import { Listening } from "./exercises/Listening";
import { MatchPairs } from "./exercises/MatchPairs";
import { BodyDiagramTap, BodyDiagramName } from "./exercises/BodyDiagramExercise";
import { SessionSummary } from "./SessionSummary";
import { XpAnimation } from "./XpAnimation";

interface LessonSessionProps {
  course: Course;
  unitId: string;
  lessonIndex: number;
  progress: Progress;
  onComplete: (updated: Progress, stats: SessionStats) => void;
  onExit: () => void;
}

export function LessonSession({
  course,
  unitId,
  lessonIndex,
  progress,
  onComplete,
  onExit,
}: LessonSessionProps) {
  const unit = course.units.find((u) => u.id === unitId)!;
  const lesson = unit.lessons[lessonIndex];
  const allTerms = useMemo(
    () => course.units.flatMap((u) => u.lessons.flatMap((l) => l.terms)),
    [course]
  );

  const exercises = useMemo(
    () => generateExercises(lesson.terms, allTerms),
    [lesson.terms, allTerms]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [hearts, setHearts] = useState(progress.hearts);
  const [stats, setStats] = useState<SessionStats>({ correct: 0, wrong: 0, xpEarned: 0 });
  const [answered, setAnswered] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [xpAnim, setXpAnim] = useState(false);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const current = exercises[currentIdx];
  const progressPct = ((currentIdx + (answered ? 1 : 0)) / exercises.length) * 100;

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (answered) return;
      setAnswered(true);
      setFeedback(correct ? "correct" : "wrong");

      if (correct) {
        playCorrect();
        playXp();
        setXpAnim(true);
        setStats((s) => ({
          ...s,
          correct: s.correct + 1,
          xpEarned: s.xpEarned + XP_PER_CORRECT,
        }));
        speakSpanish(current.term.es);
      } else {
        playWrong();
        setHearts((h) => Math.max(0, h - 1));
        setStats((s) => ({ ...s, wrong: s.wrong + 1 }));
      }
    },
    [answered, current]
  );

  const handleContinue = () => {
    if (hearts <= 0 && feedback === "wrong") {
      const updated: Progress = {
        ...progress,
        hearts: 0,
        xp: progress.xp + stats.xpEarned,
      };
      onComplete(updated, stats);
      return;
    }

    if (currentIdx + 1 >= exercises.length) {
      const key = lessonKey(unitId, lessonIndex);
      const completed = progress.completedLessons.includes(key)
        ? progress.completedLessons
        : [...progress.completedLessons, key];

      const updated: Progress = {
        ...progress,
        xp: progress.xp + stats.xpEarned,
        hearts,
        completedLessons: completed,
      };
      setShowSummary(true);
      onComplete(updated, stats);
      return;
    }

    setCurrentIdx((i) => i + 1);
    setAnswered(false);
    setFeedback(null);
  };

  const renderExercise = (ex: Exercise) => {
    const props = { exercise: ex, onAnswer: handleAnswer, disabled: answered };
    switch (ex.type) {
      case "multiple-choice":
        return <MultipleChoice {...props} />;
      case "type-answer":
        return <TypeAnswer {...props} />;
      case "listening":
        return <Listening {...props} />;
      case "match-pairs":
        return <MatchPairs {...props} />;
      case "body-diagram-tap":
        return <BodyDiagramTap {...props} />;
      case "body-diagram-name":
        return <BodyDiagramName {...props} />;
    }
  };

  if (showSummary) {
    return (
      <SessionSummary
        stats={stats}
        lessonTitle={lesson.title}
        onContinue={onExit}
      />
    );
  }

  if (hearts <= 0 && answered && feedback === "wrong") {
    return (
      <div className="summary" role="alert">
        <div className="summary__icon" aria-hidden="true">
          💔
        </div>
        <h2 className="summary__title">Out of Hearts</h2>
        <p style={{ color: "var(--juicy-text-muted)", marginBottom: 24 }}>
          Take a break and try again later.
        </p>
        <button type="button" className="juicy-btn juicy-btn--primary" onClick={onExit}>
          Back to Path
        </button>
      </div>
    );
  }

  return (
    <div className="session" role="main" aria-label={`Lesson: ${lesson.title}`}>
      {xpAnim && (
        <XpAnimation amount={XP_PER_CORRECT} onDone={() => setXpAnim(false)} />
      )}

      <div className="session__top">
        <button
          type="button"
          className="session__close"
          onClick={onExit}
          aria-label="Exit lesson"
        >
          ✕
        </button>
        <div className="session__progress">
          <div
            className="progress-bar"
            role="progressbar"
            aria-valuenow={Math.round(progressPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Lesson progress"
          >
            <div className="progress-bar__fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
        <div className="session__hearts" aria-label={`${hearts} hearts`}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} aria-hidden="true">
              {i < hearts ? "❤️" : "🖤"}
            </span>
          ))}
        </div>
      </div>

      <p className="exercise__prompt" style={{ fontSize: "0.8125rem", color: "var(--juicy-text-muted)" }}>
        {exerciseLabel(current.type)} · {currentIdx + 1}/{exercises.length}
      </p>

      {renderExercise(current)}

      {answered && (
        <div className="exercise__footer">
          {feedback && (
            <div
              className={`feedback-banner feedback-banner--${feedback}`}
              role="status"
              aria-live="polite"
            >
              {feedback === "correct"
                ? "¡Excelente!"
                : `Correct answer: ${current.term.es}`}
            </div>
          )}
          <button
            type="button"
            className={`juicy-btn ${feedback === "correct" ? "juicy-btn--primary" : "juicy-btn--danger"}`}
            onClick={handleContinue}
            autoFocus
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
