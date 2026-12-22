import { useState } from 'react';
import { CheckSquare, Ship, Square, Truck, Plane, FileCheck2 } from 'lucide-react';
import { TradeProductRecord } from '../../types/trade';
import { InsightBanner } from '../InsightBanner';

export function OperationsAssistantView({
  record,
}: {
  record: TradeProductRecord;
}) {
  const { operationsAssistant } = record;
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = operationsAssistant.documentChecklist.filter(
    (doc) => checkedIds[doc.id]
  ).length;

  const getModeIcon = (mode: string) => {
    if (mode.includes('Sea')) return Ship;
    if (mode.includes('Air')) return Plane;
    return Truck;
  };

  return (
    <div className="space-y-6">
      <InsightBanner
        title="Operations Assistant Insight"
        insight={operationsAssistant.insight}
        hsCode={record.hsCode}
        category={record.category}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Document Checklist */}
        <div className="lg:col-span-6 rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-blue-600" />
              Pre-Shipment Document Checklist
            </h3>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              {completedCount} / {operationsAssistant.documentChecklist.length} Ready
            </span>
          </div>

          <div className="space-y-2.5">
            {operationsAssistant.documentChecklist.map((doc) => {
              const isChecked = !!checkedIds[doc.id];
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => toggleItem(doc.id)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                    isChecked
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-slate-50 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          isChecked
                            ? 'line-through text-slate-500'
                            : 'text-slate-900'
                        }`}
                      >
                        {doc.name}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                        {doc.code}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{doc.notes}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recommended Incoterms 2020 */}
        <div className="lg:col-span-6 rounded-xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Recommended Incoterms 2020 Options
          </h3>
          <div className="space-y-3">
            {operationsAssistant.recommendedIncoterms.map((term) => (
              <div
                key={term.code}
                className={`p-4 rounded-lg border ${
                  term.isPrimary
                    ? 'bg-blue-50/50 border-blue-200'
                    : 'bg-slate-50 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {term.code}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {term.name}
                    </span>
                  </div>
                  {term.isPrimary && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-700 mt-1.5">
                  <strong>Best for:</strong> {term.recommendedFor}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Risk Transfer:</strong> {term.riskTransfer}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Trade-off:</strong> {term.tradeOff}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Logistics Comparison */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Freight &amp; Logistics Mode Comparison
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {operationsAssistant.logisticsOptions.map((opt) => {
            const Icon = getModeIcon(opt.mode);
            return (
              <div
                key={opt.mode}
                className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {opt.mode}
                  </span>
                </div>
                <div className="text-xs space-y-1 pt-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Transit Time:</span>
                    <span className="font-semibold text-slate-900">
                      {opt.transitTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Est. Cost:</span>
                    <span className="font-semibold text-slate-900">
                      {opt.costEstimate}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Reliability:</span>
                    <span className="font-semibold text-slate-900">
                      {opt.reliability}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 pt-2 border-t border-slate-200/70">
                  <strong>Use when:</strong> {opt.bestFor}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
