import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { TradeProductRecord } from '../../types/trade';
import { InsightBanner } from '../InsightBanner';
import { RiskBadge } from '../ScoreBadge';

export function ForecastScenariosView({
  record,
}: {
  record: TradeProductRecord;
}) {
  const { forecastScenarios } = record;

  const getScenarioStyle = (name: 'Base' | 'Upside' | 'Downside') => {
    switch (name) {
      case 'Upside':
        return {
          border: 'border-emerald-200',
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: TrendingUp,
          iconColor: 'text-emerald-600',
        };
      case 'Downside':
        return {
          border: 'border-rose-200',
          badge: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: TrendingDown,
          iconColor: 'text-rose-600',
        };
      default:
        return {
          border: 'border-blue-200',
          badge: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: Minus,
          iconColor: 'text-blue-600',
        };
    }
  };

  return (
    <div className="space-y-6">
      <InsightBanner
        title="Forecast & Scenarios Insight"
        insight={forecastScenarios.insight}
        hsCode={record.hsCode}
        category={record.category}
      />

      {/* Macro Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            12-Month Demand Outlook
          </div>
          <div className="text-base font-bold text-slate-900">
            {forecastScenarios.demandOutlook}
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Freight Rate Trend
          </div>
          <div className="text-base font-bold text-slate-900">
            {forecastScenarios.freightTrend}
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            FX Sensitivity
          </div>
          <RiskBadge risk={forecastScenarios.fxSensitivity} />
        </div>
      </div>

      {/* 3 Scenario Cards */}
      <div>
        <h3 className="text-base font-bold text-slate-900 mb-3">
          12-Month Trade Scenarios (Base / Upside / Downside)
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {forecastScenarios.scenarios.map((scenario) => {
            const style = getScenarioStyle(scenario.name);
            const Icon = style.icon;
            return (
              <div
                key={scenario.name}
                className={`rounded-xl bg-white border ${style.border} p-5 shadow-xs flex flex-col`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${style.iconColor}`} />
                    <span className="text-base font-bold text-slate-900">
                      {scenario.name} Case
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${style.badge}`}
                  >
                    {scenario.probability} Prob.
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200/70 mb-3">
                  <div>
                    <div className="text-[11px] text-slate-500">Demand</div>
                    <div className="text-sm font-bold text-slate-900">
                      {scenario.demandChange}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">Margin Impact</div>
                    <div className="text-sm font-bold text-slate-900">
                      {scenario.marginImpact}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                  {scenario.summary}
                </p>

                <div className="mt-auto pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Key Drivers
                  </div>
                  <ul className="space-y-1.5">
                    {scenario.drivers.map((driver, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                        <span>{driver}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
