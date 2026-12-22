export type RiskLevel = 'Low' | 'Moderate' | 'High';

export type ModuleId =
  | 'overview'
  | 'market-intelligence'
  | 'risk-compliance'
  | 'pricing-evaluation'
  | 'operations-assistant'
  | 'forecast-scenarios'
  | 'network';

export interface MarketScoreBreakdown {
  demand: number;
  tariffAdvantage: number;
  paymentReliability: number;
  logistics: number;
}

export interface MarketEntry {
  country: string;
  countryCode: string;
  region: string;
  score: number;
  reason: string;
  whyThisRecommendation: string;
  demand: string;
  demandTrend: 'up' | 'stable' | 'down';
  tariffAdvantage: string;
  paymentReliability: string;
  logistics: string;
  entryBarrier: RiskLevel;
  marketSize: string;
  yoyGrowth: string;
  scoreBreakdown: MarketScoreBreakdown;
}

export interface RiskSnapshot {
  overallRisk: RiskLevel;
  tariffRisk: RiskLevel;
  sanctionsExposure: RiskLevel;
  documentationComplexity: RiskLevel;
  regulatoryChangeAlert: string;
  attentionPoints: string[];
}

export interface RequiredDoc {
  id: string;
  name: string;
  code: string;
  mandatory: boolean;
  issuingAuthority: string;
  notes: string;
}

export interface RegulatoryAlert {
  id: string;
  title: string;
  jurisdiction: string;
  severity: RiskLevel;
  effectiveDate: string;
  summary: string;
}

export interface PartnerBenchmark {
  name: string;
  country: string;
  type: 'Buyer' | 'Supplier';
  riskScore: number;
  creditRating: string;
  paymentTerms: string;
  note: string;
}

export interface EvaluationCriterion {
  criterion: string;
  weight: string;
  benchmark: string;
  status: RiskLevel;
}

export interface IncotermOption {
  code: string;
  name: string;
  recommendedFor: string;
  riskTransfer: string;
  tradeOff: string;
  isPrimary?: boolean;
}

export interface LogisticsOption {
  mode: 'Sea Freight' | 'Road Freight' | 'Air Freight' | 'Rail / Multimodal';
  transitTime: string;
  costEstimate: string;
  reliability: string;
  bestFor: string;
}

export interface ForecastScenario {
  name: 'Base' | 'Upside' | 'Downside';
  probability: string;
  demandChange: string;
  marginImpact: string;
  summary: string;
  drivers: string[];
}

export interface TradeProductRecord {
  id: string;
  name: string;
  hsCode: string;
  category: string;
  aliases: string[];
  unit: string;
  overview: {
    insight: string;
    topMarkets: MarketEntry[];
    riskSnapshot: RiskSnapshot;
  };
  marketIntelligence: {
    insight: string;
    markets: MarketEntry[];
  };
  riskCompliance: {
    insight: string;
    overallRisk: RiskLevel;
    tariffRate: string;
    sanctionsStatus: string;
    requiredDocs: RequiredDoc[];
    regulatoryAlerts: RegulatoryAlert[];
    attentionPoints: string[];
  };
  pricingEvaluation: {
    insight: string;
    benchmarkRange: string;
    fobAverage: string;
    marginRisk: RiskLevel;
    buyerRiskScore: number;
    supplierRiskScore: number;
    partners: PartnerBenchmark[];
    evaluationCriteria: EvaluationCriterion[];
  };
  operationsAssistant: {
    insight: string;
    documentChecklist: RequiredDoc[];
    recommendedIncoterms: IncotermOption[];
    logisticsOptions: LogisticsOption[];
  };
  forecastScenarios: {
    insight: string;
    demandOutlook: string;
    freightTrend: string;
    fxSensitivity: RiskLevel;
    scenarios: ForecastScenario[];
  };
}

export interface QueryMatchResult {
  record: TradeProductRecord;
  isExactMatch: boolean;
  matchedQuery: string;
}
