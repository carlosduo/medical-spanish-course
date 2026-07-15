import { useState } from "react";
import type { Exercise } from "../../types/course";
import { checkAnswer } from "../../utils/exerciseGenerator";
import { speakSpanish } from "../../hooks/useTTS";
import { BodyDiagram } from "./BodyDiagram";

interface BodyDiagramExerciseProps {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  disabled: boolean;
}

export function BodyDiagramTap({ exercise, onAnswer, disabled }: BodyDiagramExerciseProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const handleSelect = (partId: string) => {
    if (disabled || selected) return;
    setSelected(partId);
    const correct = partId === exercise.bodyPart;
    setFeedback(correct ? "correct" : "wrong");
    onAnswer(correct);
  };

  return (
    <div className="exercise" role="group" aria-label="Body diagram tap exercise">
      <p className="exercise__prompt">Tap the correct body part:</p>
      <p className="exercise__term">{exercise.term.es}</p>
      <button
        type="button"
        className="audio-btn"
        onClick={() => speakSpanish(exercise.term.es)}
        aria-label={`Play pronunciation of ${exercise.term.es}`}
      >
        🔊 Hear term
      </button>
      <p className="exercise__example">({exercise.term.en})</p>
      <BodyDiagram
        targetPart={exercise.bodyPart}
        selectedPart={selected}
        feedback={feedback}
        onSelect={handleSelect}
        disabled={!!selected || disabled}
      />
      {feedback && (
        <div
          className={`feedback-banner feedback-banner--${feedback}`}
          role="status"
          aria-live="polite"
        >
          {feedback === "correct" ? "¡Correcto!" : `Correct: ${exercise.term.es}`}
        </div>
      )}
    </div>
  );
}

export function BodyDiagramName({ exercise, onAnswer, disabled }: BodyDiagramExerciseProps) {
  const [mode, setMode] = useState<"choice" | "type">("choice");
  const [selected, setSelected] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const check = (answer: string) => {
    const correct = checkAnswer(answer, exercise.term.es);
    setFeedback(correct ? "correct" : "wrong");
    setSubmitted(true);
    onAnswer(correct);
  };

  const handleChoice = (opt: string) => {
    if (submitted) return;
    setSelected(opt);
    check(opt);
  };

  const handleTypeSubmit = () => {
    if (submitted || !value.trim()) return;
    check(value);
  };

  return (
    <div className="exercise" role="group" aria-label="Name the body part exercise">
      <p className="exercise__prompt">What is this body part in Spanish?</p>
      <BodyDiagram
        highlightPart={exercise.bodyPart}
        onSelect={() => {}}
        disabled
      />
      <p className="exercise__example">({exercise.term.en})</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, justifyContent: "center" }}>
        <button
          type="button"
          className="juicy-btn juicy-btn--icon"
          style={{ width: "auto", padding: "8px 16px" }}
          aria-pressed={mode === "choice"}
          onClick={() => setMode("choice")}
        >
          Choose
        </button>
        <button
          type="button"
          className="juicy-btn juicy-btn--icon"
          style={{ width: "auto", padding: "8px 16px" }}
          aria-pressed={mode === "type"}
          onClick={() => setMode("type")}
        >
          Type
        </button>
      </div>

      {mode === "choice" ? (
        <div className="exercise__options" role="listbox">
          {exercise.options?.map((opt) => {
            let cls = "option-btn";
            if (selected === opt) {
              cls += feedback === "correct" ? " option-btn--correct" : " option-btn--wrong";
            } else if (submitted && opt === exercise.term.es) {
              cls += " option-btn--correct";
            }
            return (
              <button
                key={opt}
                type="button"
                role="option"
                className={cls}
                onClick={() => handleChoice(opt)}
                disabled={submitted || disabled}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <input
            type="text"
            className="exercise__input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTypeSubmit()}
            disabled={submitted || disabled}
            placeholder="Type in Spanish..."
            aria-label="Spanish name for body part"
          />
          <div className="exercise__footer">
            <button
              type="button"
              className="juicy-btn juicy-btn--primary"
              onClick={handleTypeSubmit}
              disabled={submitted || !value.trim() || disabled}
            >
              Check
            </button>
          </div>
        </>
      )}

      {feedback && (
        <div
          className={`feedback-banner feedback-banner--${feedback}`}
          role="status"
          aria-live="polite"
        >
          {feedback === "correct" ? "¡Correcto!" : `Answer: ${exercise.term.es}`}
        </div>
      )}
    </div>
  );
}
