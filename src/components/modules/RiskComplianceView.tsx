import { AlertTriangle, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import { TradeProductRecord } from '../../types/trade';
import { InsightBanner } from '../InsightBanner';
import { RiskBadge } from '../ScoreBadge';

export function RiskComplianceView({
  record,
}: {
  record: TradeProductRecord;
}) {
  const { riskCompliance } = record;

  return (
    <div className="space-y-6">
      <InsightBanner
        title="Risk & Compliance Insight"
        insight={riskCompliance.insight}
        hsCode={record.hsCode}
        category={record.category}
      />

      {/* Top Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Overall Compliance Risk
          </div>
          <RiskBadge risk={riskCompliance.overallRisk} />
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Tariff Rate Summary
          </div>
          <p className="text-sm font-semibold text-slate-900">
            {riskCompliance.tariffRate}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Sanctions &amp; Screening Status
          </div>
          <p className="text-sm font-semibold text-slate-900">
            {riskCompliance.sanctionsStatus}
          </p>
        </div>
      </div>

      {/* Required Documents + Regulatory Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              Required Export &amp; Customs Documents
            </h3>
            <span className="text-xs text-slate-500">
              {riskCompliance.requiredDocs.length} documents
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {riskCompliance.requiredDocs.map((doc) => (
              <div key={doc.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-semibold text-slate-900">
                      {doc.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {doc.code}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        doc.mandatory
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {doc.mandatory ? 'Mandatory' : 'Conditional'}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 ml-6">
                  {doc.notes}{' '}
                  <span className="text-slate-400">
                    · Issuer: {doc.issuingAuthority}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Regulatory Change Alerts
            </h3>
            <div className="space-y-3">
              {riskCompliance.regulatoryAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      {alert.jurisdiction} · {alert.effectiveDate}
                    </span>
                    <RiskBadge risk={alert.severity} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {alert.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {alert.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              Compliance Attention Points
            </h3>
            <ul className="space-y-2">
              {riskCompliance.attentionPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
