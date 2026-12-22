import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Globe } from 'lucide-react';
import { TradeProductRecord } from '../../types/trade';
import { InsightBanner } from '../InsightBanner';
import { RiskBadge, ScoreBadge } from '../ScoreBadge';
import { getScoreStyles } from '../../utils/scoring';

export function MarketIntelligenceView({
  record,
}: {
  record: TradeProductRecord;
}) {
  const [expandedCode, setExpandedCode] = useState<string | null>(
    record.marketIntelligence.markets[0]?.countryCode ?? null
  );

  return (
    <div className="space-y-6">
      <InsightBanner
        title="Market Intelligence Insight"
        insight={record.marketIntelligence.insight}
        hsCode={record.hsCode}
        category={record.category}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Ranked Target Markets
          </h2>
          <p className="text-xs text-slate-500">
            Composite score weights: Demand 35% · Tariff Advantage 25% · Payment Reliability 20% · Logistics 20%
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            80+ Strong
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            65–79 Moderate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            &lt;65 Challenging
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {record.marketIntelligence.markets.map((market, idx) => {
          const isExpanded = expandedCode === market.countryCode;
          const styles = getScoreStyles(market.score);

          return (
            <div
              key={market.countryCode}
              className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <ScoreBadge score={market.score} size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-slate-400">
                        #{idx + 1}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-slate-400" />
                        {market.country}
                      </h3>
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {market.region}
                      </span>
                      <RiskBadge risk={market.entryBarrier} label="Entry Barrier" />
                    </div>
                    <p className="text-sm text-slate-700 font-medium mt-1">
                      {market.reason}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 md:text-right shrink-0">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      Import Market
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {market.marketSize}{' '}
                      <span className="text-emerald-600 font-semibold text-xs">
                        {market.yoyGrowth}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      Transit
                    </div>
                    <div className="text-sm font-semibold text-slate-800">
                      {market.logistics}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCode((prev) =>
                        prev === market.countryCode ? null : market.countryCode
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                  >
                    {isExpanded ? 'Hide Breakdown' : 'Score Breakdown'}
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Why this recommendation?
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {market.whyThisRecommendation}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                        Demand: <strong>{market.demand}</strong>
                        {market.demandTrend === 'up' && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                        Tariff: <strong>{market.tariffAdvantage}</strong>
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                        Payment: <strong>{market.paymentReliability}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        label: 'Demand Signal (35%)',
                        val: market.scoreBreakdown.demand,
                      },
                      {
                        label: 'Tariff Advantage (25%)',
                        val: market.scoreBreakdown.tariffAdvantage,
                      },
                      {
                        label: 'Payment Reliability (20%)',
                        val: market.scoreBreakdown.paymentReliability,
                      },
                      {
                        label: 'Logistics & Transit (20%)',
                        val: market.scoreBreakdown.logistics,
                      },
                    ].map((metric) => {
                      const barStyle = getScoreStyles(metric.val);
                      return (
                        <div
                          key={metric.label}
                          className="p-3 rounded-lg bg-slate-50 border border-slate-200/70"
                        >
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="font-medium text-slate-600">
                              {metric.label}
                            </span>
                            <span
                              className={`font-bold tabular-nums ${styles.text}`}
                            >
                              {metric.val}/100
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${barStyle.bar}`}
                              style={{ width: `${metric.val}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
