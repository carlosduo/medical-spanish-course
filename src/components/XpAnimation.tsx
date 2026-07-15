interface XpAnimationProps {
  amount: number;
  onDone: () => void;
}

export function XpAnimation({ amount, onDone }: XpAnimationProps) {
  return (
    <div
      className="xp-popup"
      role="status"
      aria-live="polite"
      aria-label={`Earned ${amount} XP`}
      onAnimationEnd={onDone}
    >
      +{amount} XP
    </div>
  );
}
