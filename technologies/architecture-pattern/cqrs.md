---
id: cqrs
name: CQRS
record_type: pattern
category: architecture-pattern
subcategory: data-access-pattern
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://learn.microsoft.com/azure/architecture/patterns/cqrs
---

# CQRS

## Overview

A pattern separating command models that change state from query models optimized for reads.

## Best fit

- Different read and write models
- highly optimized queries
- event-sourced or complex domains

## Avoid or reconsider when

- Ordinary CRUD
- small teams
- systems unable to handle synchronization and eventual consistency

## Strengths

- Independent model optimization
- clear intent
- scaling flexibility

## Limitations and trade-offs

- Duplicate models
- consistency complexity
- substantial implementation and operations cost

## Operations

Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.

## Security

Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.

## Alternatives

- Traditional CRUD
- materialized views
- event sourcing with unified APIs

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 2 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 4 | 10% |
| **Total** | **80/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [CQRS pattern](https://learn.microsoft.com/azure/architecture/patterns/cqrs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
