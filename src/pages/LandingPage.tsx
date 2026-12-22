import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Globe2,
  LineChart,
  Network,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const DEMO_CHIPS = [
  'EV battery packs (HS 8507.60)',
  'Brake calipers (HS 8708.30)',
  'Centrifugal pumps (HS 8413.70)',
  'Solar panels (HS 8541.43)',
];

const CORE_LAYERS = [
  {
    name: 'Decision Layer',
    modules: 'Market Intelligence · Pricing & Evaluation',
    description:
      'Deterministic 0–100 opportunity scoring across demand, tariff advantage, payment reliability, and logistics.',
    icon: Compass,
    status: 'Active',
  },
  {
    name: 'Compliance Layer',
    modules: 'Risk & Compliance',
    description:
      'Tariff schedules, sanctions & dual-use screening, mandatory export documents, and live regulatory alerts.',
    icon: ShieldCheck,
    status: 'Active',
  },
  {
    name: 'Operations Layer',
    modules: 'Operations Assistant',
    description:
      'Interactive pre-shipment document checklists, Incoterms 2020 trade-offs, and sea/road/air freight benchmarks.',
    icon: PackageCheck,
    status: 'Active',
  },
  {
    name: 'Forecast Layer',
    modules: 'Forecast & Scenarios',
    description:
      '12-month demand outlook, freight & FX sensitivity, and Base / Upside / Downside scenario modeling.',
    icon: LineChart,
    status: 'Active',
  },
  {
    name: 'Network Layer',
    modules: 'Partner Matching & Trade Finance',
    description:
      'Verified B2B buyer/supplier introductions and embedded trade credit & L/C financing connections.',
    icon: Network,
    status: 'Coming Soon',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Enter a product or HS code',
    description:
      'Search any industrial product, commodity, or HS code once—like Centrifugal pumps or HS 8413.70.',
  },
  {
    step: '02',
    title: 'Review the AI-synthesized Overview',
    description:
      'Inspect ranked Best Markets (0–100 deterministic scores) alongside an instant Risk & Compliance snapshot.',
  },
  {
    step: '03',
    title: 'Deep-dive across modules',
    description:
      'Switch seamlessly between Compliance, Pricing, Operations, and Forecasts with your active query locked.',
  },
];

export function LandingPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const target = query.trim();
    if (!target) {
      navigate('/app');
      return;
    }
    navigate(`/app?q=${encodeURIComponent(target)}`);
  };

  const handleChipClick = (chip: string) => {
    navigate(`/app?q=${encodeURIComponent(chip)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-sm">
              <Globe2 className="w-4 h-4 text-blue-400" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              TradeMind <span className="text-blue-600">AI</span>
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
              v2 Workspace
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/app')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Open TradeMind Workspace
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/80 via-white to-white pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-14 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              B2B Global Trade Intelligence · Deterministic Scoring + AI Synthesis
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4 leading-[1.15]">
              Search any product or HS code.
              <br />
              <span className="text-blue-600">Unlock global trade decisions.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Zero-friction trade intelligence for exporters and sourcing teams. Enter a product once to inspect ranked target markets, tariff &amp; sanctions risks, pricing benchmarks, and export operations.
            </p>

            {/* Hero Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl bg-white border border-slate-300 shadow-lg shadow-slate-200/60 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all"
            >
              <div className="flex-1 flex items-center gap-3 px-3">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try: Centrifugal pumps or HS 8413.70"
                  aria-label="Search product or HS code"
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

            {/* Quick-try Demo Chips */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-slate-500 mr-1">
                Quick try:
              </span>
              {DEMO_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs"
              >
                <span className="inline-block font-mono text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-semibold text-slate-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5 Core Layers Grid */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Platform Architecture
              </h2>
              <p className="text-xl font-bold text-slate-900">
                5 Core Intelligence Layers
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto"
            >
              Open TradeMind Workspace
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_LAYERS.map((layer) => {
              const Icon = layer.icon;
              const isComingSoon = layer.status === 'Coming Soon';
              return (
                <div
                  key={layer.name}
                  className={`rounded-xl border p-5 transition-colors ${
                    isComingSoon
                      ? 'bg-slate-100/70 border-slate-200/80 text-slate-600'
                      : 'bg-white border-slate-200 shadow-xs hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        isComingSoon
                          ? 'bg-slate-200 text-slate-500'
                          : 'bg-blue-50 text-blue-600 border border-blue-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        isComingSoon
                          ? 'bg-slate-200/80 text-slate-600 border-slate-300'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {layer.status}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-0.5">
                    {layer.name}
                  </h3>
                  <p className="text-xs font-medium text-blue-600 mb-2">
                    {layer.modules}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {layer.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>TradeMind AI v2 · B2B Global Trade Intelligence</span>
          <span>Deterministic Scoring Engine · Demo Dataset Mode</span>
        </div>
      </footer>
    </div>
  );
}
