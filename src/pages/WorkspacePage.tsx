import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Database,
  DollarSign,
  Globe2,
  Info,
  LayoutDashboard,
  LineChart,
  Network,
  PackageCheck,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import mockDataRaw from '../data/mockTradeData.json';
import { ModuleId, TradeProductRecord } from '../types/trade';
import { matchTradeQuery } from '../utils/scoring';
import { OverviewView } from '../components/OverviewView';
import { MarketIntelligenceView } from '../components/modules/MarketIntelligenceView';
import { RiskComplianceView } from '../components/modules/RiskComplianceView';
import { PricingEvaluationView } from '../components/modules/PricingEvaluationView';
import { OperationsAssistantView } from '../components/modules/OperationsAssistantView';
import { ForecastScenariosView } from '../components/modules/ForecastScenariosView';
import { NetworkView } from '../components/modules/NetworkView';

const RECORDS = mockDataRaw as TradeProductRecord[];

const QUICK_CHIPS = [
  'EV battery packs (HS 8507.60)',
  'Brake calipers (HS 8708.30)',
  'Centrifugal pumps (HS 8413.70)',
  'Solar panels (HS 8541.43)',
];

const DECISION_CRITERIA = [
  'Demand Growth (35%)',
  'Tariff Advantage (25%)',
  'Payment Reliability (20%)',
  'Logistics & Transit (20%)',
  'Compliance Risk Screening',
];

const MODULE_TABS: {
  id: ModuleId;
  label: string;
  icon: typeof LayoutDashboard;
  comingSoon?: boolean;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'market-intelligence', label: 'Market Intelligence', icon: Compass },
  { id: 'risk-compliance', label: 'Risk & Compliance', icon: ShieldAlert },
  { id: 'pricing-evaluation', label: 'Pricing & Evaluation', icon: DollarSign },
  {
    id: 'operations-assistant',
    label: 'Operations Assistant',
    icon: PackageCheck,
  },
  { id: 'forecast-scenarios', label: 'Forecast & Scenarios', icon: LineChart },
  { id: 'network', label: 'Network', icon: Network, comingSoon: true },
];

