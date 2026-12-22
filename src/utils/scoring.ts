import { RiskLevel, TradeProductRecord, QueryMatchResult } from '../types/trade';

/**
 * Deterministic color styling for Opportunity Scores (0-100, higher is better):
 * 80+ = Green | 65-79 = Yellow/Amber | <65 = Orange/Red
 */
export function getScoreStyles(score: number) {
  if (score >= 80) {
    return {
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      solid: 'bg-emerald-600 text-white',
      bar: 'bg-emerald-500',
      text: 'text-emerald-700',
      label: 'Strong Opportunity',
    };
  }
  if (score >= 65) {
    return {
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      solid: 'bg-amber-500 text-white',
      bar: 'bg-amber-500',
      text: 'text-amber-700',
      label: 'Moderate Opportunity',
    };
  }
  return {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    solid: 'bg-rose-600 text-white',
    bar: 'bg-rose-500',
    text: 'text-rose-700',
    label: 'Challenging',
  };
}

/**
 * Deterministic color styling for Risk Levels (lower is better):
 * Low = Green | Moderate = Yellow/Amber | High = Orange/Red
 */
export function getRiskStyles(risk: RiskLevel) {
  switch (risk) {
    case 'Low':
      return {
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
        text: 'text-emerald-700',
      };
    case 'Moderate':
      return {
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
        text: 'text-amber-700',
      };
    case 'High':
      return {
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        dot: 'bg-rose-500',
        text: 'text-rose-700',
      };
  }
}

/**
 * Matches a user query (product name, HS code, or free text) against the mock dataset.
 * Provides a clean fallback match when no exact alias matches.
 */
export function matchTradeQuery(
  rawQuery: string,
  records: TradeProductRecord[]
): QueryMatchResult {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) {
    return {
      record: records[0],
      isExactMatch: true,
      matchedQuery: records[0].name,
    };
  }

  // Strip parenthetical HS hints like "EV battery packs (HS 8507.60)" -> "ev battery packs" & "8507.60"
  const hsMatch = normalized.match(/\b(\d{4}(?:\.\d{2})?)\b/);
  const cleanedName = normalized.replace(/\([^)]*\)/g, '').trim();

  // 1. Direct match on name, HS code, or aliases
  for (const record of records) {
    const hsCompact = record.hsCode.toLowerCase().replace(/\s+/g, '');
    const hsDigits = record.hsCode.toLowerCase().replace(/^hs\s*/i, '').trim();
    const qCompact = normalized.replace(/\s+/g, '');
    if (
      record.name.toLowerCase() === normalized ||
      record.name.toLowerCase() === cleanedName ||
      record.hsCode.toLowerCase() === normalized ||
      (hsMatch && hsDigits === hsMatch[1]) ||
      hsCompact === qCompact ||
      record.aliases.some(
        (a) => a.toLowerCase() === normalized || a.toLowerCase() === cleanedName
      )
    ) {
      return { record, isExactMatch: true, matchedQuery: rawQuery.trim() };
    }
  }

  // 2. Scored partial / token match on name, HS code, category, or aliases
  const tokens = normalized
    .replace(/[()]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && t !== 'hs');

  let bestRecord: TradeProductRecord | null = null;
  let bestScore = 0;

  for (const record of records) {
    const haystack = [
      record.name,
      record.hsCode,
      record.category,
      ...record.aliases,
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(normalized) || (cleanedName && haystack.includes(cleanedName))) {
      return { record, isExactMatch: true, matchedQuery: rawQuery.trim() };
    }

    const matchCount = tokens.reduce(
      (count, token) => (haystack.includes(token) ? count + 1 : count),
      0
    );
    if (matchCount > bestScore) {
      bestScore = matchCount;
      bestRecord = record;
    }
  }

  if (bestRecord && bestScore > 0) {
    return { record: bestRecord, isExactMatch: true, matchedQuery: rawQuery.trim() };
  }

  // 3. Graceful fallback to closest default category (Centrifugal pumps)
  return {
    record: records[0],
    isExactMatch: false,
    matchedQuery: rawQuery.trim(),
  };
}
