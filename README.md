# Engineering Knowledge Base

A structured, evidence-oriented catalog of core software-engineering technologies for the Engineering Intelligence Platform (EIP).

This repository contains technology research only. It does not contain the EIP application, a selected EIP implementation stack, market research, or product architecture.

## Branch responsibilities

- `main`: the Engineering Intelligence Platform (EIP) application.
- `engineering-knowledge-base`: technology records, scoring rules, decision questions, recommendation logic, evidence, and analytics.

The knowledge-base branch never makes the final technology decision for the user. It scores both the user's preferred stack and the strongest evidence-based alternative, explains their trade-offs, and lets the user choose.

## Coverage

The initial baseline covers programming languages and runtimes, frontend and backend frameworks, databases, caches, messaging and streaming, search and vector retrieval, infrastructure, cloud platforms, observability, security foundations, testing, CI/CD, and architecture patterns.

Every technology is generated from the same source schema, rendered with the same documentation template, and evaluated with the same scoring model.

## Important scoring warning

The score is a scenario-neutral **production-readiness baseline**, not a universal ranking. Compare technologies within a relevant category, then re-score against a real project's requirements. A lower baseline can still be the correct choice for a particular workload.

For real recommendations, EIP converts discovery answers into constraints, scenario weights, team and delivery fit, stack compatibility, and evidence confidence. See [Recommendation Engine](./methodology/RECOMMENDATION_ENGINE.md).

## Repository structure

```text
engineering-knowledge-base/
|-- data/core-technologies.csv       # canonical source data
|-- methodology/
|   |-- TECHNOLOGY_TEMPLATE.md       # exact template used for every entry
|   |-- SCORING_MODEL.md              # baseline and scenario scoring rules
|   |-- QUESTIONNAIRE.md              # questions converted into decision inputs
|   |-- RECOMMENDATION_ENGINE.md      # preferred-versus-best-fit workflow
|   `-- STACK_SCORING_EXAMPLE.md      # Java versus Python worked example
|-- technologies/                    # generated technology records by category
|-- CATALOG.md                        # generated catalog and score index
`-- scripts/
    |-- build.ps1                     # deterministic documentation generator
    `-- validate.ps1                  # schema and output validator
```

## Analytics dashboard

The interactive React dashboard lives in `dashboard/`. It reads the canonical CSV during development and builds, then provides executive KPIs, category and dimension analysis, top/bottom ranking, Pareto analysis, a correlation matrix, anomaly detection, filters, drill-down, CSV export, print-to-PDF, responsive layout, and dark mode.

See [Dashboard analytics guide](./docs/DASHBOARD_ANALYTICS.md) for the dataset audit, chart rationale, advanced-analysis coverage, limitations, and recommendations.

## Build and validate

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/build.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/validate.ps1
```

## Research status

Records are marked `baseline`. They contain a useful first-pass description, primary starting source, comparison guidance, and consistent scores. Before a record drives an automated production recommendation, its material claims should receive claim-level citations, version/lifecycle verification, and peer review.
