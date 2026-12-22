import { RiskLevel } from '../types/trade';
import { getRiskStyles, getScoreStyles } from '../utils/scoring';

export function ScoreBadge({
  score,
  size = 'lg',
}: {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}) {
  const styles = getScoreStyles(score);

  if (size === 'sm') {
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border tabular-nums ${styles.badge}`}
      >
        {score}
      </span>
    );
  }

  if (size === 'md') {
    return (
      <div
        className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-base font-bold border tabular-nums ${styles.badge}`}
      >
        {score}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl border-2 shrink-0 tabular-nums ${styles.badge}`}
      title={`${styles.label} (${score}/100)`}
    >
      <span className="text-2xl font-bold leading-none">{score}</span>
      <span className="text-[10px] font-medium uppercase tracking-wider mt-0.5 opacity-80">
        Score
      </span>
    </div>
  );
}

export function RiskBadge({
  risk,
  label,
}: {
  risk: RiskLevel;
  label?: string;
}) {
  const styles = getRiskStyles(risk);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles.badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
      {label ? `${label}: ${risk}` : risk}
    </span>
  );
}
