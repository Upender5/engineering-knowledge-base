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

## Candidate stack score

The recommendation engine scores a complete candidate stack, not only an isolated language or framework.

```text
candidate_score = constraint_gate × (
  0.60 × dimension_fit
  + 0.15 × team_fit
  + 0.10 × delivery_fit
  + 0.10 × stack_compatibility
  + 0.05 × evidence_confidence
)
```

All component values are normalized to 0–100.

### Constraint gate

- `1.0`: no hard constraint is violated.
- `0.75`: a material requirement is unresolved and must be confirmed.
- `0.0`: the candidate violates a non-negotiable requirement and is reported as excluded.

Hard constraints include required platform support, prohibited licenses, data residency, unsupported compliance requirements, mandatory runtime compatibility, and absolute budget or latency ceilings.

### Dimension fit — 60%

The ten technology dimensions remain the canonical technical vocabulary. Question answers create scenario weights totaling 100%. The weighted score is calculated for every technology in the stack and combined using role weights.

Default role weights for a web application are:

| Stack role | Weight |
|---|---:|
| Language and runtime | 20% |
| Application framework | 20% |
| Primary database | 20% |
| Infrastructure and deployment | 15% |
| Security and identity | 10% |
| Observability | 5% |
| Testing and delivery | 10% |

Role weights change with product type. A data platform, embedded system, mobile application, or AI workload must not reuse web-application role weights blindly.

### Team fit — 15%

Team fit uses current skills, hiring availability, learning time, maintainability, ownership, and on-call capability. Existing expertise is an advantage, not an automatic winner.

### Delivery fit — 10%

Delivery fit covers deadline, prototype versus long-lived system, migration effort, integration effort, and the cost of reaching production safely.

### Stack compatibility — 10%

Compatibility is calculated from relationships among the language, framework, database, cloud, deployment, security, observability, and testing tools. Individually strong technologies can form a weak stack when their integration is immature or unusually complex.

### Evidence confidence — 5%

Confidence reflects evidence coverage, freshness, source quality, and reviewer status. Missing evidence lowers confidence; it must never be replaced by confident wording.

## Recommendation tracks

Every scenario produces two independently scored tracks:

1. **Preferred track** — starts with the technology selected by the user and finds the strongest compatible configuration around it.
2. **Best-fit alternative** — searches the eligible candidate set without forcing the user's initial preference.

If both tracks resolve to the same stack, EIP reports one recommendation and explains why the preference is also the best fit. If they differ, EIP presents both with the same scoring model and leaves the final choice to the user.

## Decision output contract

Each track reports:

- complete proposed stack;
- total score and component breakdown;
- confidence and evidence freshness;
- requirements satisfied and missed;
- hard constraints and warnings;
- team, delivery, operations, and cost impact;
- risks and mitigations;
- rejected alternatives and reasons;
- unanswered questions most likely to change the result.

The engine may recommend, warn, or exclude. It must not silently replace the user's choice or claim that one technology is universally best.
