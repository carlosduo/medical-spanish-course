import type { Progress } from "../types/course";

interface HeaderProps {
  progress: Progress;
  onToggleContrast: () => void;
  onCycleTextScale: () => void;
}

export function Header({ progress, onToggleContrast, onCycleTextScale }: HeaderProps) {
  const scaleLabel =
    progress.textScale === "normal"
      ? "A"
      : progress.textScale === "large"
        ? "A+"
        : "A++";

  return (
    <header className="header" role="banner">
      <div className="header__stat" aria-label={`${progress.xp} experience points`}>
        <span className="header__stat-icon" aria-hidden="true">
          ⚡
        </span>
        <span>{progress.xp}</span>
      </div>
      <div className="header__stat" aria-label={`${progress.streak} day streak`}>
        <span className="header__stat-icon" aria-hidden="true">
          🔥
        </span>
        <span>{progress.streak}</span>
      </div>
      <div
        className="header__stat"
        aria-label={`${progress.hearts} of 5 hearts remaining`}
      >
        <span className="header__stat-icon" aria-hidden="true">
          ❤️
        </span>
        <span>{progress.hearts}</span>
      </div>
      <div className="header__settings">
        <button
          type="button"
          className="juicy-btn juicy-btn--icon"
          onClick={onToggleContrast}
          aria-pressed={progress.highContrast}
          aria-label="Toggle high contrast mode"
          title="High contrast"
        >
          ◐
        </button>
        <button
          type="button"
          className="juicy-btn juicy-btn--icon"
          onClick={onCycleTextScale}
          aria-label={`Text size: ${progress.textScale}. Click to change.`}
          title="Text size"
        >
          {scaleLabel}
        </button>
      </div>
    </header>
  );
}
