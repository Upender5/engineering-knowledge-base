# Core Technology Scoring Model

## Purpose

The model provides a consistent production-readiness baseline for all records. It is deliberately technology-agnostic so the same dimensions and formula can be used across the catalog.

It does not claim that unlike categories are interchangeable. PostgreSQL should not be ranked against Kubernetes, for example. Scores support transparent comparison and scenario-specific reweighting; they do not replace engineering judgment.

## Scale

Every dimension is scored from 1 to 5:

| Score | Meaning |
|---:|---|
| 1 | Major gaps, narrow applicability, or unusually high risk |
| 2 | Below-average readiness; substantial constraints or specialist effort |
| 3 | Viable with material trade-offs |
| 4 | Strong production option with manageable trade-offs |
| 5 | Excellent, mature, and broadly proven for its intended role |

## Dimensions and fixed weights

| Dimension | Weight | What it measures |
|---|---:|---|
| Maturity | 10% | Stability, lifecycle clarity, and production history |
| Ecosystem | 10% | Libraries, integrations, vendors, and community depth |
| Developer experience | 10% | Documentation, tooling, feedback loops, and maintainability |
| Performance efficiency | 10% | Ability to meet its intended workload efficiently |
| Scalability | 10% | Capacity to grow without disproportionate redesign |
| Operability | 10% | Deployment, upgrades, diagnostics, recovery, and routine operations |
| Security and governance | 10% | Security controls, patching, auditability, and governance support |
| Portability and lock-in | 10% | Deployment choice, standards alignment, and migration friction |
| Cost efficiency | 10% | License, infrastructure, staffing, and operational cost profile |
| Future outlook | 10% | Maintainer activity, ecosystem direction, and likely continued relevance |

All dimensions have the same weight in baseline version `1.0.0`.

## Formula

```text
baseline_score = round((sum of 10 dimension scores / 50) * 100)
```

The result is an integer from 20 to 100. The generator calculates it; source data never stores a hand-edited total.

## Interpretation

| Total | Baseline interpretation |
|---:|---|
| 90–100 | Exceptional general production readiness |
| 80–89 | Strong production option |
| 70–79 | Solid but context-sensitive |
| 60–69 | Specialist or trade-off-heavy choice |
| 20–59 | Narrow, emerging, legacy, or high-friction choice |

## Scenario-specific recommendation model

For an actual recommendation:

1. Apply hard exclusions first: compliance, platform, consistency, latency, budget, skills, and lifecycle constraints.
2. Replace equal weights with scenario weights totaling 100%.
3. Attach evidence to each changed score or weight.
4. Calculate alternatives using the same scenario.
5. Report rejected options, uncertainty, evidence freshness, and confidence.

Baseline scores must not be presented as benchmark results. They are reviewable engineering judgments based on the documented strengths, limitations, and source material as of the record's verification date.