export function WorkspacePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawQuery = searchParams.get('q');
  const activeQuery = rawQuery ? rawQuery.trim() : '';
  const hasActiveQuery = activeQuery.length > 0;

  const rawTab = (searchParams.get('tab') as ModuleId) || 'overview';
  const activeTab: ModuleId = MODULE_TABS.some((t) => t.id === rawTab)
    ? rawTab
    : 'overview';

  const [inputValue, setInputValue] = useState(activeQuery);
  const emptyInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(activeQuery);
  }, [activeQuery]);

  const matchResult = useMemo(
    () => matchTradeQuery(activeQuery, RECORDS),
    [activeQuery]
  );

  const { record, isExactMatch } = matchResult;

  const updateQuery = (newQuery: string) => {
    const trimmed = newQuery.trim();
    if (!trimmed) {
      if (hasActiveQuery) {
        setSearchParams({});
      } else {
        emptyInputRef.current?.focus();
      }
      return;
    }
    setSearchParams({ q: trimmed, tab: hasActiveQuery ? activeTab : 'overview' });
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateQuery(inputValue);
  };

  const handleTabChange = (tabId: ModuleId) => {
    setSearchParams({ q: activeQuery, tab: tabId });
  };

  if (!hasActiveQuery) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Minimal Empty-State Top Bar */}
        <header className="bg-white/80 backdrop-blur border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0 group"
              title="Back to TradeMind AI Landing Page"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Globe2 className="w-4 h-4 text-blue-400 group-hover:text-white" />
              </div>
              <span className="font-bold text-base tracking-tight text-slate-900">
                TradeMind <span className="text-blue-600">AI</span>
              </span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
              <Database className="w-3 h-3 text-blue-600" />
              Demo Mode
            </span>
          </div>
        </header>

        {/* Centered Perplexity / Google-Style Search Empty State */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12">
          <div className="w-full max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              TradeMind Workspace · Global Export Intelligence
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              Where should you export next?
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-8">
              Search any product or HS code to evaluate ranked target markets, tariff &amp; compliance risks, pricing benchmarks, and export operations.
            </p>

            {/* Centered Search Box */}
            <form
              onSubmit={handleSearchSubmit}
              className="w-full flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl bg-white border border-slate-300 shadow-lg shadow-slate-200/70 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all"
            >
              <div className="flex-1 flex items-center gap-3 px-3">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  ref={emptyInputRef}
                  type="text"
                  autoFocus
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter a product name, HS code, or export goal (e.g., EV battery packs, HS 8708.30, Centrifugal pumps)"
                  aria-label="Search product, HS code, or export goal"
                  className="w-full py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                Analyze Market
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick-Try Demo Chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-slate-500 mr-1">
                Quick try:
              </span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => updateQuery(chip)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 shadow-2xs transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Subtle "How TradeMind Ranks Markets" Decision Criteria Strip */}
            <div className="mt-10 pt-6 border-t border-slate-200/80">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                How TradeMind Ranks Markets
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600">
                {DECISION_CRITERIA.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span className="text-slate-300" aria-hidden="true">
                        &middot;
                      </span>
                    )}
                    <span className="font-medium text-slate-600">{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-2xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0 group"
              title="Back to TradeMind AI Landing Page"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Globe2 className="w-4 h-4 text-blue-400 group-hover:text-white" />
              </div>
              <span className="font-bold text-base tracking-tight text-slate-900">
                TradeMind <span className="text-blue-600">AI</span>
              </span>
            </Link>

            <span className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
              <Database className="w-3 h-3 text-blue-600" />
              Demo Mode
            </span>
          </div>

          {/* Active Search Input Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter a product name, HS code, or export goal..."
              aria-label="Workspace product search"
              className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent py-1"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              Analyze Market
            </button>
          </form>

          {/* Quick Demo Chips + Demo Mode Indicator */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_CHIPS.map((chip) => {
                const isActive =
                  activeQuery.trim().toLowerCase() === chip.toLowerCase();
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => updateQuery(chip)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200 ml-1 shrink-0">
              <Database className="w-3 h-3 text-blue-600" />
              Demo Mode
            </span>
          </div>
        </div>

        {/* Module Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-slate-100">
          <nav
            className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1"
            aria-label="TradeMind intelligence modules"
          >
            {MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  />
                  <span>{tab.label}</span>
                  {tab.comingSoon && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-slate-200/80 text-slate-600 shrink-0">
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Dynamic Results Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Active Product Header & Fallback Notice */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {record.name}
            </h1>
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800">
              {record.hsCode}
            </span>
            <span className="text-xs font-medium text-slate-500">
              {record.category}
            </span>
          </div>

          {!isExactMatch && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
              <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>
                Demo Dataset Mode: showing closest category match for{' '}
                <strong>&ldquo;{activeQuery}&rdquo;</strong>
              </span>
            </div>
          )}
        </div>

        {/* Active Module Content */}
        {activeTab === 'overview' && (
          <OverviewView record={record} onNavigateModule={handleTabChange} />
        )}
        {activeTab === 'market-intelligence' && (
          <MarketIntelligenceView record={record} />
        )}
        {activeTab === 'risk-compliance' && (
          <RiskComplianceView record={record} />
        )}
        {activeTab === 'pricing-evaluation' && (
          <PricingEvaluationView record={record} />
        )}
        {activeTab === 'operations-assistant' && (
          <OperationsAssistantView record={record} />
        )}
        {activeTab === 'forecast-scenarios' && (
          <ForecastScenariosView record={record} />
        )}
        {activeTab === 'network' && <NetworkView record={record} />}
      </main>
    </div>
  );
}
