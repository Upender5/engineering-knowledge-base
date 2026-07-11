---
id: modular-monolith
name: Modular Monolith
record_type: pattern
category: architecture-pattern
subcategory: application-architecture
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
---

# Modular Monolith

## Overview

An application architecture that keeps deployment unified while enforcing explicit internal module boundaries.

## Best fit

- Early and mid-scale products
- small teams
- complex domains without distributed-system need

## Avoid or reconsider when

- Modules requiring independent scaling or hard isolation
- organizations unable to enforce boundaries

## Strengths

- Low operational complexity
- transactional simplicity
- straightforward development

## Limitations and trade-offs

- Boundary erosion risk
- single deployment cadence
- eventual extraction may be difficult

## Operations

Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.

## Security

Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.

## Alternatives

- Microservices
- service-oriented architecture
- layered monolith

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 4 | 10% |
| Operability | 5 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **94/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Common web application architectures](https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
