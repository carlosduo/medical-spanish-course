import { useEffect, useState } from "react";
import type { Exercise } from "../../types/course";
import { speakSpanish } from "../../hooks/useTTS";

interface ListeningProps {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  disabled: boolean;
}

export function Listening({ exercise, onAnswer, disabled }: ListeningProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      speakSpanish(exercise.term.es);
      setPlayed(true);
    }, 400);
    return () => clearTimeout(t);
  }, [exercise.term.es]);

  const handleSelect = (option: string) => {
    if (disabled || selected) return;
    setSelected(option);
    const correct = option === exercise.term.es;
    setFeedback(correct ? "correct" : "wrong");
    onAnswer(correct);
  };

  return (
    <div className="exercise" role="group" aria-label="Listening exercise">
      <p className="exercise__prompt">Listen and choose what you heard:</p>
      <button
        type="button"
        className="audio-btn"
        onClick={() => speakSpanish(exercise.term.es)}
        aria-label="Play audio again"
        autoFocus
      >
        🔊 {played ? "Play again" : "Playing..."}
      </button>
      <p className="exercise__example" style={{ fontStyle: "normal" }}>
        ({exercise.term.en})
      </p>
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
