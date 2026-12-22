# TradeMind AI v2 — Build Roadmap (`PROGRESS.md`)

> **Goal:** Rebuild **TradeMind AI** from scratch as an **English-only, search-engine-style B2B global trade intelligence platform** built around 5 functional layers (plus a `Coming Soon` Network layer).  
> **UI Principle:** Zero-friction Google/Perplexity-style search experience. Enter a product, HS code, or description once → inspect the **Overview** (Best Markets + Risk Snapshot) → switch seamlessly across modules while keeping the active query locked in state.

---

## 0. Core Product Rules (Do Not Violate)

1. **Single Language:** **English only** across all UI labels, tooltips, badges, insights, and mock/demo data.
2. **Two-Page Architecture:**
   - **Page 1 — Landing Page (`/`):** Clean B2B positioning, value proposition, 5-layer overview, live search preview bar (submitting redirects to `/app?q=...`), and primary CTA (`Launch Demo Workspace`).
   - **Page 2 — Search & Intelligence Workspace (`/app`):** Sticky top search bar + quick demo query chips + module tabs + dynamic results canvas.
3. **Deterministic Scores First, LLM Narrative Second:**
   - Opportunity scores (`0–100`) and risk ratings (`Low`, `Moderate`, `High`) **must** be computed deterministically from structured data (mock JSON in Phase 1, `global-trade-mcp` / live APIs in Phase 3).
   - Never ask the LLM to invent scores, tariffs, or document codes. The LLM only generates:
     - **TradeMind Insight** (1–2 sentence executive summary at the top of each view)
     - **1-line concise reasoning** under each ranked card
     - **"Why this recommendation?"** expandable breakdown
4. **Consistent Color System:**
   - **Opportunity Scores (higher is better):** `80+` = Green | `65–79` = Yellow/Amber | `<65` = Orange/Red
   - **Risk Levels (lower is better):** `Low` = Green | `Moderate` = Yellow/Amber | `High` = Orange/Red
5. **Query Persistence:** Switching between Overview and any module tab must preserve the current search query (`q`) without forcing the user to re-type or re-submit.

---

## 1. Module & Layer Mapping

| Module Tab | Corresponding Layer | Primary Output | Demo Priority |
| :--- | :--- | :--- | :--- |
| **Overview** | Entry Point | Combined `Best Markets` + `Risk Snapshot` + quick jump buttons | **Very High** |
| **Market Intelligence** | Decision | Ranked best markets, demand signals, opportunity score | **Very High** |
| **Risk & Compliance** | Compliance | Tariffs, sanctions, regulations, required documents, change alerts | **Very High** |
| **Pricing & Evaluation** | Decision | Price benchmarks, margin risk, buyer/supplier risk scores | **High** |
| **Operations Assistant** | Operations | Document checklist, Incoterms advice, basic logistics options | **Medium-High** |
| **Forecast & Scenarios** | Forecast | Demand outlook, freight & currency scenarios, geopolitical risk | **Medium** |
| **Network** | Network | Trusted partner matching & trade financing connections | **Low (Coming Soon)** |

---

## 2. Phase 1 — Foundation & Mock Data Layer (Demo Mode)

**Objective:** Build the project skeleton and a rich, realistic English dataset so the entire 2-page app works end-to-end without external API keys.

- [ ] Set up React/Vite (or existing frontend stack) with clean routing for `/` (Landing Page) and `/app` (Workspace).
- [ ] Configure Tailwind CSS with a dark/light professional B2B palette and strict semantic colors for scores and risk levels.
- [ ] Create `src/data/mockTradeData.json` containing complete structured records for at least **3 flagship demo queries**:
  - `Centrifugal pumps` (alias: `HS 8413.70`) — default hero example
  - `Cotton yarn` (alias: `HS 5205`)
  - `Solar panels` (alias: `HS 8541.43`)
- [ ] Ensure every product record includes pre-scored structured data for all 5 active modules:
  - `overview` (`insight`, `topMarkets[]`, `riskSnapshot`)
  - `marketIntelligence` (`insight`, `markets[]` with demand, tariff advantage, payment reliability, logistics, score, reason)
  - `riskCompliance` (`insight`, `overallRisk`, `tariffRate`, `sanctionsStatus`, `requiredDocs[]`, `regulatoryAlerts[]`, `attentionPoints[]`)
  - `pricingEvaluation` (`insight`, `benchmarkRange`, `marginRisk`, `buyerRiskScore`, `supplierRiskScore`, `partners[]`)
  - `operationsAssistant` (`insight`, `documentChecklist[]`, `recommendedIncoterms[]`, `logisticsOptions[]`)
  - `forecastScenarios` (`insight`, `demandOutlook`, `freightTrend`, `fxSensitivity`, `scenarios[]` for Base / Upside / Downside)
- [ ] Add a clean fallback matcher so any custom user query still resolves gracefully (showing closest category match + clear "Demo Dataset Mode" badge).

**Exit Criteria:** App starts locally with zero errors and `mockTradeData.json` cleanly supplies all 5 active modules.

---

## 3. Phase 2 — Page 1: Landing Page (`/`)

**Objective:** Create a crisp, high-trust B2B entry page in English that leads directly into the search workspace.

