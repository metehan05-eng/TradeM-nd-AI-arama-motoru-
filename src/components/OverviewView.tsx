import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  DollarSign,
  LineChart,
  PackageCheck,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { ModuleId, TradeProductRecord } from '../types/trade';
import { InsightBanner } from './InsightBanner';
import { RiskBadge, ScoreBadge } from './ScoreBadge';
import { getScoreStyles } from '../utils/scoring';

interface OverviewViewProps {
  record: TradeProductRecord;
  onNavigateModule: (moduleId: ModuleId) => void;
}

export function OverviewView({ record, onNavigateModule }: OverviewViewProps) {
  const [expandedCountry, setExpandedCountry] = useState<string | null>(
    record.overview.topMarkets[0]?.countryCode ?? null
  );

  const { overview } = record;
  const { riskSnapshot } = overview;

  const toggleExpand = (code: string) => {
    setExpandedCountry((prev) => (prev === code ? null : code));
  };

  return (
    <div className="space-y-6">
      {/* 1. Top Card — TradeMind Insight */}
      <InsightBanner
        title="TradeMind Insight"
        insight={overview.insight}
        hsCode={record.hsCode}
        category={record.category}
      />

      {/* 2. Two-Column Main Grid (Side by Side on Desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column — Best Markets (Top 3-4 Country Cards) */}
        <section className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Best Markets
              </h2>
              <p className="text-xs text-slate-500">
                Deterministic opportunity ranking (0–100) for {record.name}
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Top {overview.topMarkets.length} Ranked
            </span>
          </div>

          <div className="space-y-3">
            {overview.topMarkets.map((market, index) => {
              const isExpanded = expandedCountry === market.countryCode;
              const scoreStyles = getScoreStyles(market.score);

              return (
                <div
                  key={market.countryCode}
                  className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {/* Prominent large score badge */}
                    <ScoreBadge score={market.score} size="lg" />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-semibold text-slate-400">
                            #{index + 1}
                          </span>
                          <h3 className="text-base font-bold text-slate-900">
                            {market.country}
                          </h3>
                          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                            {market.region}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-slate-500">
                          Market: <strong className="text-slate-800">{market.marketSize}</strong> ({market.yoyGrowth})
                        </span>
                      </div>

                      {/* 1-line clear reason */}
                      <p className="text-sm text-slate-700 mt-1 font-medium">
                        {market.reason}
                      </p>

                      {/* Compact metric pills */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                          Demand: <strong className="text-slate-900">{market.demand}</strong>
                          {market.demandTrend === 'up' && (
                            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
                          )}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                          Tariff Advantage: <strong className="ml-1 text-slate-900">{market.tariffAdvantage}</strong>
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                          Payment: <strong className="ml-1 text-slate-900">{market.paymentReliability}</strong>
                        </span>
                      </div>

                      {/* Expandable Why this recommendation? */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => toggleExpand(market.countryCode)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          {isExpanded ? (
                            <>
                              Hide details
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              Why this recommendation?
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>

                        {isExpanded && (
                          <div className="mt-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-700 space-y-2.5">
                            <p className="leading-relaxed">
                              {market.whyThisRecommendation}
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                              <div>
                                <div className="text-[11px] text-slate-500">Demand</div>
                                <div className="font-semibold text-slate-900 tabular-nums">
                                  {market.scoreBreakdown.demand}/100
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500">Tariff</div>
                                <div className="font-semibold text-slate-900 tabular-nums">
                                  {market.scoreBreakdown.tariffAdvantage}/100
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500">Payment</div>
                                <div className="font-semibold text-slate-900 tabular-nums">
                                  {market.scoreBreakdown.paymentReliability}/100
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500">Logistics</div>
                                <div className="font-semibold text-slate-900 tabular-nums">
                                  {market.scoreBreakdown.logistics}/100
                                </div>
                              </div>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${scoreStyles.bar}`}
                                style={{ width: `${market.score}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column — Risk & Compliance Overview */}
        <section className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Risk &amp; Compliance Overview
              </h2>
              <p className="text-xs text-slate-500">
                Tariffs, sanctions exposure &amp; regulatory snapshot
              </p>
            </div>
            <RiskBadge risk={riskSnapshot.overallRisk} label="Overall" />
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs space-y-5">
            {/* Key Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <span className="text-xs font-medium text-slate-600">
                  Tariff Risk
                </span>
                <RiskBadge risk={riskSnapshot.tariffRisk} />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <span className="text-xs font-medium text-slate-600">
                  Sanctions Exposure
                </span>
                <RiskBadge risk={riskSnapshot.sanctionsExposure} />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <span className="text-xs font-medium text-slate-600">
                  Documentation Complexity
                </span>
                <RiskBadge risk={riskSnapshot.documentationComplexity} />
              </div>
            </div>

            {/* Regulatory Change Alert */}
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                Regulatory Change Alert
              </div>
              <p className="text-xs sm:text-sm text-amber-950 font-medium leading-snug">
                {riskSnapshot.regulatoryChangeAlert}
              </p>
            </div>

            {/* Key Attention Points */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                Key Attention Points
              </h3>
              <ul className="space-y-2">
                {riskSnapshot.attentionPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Bottom Quick-Action Buttons */}
      <section className="pt-2">
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Continue Deep Dive (Query Locked: {record.name})
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateModule('market-intelligence')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 text-blue-400" />
              View Full Market Analysis
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('risk-compliance')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              Deep Dive: Risk &amp; Compliance
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('pricing-evaluation')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 transition-colors cursor-pointer"
            >
              <DollarSign className="w-4 h-4 text-emerald-600" />
              Pricing &amp; Buyer Evaluation
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('operations-assistant')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 transition-colors cursor-pointer"
            >
              <PackageCheck className="w-4 h-4 text-blue-600" />
              Documents &amp; Logistics
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('forecast-scenarios')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 transition-colors cursor-pointer"
            >
              <LineChart className="w-4 h-4 text-indigo-600" />
              Forecast &amp; Scenarios
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
