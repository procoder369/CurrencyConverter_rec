# Graph Report - CurrencyConverter_rec  (2026-12-22)

## Corpus Check
- Corpus is ~1,814 words - fits in a single context window. You may not need a graph.

## Summary
- 53 nodes · 91 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Currency Inputs & Constants
- App Entry & Converter Logic
- Vite Build Tooling
- Result Display & Formatting
- Package Metadata
- Exchange Rate API & Hook
- NPM Scripts
- React DOM Dependency
- HTML Mount Entry

## God Nodes (most connected - your core abstractions)
1. `CurrencyConverter()` - 8 edges
2. `react` - 6 edges
3. `ResultCard()` - 5 edges
4. `getCurrencyMeta()` - 5 edges
5. `scripts` - 4 edges
6. `fetchExchangeRates()` - 4 edges
7. `AmountInput()` - 4 edges
8. `CurrencySelect()` - 4 edges
9. `useExchangeRates()` - 4 edges
10. `react-dom` - 3 edges

## Surprising Connections (you probably didn't know these)
- `CurrencyConverter()` --calls--> `AmountInput()`  [EXTRACTED]
  src/components/CurrencyConverter.jsx → src/components/AmountInput.jsx
- `CurrencyConverter()` --calls--> `CurrencySelect()`  [EXTRACTED]
  src/components/CurrencyConverter.jsx → src/components/CurrencySelect.jsx
- `CurrencyConverter()` --calls--> `ResultCard()`  [EXTRACTED]
  src/components/CurrencyConverter.jsx → src/components/ResultCard.jsx
- `CurrencyConverter()` --calls--> `useExchangeRates()`  [EXTRACTED]
  src/components/CurrencyConverter.jsx → src/hooks/useExchangeRates.js
- `App()` --calls--> `CurrencyConverter()`  [EXTRACTED]
  src/App.jsx → src/components/CurrencyConverter.jsx

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "Currency Inputs & Constants"
Cohesion: 0.32
Nodes (9): AmountInput(), CurrencySelect(), CURRENCIES, CURRENCY_MAP, DEFAULT_AMOUNT, DEFAULT_FROM_CURRENCY, DEFAULT_TO_CURRENCY, getCurrencyMeta() (+1 more)

### Community 1 - "App Entry & Converter Logic"
Cohesion: 0.31
Nodes (5): react@^19.0.0, react, App(), CurrencyConverter(), useCurrencyConverter()

### Community 2 - "Vite Build Tooling"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.2.0, @vitejs/plugin-react@^4.3.4, vite, @vitejs/plugin-react

### Community 3 - "Result Display & Formatting"
Cohesion: 0.60
Nodes (3): ResultCard(), formatCurrency(), formatExchangeRate()

### Community 4 - "Package Metadata"
Cohesion: 0.40
Nodes (4): name, private, type, version

### Community 5 - "Exchange Rate API & Hook"
Cohesion: 0.70
Nodes (3): buildRatesUrl(), fetchExchangeRates(), useExchangeRates()

### Community 6 - "NPM Scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

### Community 7 - "React DOM Dependency"
Cohesion: 0.67
Nodes (3): dependencies, react-dom@^19.0.0, react-dom

## Knowledge Gaps
- **2 isolated node(s):** `Currency Converter HTML Entry`, `DOM Root Mount Point (#root)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 12 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App Entry & Converter Logic` to `Currency Inputs & Constants`, `Package Metadata`, `Exchange Rate API & Hook`?**
  _High betweenness centrality (0.433) - this node is a cross-community bridge._
- **What connects `Currency Converter HTML Entry`, `DOM Root Mount Point (#root)` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `scripts` connect `NPM Scripts` to `Package Metadata`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `react-dom` connect `React DOM Dependency` to `App Entry & Converter Logic`, `Package Metadata`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._