- [ ] Hero section with headline, concise value proposition, and an interactive **Search Bar** (`Try: Centrifugal pumps or HS 8413.70`) that navigates to `/app?q=<query>`.
- [ ] Quick-try clickable query chips directly under the hero search bar (`Centrifugal pumps`, `HS 8413.70`, `Cotton yarn`, `Solar panels`).
- [ ] Visual summary grid presenting the **5 Core Layers** (Decision, Compliance, Operations, Forecast, and Network as `Coming Soon`).
- [ ] Clean **"How It Works"** 3-step strip:
  1. Enter a product or HS code
  2. Review the AI-synthesized Overview (Best Markets + Risk Snapshot)
  3. Deep-dive across compliance, pricing, operations, and forecasts
- [ ] Primary CTA button: `Open TradeMind Workspace`.

**Exit Criteria:** Clicking any demo chip or submitting a search on `/` lands directly on `/app` with that query active and results rendered.

---

## 4. Phase 3 — Page 2: Search Workspace & Overview Screen (`/app`)

**Objective:** Deliver the signature search-engine dashboard experience with the exact layout specified for **Overview**.

- [ ] **Sticky Top Bar:** TradeMind logo (links to `/`), active search input bar, quick demo chips, and subtle `Demo Mode` indicator.
- [ ] **Module Navigation Tabs (top or left rail):**
  - `Overview`
  - `Market Intelligence`
  - `Risk & Compliance`
  - `Pricing & Evaluation`
  - `Operations Assistant`
  - `Forecast & Scenarios`
  - `Network` (disabled / `Coming Soon` badge)
- [ ] **Overview Screen Layout (Default on Search):**
  1. **Top Card — TradeMind Insight:** 1–2 sentence executive summary highlighting the best market opportunity and overall risk level.
  2. **Two-Column Main Grid (Side by Side on Desktop):**
     - **Left Column — Best Markets (Top 3–4 Country Cards):**
       - Prominent large score badge (`92`, `88`, `84`, `79`) color-coded (`80+` green, `65–79` yellow, `<65` red).
       - 1-line clear reason (e.g., `Strong demand growth + low tariff barriers`).
       - Compact metric pills (e.g., `Demand: Strong ↑ | Tariff Advantage: High | Payment Reliability: Excellent`).
       - Expandable `Why this recommendation?` / `View details` drawer or accordion.
     - **Right Column — Risk & Compliance Overview:**
       - Color-coded overall risk level pill (`Moderate`).
       - Key indicators: `Tariff Risk`, `Sanctions Exposure`, `Documentation Complexity`, `Regulatory Change Alert`.
       - Bulleted `Key Attention Points`.
  3. **Bottom Quick-Action Buttons:** Clicking preserves the current query and switches directly to the target module:
     - `View Full Market Analysis`
     - `Deep Dive: Risk & Compliance`
     - `Pricing & Buyer Evaluation`
     - `Documents & Logistics`
     - `Forecast & Scenarios`

**Exit Criteria:** Searching `Centrifugal pumps` or `HS 8413.70` instantly renders the Overview with matching country scores, risk snapshot, expandable reasoning, and working quick-action buttons.

---

## 5. Phase 4 — Deep-Dive Modules (Same Query, Deeper View)

**Objective:** Implement the 5 dedicated module views using the consistent **Insight → Ranked Cards/Table → Detailed Breakdown** pattern.

- [ ] **Market Intelligence:** Full ranked list of target markets, demand trend indicators, entry barrier labels, score breakdown bars, and expandable country details.
- [ ] **Risk & Compliance:** Tariff rate summary, sanctions/restricted party check status, required document checklist, and recent regulatory change alerts (e.g., EU monitoring).
- [ ] **Pricing & Evaluation:** Unit price benchmark range, margin risk indicator, buyer/supplier risk score cards, and evaluation criteria table.
- [ ] **Operations Assistant:** Interactive document checklist (checkable items), recommended Incoterms 2020 options with trade-offs, and basic sea/road/air logistics comparison.
- [ ] **Forecast & Scenarios:** Demand outlook summary, freight & currency sensitivity indicators, and 3-scenario cards (`Base`, `Upside`, `Downside`) with key drivers.
- [ ] **Network (Coming Soon):** Clean placeholder card explaining future trusted buyer-seller matching and digital trade financing connections.

**Exit Criteria:** Switching across all tabs keeps the active query (`q`) locked, updates the view cleanly, and shows zero empty/broken states.

---

## 6. Phase 5 — Live Backend & MCP Integration (Post-Demo Upgrade)

**Objective:** Connect the clean frontend UI to deterministic backend engines and LLM synthesis.

- [ ] Connect search endpoint to `global-trade-mcp` (HS codes, country metrics, tariffs, Incoterms 2020, sanctions checks).
- [ ] Implement deterministic scoring service (e.g., `Demand 35% + Tariff Advantage 25% + Payment Reliability 20% + Logistics 20%`).
- [ ] Pass **strictly computed JSON** to the LLM layer solely to generate:
  - `tradeMindInsight` (1–2 sentences)
  - 1-line card `reason`
  - `whyThisRecommendation` explanation
- [ ] Lock response format with strict JSON schema validation (no raw LaTeX, no hallucinated scores).
- [ ] Add loading skeletons during live search and graceful fallback to cached/demo data if an external API times out.

---

## 7. Quick Start Prompt for Antigravity

> Read `PROGRESS.md` completely. Start with **Phase 1 through Phase 3** first: build the English-only 2-page TradeMind AI v2 app (`/` Landing Page and `/app` Search Workspace) with `src/data/mockTradeData.json`, the deterministic color-coded scoring UI, the exact **Overview** two-column layout (`Best Markets` + `Risk Snapshot`), and working quick-action buttons. Keep `Network` marked as `Coming Soon`. Verify the build runs cleanly before moving to Phase 4.