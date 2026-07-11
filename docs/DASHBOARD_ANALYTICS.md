# Analytics Dashboard Guide

## Dataset audit

The dashboard reads the complete `data/core-technologies.csv` dataset.

- 71 records and 23 columns
- 14 technology categories and 5 record types
- 10 numerical scoring dimensions
- `id` is the unique identifier
- `category`, `subcategory`, and `record_type` are categorical dimensions
- no date, currency, percentage, or geographic columns
- no missing values, duplicate rows, or duplicate IDs
- `baseline_total` is derived from the ten equally weighted 1–5 dimensions

Because no date field exists, time series, moving averages, period growth, seasonality, and forecasting would manufacture a timeline that the source data does not contain. The dashboard explicitly reports these analyses as not applicable.

## Story the data tells

This is a curated technology-readiness portfolio rather than a transactional business dataset. Most entries are mature and production-capable, so the useful story is not “which technology wins?” It is:

1. where the catalog has the deepest coverage;
2. which technology families have the strongest scenario-neutral readiness;
3. which scoring dimensions create the most common trade-offs;
4. where scalability comes with added operating effort, cost, or lock-in;
5. which entries are statistical outliers that require added context.

## Why each chart was selected

### Readiness by technology family

A horizontal bar chart supports accurate comparison across 14 long category names. It shows category-level readiness without implying that unrelated technologies are substitutes.

### Portfolio capability profile

A horizontal bar chart compares the ten dimensions on one shared 1–5 scale. It makes the weakest portfolio-wide criteria immediately visible.

### Readiness score distribution

A histogram shows the shape and narrow range of the baseline scores. It explains why small rank differences should not be overinterpreted.

### Scale versus operating effort

A scatter plot exposes the relationship between scalability and operability. It helps stakeholders see when high-scale platforms demand a stronger operating model.

### Technology ranking

A toggleable horizontal ranking supports top-N and bottom-N analysis. The bottom view is framed as trade-off analysis, not a list of bad technologies.

### Coverage concentration

A Pareto chart combines category record counts with cumulative catalog coverage. It identifies the categories where evidence-review work will improve the largest portion of the knowledge base.

### Score relationship matrix

A correlation heatmap summarizes pairwise relationships among the ten scoring dimensions. Correlation is treated as exploratory evidence, not causation.

## Advanced analytics

- Top-N and bottom-N ranking
- Pareto coverage analysis
- Pearson correlation matrix
- total-score anomaly detection using an absolute z-score threshold of 1.5
- distribution analysis
- category and dimension aggregation
- scalability/operability relationship analysis

Clustering and regression are omitted from the first version because 71 curated records with ordinal 1–5 scores are too small to justify confident unsupervised segments or predictive claims.

## Business recommendations

1. Apply hard constraints before scoring: workload, compliance, team capability, latency, budget, existing stack, and deployment environment.
2. Reweight the scoring dimensions for the project scenario.
3. Require explicit operating and cost plans for low-operability or high-lock-in choices.
4. Complete claim-level citations and specialist review before automated recommendations use a record.
5. Add dated snapshots if trend analysis becomes a product requirement.

## Possible improvements

- Store dated score history to enable change, trend, and lifecycle analysis.
- Add evidence coverage, freshness, and reviewer-confidence fields.
- Add scenario profiles with versioned weights.
- Connect compatibility and alternative relationships as graph data.
- Add reproducible benchmark evidence with workload metadata.

