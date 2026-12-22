import { Sparkles } from 'lucide-react';

interface InsightBannerProps {
  title?: string;
  insight: string;
  hsCode?: string;
  category?: string;
}

export function InsightBanner({
  title = 'TradeMind Insight',
  insight,
  hsCode,
  category,
}: InsightBannerProps) {
  return (
    <div className="rounded-xl border border-blue-200/80 bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 text-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
            {title}
          </span>
        </div>
        {(hsCode || category) && (
          <div className="flex items-center gap-2 text-xs text-slate-300">
            {hsCode && (
              <span className="font-mono px-2 py-0.5 rounded bg-white/10 border border-white/10 text-blue-100">
                {hsCode}
              </span>
            )}
            {category && <span className="hidden sm:inline">{category}</span>}
          </div>
        )}
      </div>
      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
        {insight}
      </p>
    </div>
  );
}
