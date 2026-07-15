import { useState } from "react";
import type { Exercise } from "../../types/course";
import { speakSpanish } from "../../hooks/useTTS";

interface MultipleChoiceProps {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  disabled: boolean;
}

export function MultipleChoice({ exercise, onAnswer, disabled }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const handleSelect = (option: string) => {
    if (disabled || selected) return;
    setSelected(option);
    const correct = option === exercise.term.es;
    setFeedback(correct ? "correct" : "wrong");
    onAnswer(correct);
  };

  return (
    <div className="exercise" role="group" aria-label="Multiple choice exercise">
      <p className="exercise__prompt">Translate to Spanish:</p>
      <p className="exercise__term">{exercise.term.en}</p>
      <button
        type="button"
        className="audio-btn"
        onClick={() => speakSpanish(exercise.term.es)}
        aria-label={`Play pronunciation of ${exercise.term.es}`}
      >
        🔊 Hear answer
      </button>
      <div className="exercise__options" role="listbox" aria-label="Answer choices">
        {exercise.options?.map((opt) => {
          let cls = "option-btn";
          if (selected === opt) {
            cls += feedback === "correct" ? " option-btn--correct" : " option-btn--wrong";
          } else if (selected && opt === exercise.term.es) {
            cls += " option-btn--correct";
          }
          return (
            <button
              key={opt}
              type="button"
              role="option"
              aria-selected={selected === opt}
              className={cls}
              onClick={() => handleSelect(opt)}
              disabled={!!selected || disabled}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
