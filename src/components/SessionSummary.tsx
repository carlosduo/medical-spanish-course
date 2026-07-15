import { useEffect, useState } from "react";
import type { SessionStats } from "../types/course";
import { playComplete } from "../hooks/useSounds";

interface SessionSummaryProps {
  stats: SessionStats;
  lessonTitle: string;
  onContinue: () => void;
}

export function SessionSummary({ stats, lessonTitle, onContinue }: SessionSummaryProps) {
  const [shown, setShown] = useState(false);
  const total = stats.correct + stats.wrong;
  const accuracy = total > 0 ? Math.round((stats.correct / total) * 100) : 0;

  useEffect(() => {
    playComplete();
    const t = setTimeout(() => setShown(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="summary" role="region" aria-label="Lesson complete summary">
      <div className="summary__icon" aria-hidden="true">
        🎉
      </div>
      <h2 className="summary__title">Lesson Complete!</h2>
      <p style={{ color: "var(--juicy-text-muted)", fontWeight: 600 }}>{lessonTitle}</p>

      <div className="summary__stats" role="list" aria-label="Session statistics">
        <div className="summary__stat" role="listitem">
          <div className="summary__stat-value">+{stats.xpEarned}</div>
          <div className="summary__stat-label">XP Earned</div>
        </div>
        <div className="summary__stat" role="listitem">
          <div className="summary__stat-value">{accuracy}%</div>
          <div className="summary__stat-label">Accuracy</div>
        </div>
        <div className="summary__stat" role="listitem">
          <div className="summary__stat-value">
            {stats.correct}/{total}
          </div>
          <div className="summary__stat-label">Correct</div>
        </div>
      </div>

      {shown && (
        <button
          type="button"
          className="juicy-btn juicy-btn--primary"
          onClick={onContinue}
          autoFocus
        >
          Continue
        </button>
      )}
    </div>
  );
}
