import { useState } from "react";
import type { Exercise } from "../../types/course";
import { checkAnswer } from "../../utils/exerciseGenerator";
import { speakSpanish } from "../../hooks/useTTS";

interface TypeAnswerProps {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  disabled: boolean;
}

export function TypeAnswer({ exercise, onAnswer, disabled }: TypeAnswerProps) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);

  const handleSubmit = () => {
    if (submitted || !value.trim()) return;
    const isCorrect = checkAnswer(value, exercise.term.es);
    setCorrect(isCorrect);
    setSubmitted(true);
    onAnswer(isCorrect);
  };

  return (
    <div className="exercise" role="group" aria-label="Type the answer exercise">
      <p className="exercise__prompt">Type the Spanish translation:</p>
      <p className="exercise__term">{exercise.term.en}</p>
      <button
        type="button"
        className="audio-btn"
        onClick={() => speakSpanish(exercise.term.es)}
        aria-label={`Play pronunciation of ${exercise.term.es}`}
      >
        🔊 Hear it
      </button>
      <label htmlFor="type-answer-input" className="sr-only">
        Spanish translation
      </label>
      <input
        id="type-answer-input"
        type="text"
        className="exercise__input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        disabled={submitted || disabled}
        aria-describedby={submitted ? "type-feedback" : undefined}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Type in Spanish..."
      />
      {submitted && (
        <div
          id="type-feedback"
          className={`feedback-banner feedback-banner--${correct ? "correct" : "wrong"}`}
          role="status"
          aria-live="polite"
        >
          {correct ? "¡Correcto!" : `Answer: ${exercise.term.es}`}
        </div>
      )}
      <div className="exercise__footer">
        <button
          type="button"
          className="juicy-btn juicy-btn--primary"
          onClick={handleSubmit}
          disabled={submitted || !value.trim() || disabled}
        >
          Check
        </button>
      </div>
    </div>
  );
}
