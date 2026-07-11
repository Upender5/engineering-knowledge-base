---
id: hexagonal-architecture
name: Hexagonal Architecture
record_type: pattern
category: architecture-pattern
subcategory: application-architecture
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://alistair.cockburn.us/hexagonal-architecture/
---

# Hexagonal Architecture

## Overview

An application design pattern that isolates domain logic behind ports from external adapters such as databases APIs and UIs.

## Best fit

- Complex domain logic
- testability
- systems expecting infrastructure change

## Avoid or reconsider when

- Simple CRUD where abstraction cost exceeds value
- teams using interfaces without real boundaries

## Strengths

- Strong separation
- testability
- replaceable infrastructure
- domain focus

## Limitations and trade-offs

- More abstractions and mapping
- can be over-engineered
- requires boundary discipline

## Operations

Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.

## Security

Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.

## Alternatives

- Clean Architecture
- layered architecture
- vertical slices

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **86/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Hexagonal architecture](https://alistair.cockburn.us/hexagonal-architecture/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
