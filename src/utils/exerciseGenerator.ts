import type { Exercise, ExerciseType, Term } from "../types/course";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(term: Term, allTerms: Term[], count: number): string[] {
  const others = allTerms.filter((t) => t.es !== term.es).map((t) => t.es);
  return shuffle(others).slice(0, count);
}

function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^(el|la|los|las)\s+/, "");
}

export function checkAnswer(given: string, expected: string): boolean {
  const g = normalizeAnswer(given);
  const e = normalizeAnswer(expected);
  return g === e || g.includes(e) || e.includes(g);
}

export function generateExercises(terms: Term[], allTerms: Term[]): Exercise[] {
  const exercises: Exercise[] = [];
  const bodyTerms = terms.filter((t) => t.bodyPart);

  terms.forEach((term, i) => {
    exercises.push({
      id: `mc-${i}`,
      type: "multiple-choice",
      term,
      options: shuffle([term.es, ...pickDistractors(term, allTerms, 3)]),
      allTerms,
    });

    exercises.push({
      id: `type-${i}`,
      type: "type-answer",
      term,
      allTerms,
    });

    if (i % 2 === 0) {
      exercises.push({
        id: `listen-${i}`,
        type: "listening",
        term,
        options: shuffle([term.es, ...pickDistractors(term, allTerms, 3)]),
        allTerms,
      });
    }
  });

  if (terms.length >= 4) {
    exercises.push({
      id: "match-0",
      type: "match-pairs",
      term: terms[0],
      allTerms: shuffle(terms.slice(0, Math.min(terms.length, 5))),
    });
  }

  bodyTerms.forEach((term, i) => {
    exercises.push({
      id: `body-tap-${i}`,
      type: "body-diagram-tap",
      term,
      bodyPart: term.bodyPart,
      allTerms,
    });

    if (i % 2 === 0) {
      exercises.push({
        id: `body-name-${i}`,
        type: "body-diagram-name",
        term,
        bodyPart: term.bodyPart,
        allTerms,
        options: shuffle([term.es, ...pickDistractors(term, allTerms, 3)]),
        reverse: true,
      });
    }
  });

  return shuffle(exercises);
}

export function exerciseLabel(type: ExerciseType): string {
  const labels: Record<ExerciseType, string> = {
    "multiple-choice": "Choose the translation",
    "type-answer": "Type the Spanish translation",
    "match-pairs": "Match the pairs",
    listening: "Listen and choose",
    "body-diagram-tap": "Tap the correct body part",
    "body-diagram-name": "Name this body part",
  };
  return labels[type];
}
