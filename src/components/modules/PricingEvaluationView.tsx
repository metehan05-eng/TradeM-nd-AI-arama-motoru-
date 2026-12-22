import { Building2, DollarSign } from 'lucide-react';
import { TradeProductRecord } from '../../types/trade';
import { InsightBanner } from '../InsightBanner';
import { RiskBadge, ScoreBadge } from '../ScoreBadge';

export function PricingEvaluationView({
  record,
}: {
  record: TradeProductRecord;
}) {
  const { pricingEvaluation } = record;

  return (
    <div className="space-y-6">
      <InsightBanner
        title="Pricing & Evaluation Insight"
        insight={pricingEvaluation.insight}
        hsCode={record.hsCode}
        category={record.category}
      />

      {/* Top Benchmark Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Unit Price Benchmark
          </div>
          <div className="text-xl font-bold text-slate-900 flex items-center gap-1">
            <DollarSign className="w-4 h-4 text-blue-600" />
            {pricingEvaluation.benchmarkRange}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Avg: {pricingEvaluation.fobAverage} ({record.unit})
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Margin Volatility Risk
          </div>
          <RiskBadge risk={pricingEvaluation.marginRisk} />
          <div className="text-xs text-slate-500 mt-2">
            Based on input cost &amp; ASP spread
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Buyer Reliability Score
            </div>
            <div className="text-xs text-slate-500">
              Aggregate target-market credit
            </div>
          </div>
          <ScoreBadge score={pricingEvaluation.buyerRiskScore} size="md" />
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Supplier Readiness Score
            </div>
            <div className="text-xs text-slate-500">
              Fulfillment &amp; QA consistency
            </div>
          </div>
          <ScoreBadge score={pricingEvaluation.supplierRiskScore} size="md" />
        </div>
      </div>

      {/* Partner Benchmarks & Evaluation Criteria */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-600" />
            Sample Counterparty Risk Benchmarks
          </h3>
          <div className="space-y-3">
            {pricingEvaluation.partners.map((partner) => (
              <div
                key={partner.name}
                className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {partner.name}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      {partner.country} · {partner.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{partner.note}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500 pt-0.5">
                    <span>
                      Credit: <strong className="text-slate-700">{partner.creditRating}</strong>
                    </span>
                    <span>
                      Terms: <strong className="text-slate-700">{partner.paymentTerms}</strong>
                    </span>
                  </div>
                </div>
                <div className="shrink-0">
                  <ScoreBadge score={partner.riskScore} size="md" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4">
            Margin &amp; Counterparty Evaluation Criteria
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="pb-2 font-semibold">Criterion</th>
                  <th className="pb-2 font-semibold">Weight</th>
                  <th className="pb-2 font-semibold text-right">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {pricingEvaluation.evaluationCriteria.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-3 pr-2">
                      <div className="font-semibold text-slate-900">
                        {row.criterion}
                      </div>
                      <div className="text-slate-500 mt-0.5">
                        Benchmark: {row.benchmark}
                      </div>
                    </td>
                    <td className="py-3 font-mono font-semibold text-slate-700">
                      {row.weight}
                    </td>
                    <td className="py-3 text-right">
                      <RiskBadge risk={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
