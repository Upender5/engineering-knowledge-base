# Engineering Knowledge Base Analytics Dashboard

An interactive React and TypeScript dashboard for `../data/core-technologies.csv`.

## Features

- Full 71-record and 23-column dataset analysis
- Executive summary and data-quality audit
- KPI cards that respond to filters
- Category readiness and score distribution charts
- Dimension profile and scalability-versus-operability analysis
- Top/bottom ranking, Pareto analysis, correlation matrix, and anomaly detection
- Search, category, record type, and readiness filters
- Sortable table and technology drill-down panel
- Filtered CSV export and print-to-PDF
- Responsive light and dark themes

## Local development

```powershell
npm install
npm run dev
```

`npm run dev` and `npm run build` synchronize the canonical CSV into the application automatically.

## Quality checks

```powershell
npm run lint
npm test
```

The test command builds the production application, verifies server-rendered dashboard content, and checks that the generated data and interaction contract remain consistent.

