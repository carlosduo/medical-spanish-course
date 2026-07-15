import { useMemo, useState } from "react";
import type { Exercise, Term } from "../../types/course";

interface MatchPairsProps {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  disabled: boolean;
}

type Tile = { id: string; text: string; lang: "en" | "es"; termIndex: number };

export function MatchPairs({ exercise, onAnswer, disabled }: MatchPairsProps) {
  const terms = exercise.allTerms as Term[];
  const [selected, setSelected] = useState<Tile | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongPair, setWrongPair] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const tiles = useMemo(() => {
    const enTiles: Tile[] = terms.map((t, i) => ({
      id: `en-${i}`,
      text: t.en,
      lang: "en" as const,
      termIndex: i,
    }));
    const esTiles: Tile[] = terms.map((t, i) => ({
      id: `es-${i}`,
      text: t.es,
      lang: "es" as const,
      termIndex: i,
    }));
    const shuffle = <T,>(a: T[]) => {
      const arr = [...a];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    return { en: shuffle(enTiles), es: shuffle(esTiles) };
  }, [terms]);

  const handleTile = (tile: Tile) => {
    if (disabled || done || matched.has(tile.termIndex)) return;

    if (!selected) {
      setSelected(tile);
      return;
    }

    if (selected.lang === tile.lang) {
      setSelected(tile);
      return;
    }

    if (selected.termIndex === tile.termIndex) {
      const next = new Set(matched);
      next.add(tile.termIndex);
      setMatched(next);
      setSelected(null);
      if (next.size === terms.length) {
        setDone(true);
        onAnswer(true);
      }
    } else {
      setWrongPair(`${selected.id}-${tile.id}`);
      setTimeout(() => {
        setWrongPair(null);
        setSelected(null);
      }, 600);
    }
  };

  const tileClass = (tile: Tile) => {
    let cls = "match-tile";
    if (matched.has(tile.termIndex)) cls += " match-tile--matched";
    else if (selected?.id === tile.id) cls += " match-tile--selected";
    else if (wrongPair?.includes(tile.id)) cls += " match-tile--wrong";
    return cls;
  };

  return (
    <div className="exercise" role="group" aria-label="Match pairs exercise">
      <p className="exercise__prompt">Match English to Spanish:</p>
      <div className="match-grid" role="grid" aria-label="Matching tiles">
        <div role="rowgroup">
          {tiles.en.map((tile) => (
            <button
              key={tile.id}
              type="button"
              role="gridcell"
              className={tileClass(tile)}
              onClick={() => handleTile(tile)}
              disabled={matched.has(tile.termIndex) || disabled}
              aria-label={`English: ${tile.text}`}
            >
              {tile.text}
            </button>
          ))}
        </div>
        <div role="rowgroup">
          {tiles.es.map((tile) => (
            <button
              key={tile.id}
              type="button"
              role="gridcell"
              className={tileClass(tile)}
              onClick={() => handleTile(tile)}
              disabled={matched.has(tile.termIndex) || disabled}
              aria-label={`Spanish: ${tile.text}`}
            >
              {tile.text}
            </button>
          ))}
        </div>
      </div>
      <p className="exercise__example" aria-live="polite">
        {matched.size} of {terms.length} matched
      </p>
    </div>
  );
}
