import { Handshake, Landmark, Network, ShieldCheck } from 'lucide-react';
import { TradeProductRecord } from '../../types/trade';

export function NetworkView({ record }: { record: TradeProductRecord }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 text-center max-w-3xl mx-auto shadow-xs">
      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center mx-auto mb-4">
        <Network className="w-6 h-6" />
      </div>
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 mb-3">
        Coming Soon · Layer 5
      </span>
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
        TradeMind Trusted Partner &amp; Finance Network
      </h2>
      <p className="text-sm text-slate-600 max-w-xl mx-auto mb-8 leading-relaxed">
        Soon you will be able to turn your <strong className="text-slate-900">{record.name} ({record.hsCode})</strong> market intelligence directly into verified buyer/supplier introductions and embedded trade financing.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <Handshake className="w-5 h-5 text-blue-600 mb-2" />
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Verified Buyer Matching
          </h3>
          <p className="text-xs text-slate-600">
            Connect with pre-screened importers in your top-scoring target countries.
          </p>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <Landmark className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Digital Trade Finance
          </h3>
          <p className="text-xs text-slate-600">
            Request L/C confirmation, export factoring, and credit insurance quotes.
          </p>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <ShieldCheck className="w-5 h-5 text-indigo-600 mb-2" />
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            KYB &amp; Compliance Pass
          </h3>
          <p className="text-xs text-slate-600">
            Share verified compliance packs and CE/origin certificates in one click.
          </p>
        </div>
      </div>
    </div>
  );
}
