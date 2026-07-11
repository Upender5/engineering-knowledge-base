---
id: microservices
name: Microservices
record_type: pattern
category: architecture-pattern
subcategory: distributed-architecture
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://microservices.io/
---

# Microservices

## Overview

An architecture that organizes a system as independently deployable services aligned to business capabilities.

## Best fit

- Multiple autonomous teams
- independent scaling and release needs
- clear domain boundaries

## Avoid or reconsider when

- Small teams
- uncertain domains
- systems without strong platform and observability capability

## Strengths

- Independent deployment
- team autonomy
- fault and scale isolation

## Limitations and trade-offs

- Distributed transactions
- network failures
- high platform and governance cost

## Operations

Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.

## Security

Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.

## Alternatives

- Modular monolith
- service-oriented architecture
- serverless components

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 2 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 2 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **78/100** | **100%** |

Interpretation: **Solid but context-sensitive**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Microservices pattern](https://microservices.io/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
