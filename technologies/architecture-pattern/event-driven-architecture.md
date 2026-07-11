---
id: event-driven-architecture
name: Event-Driven Architecture
record_type: pattern
category: architecture-pattern
subcategory: integration-architecture
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://learn.microsoft.com/azure/architecture/guide/architecture-styles/event-driven
---

# Event-Driven Architecture

## Overview

An architecture in which components publish and react to events to decouple workflows and support asynchronous processing.

## Best fit

- Asynchronous workflows
- integration
- stream processing
- loose temporal coupling

## Avoid or reconsider when

- Simple synchronous CRUD
- teams unable to manage schemas retries and eventual consistency

## Strengths

- Decoupling
- scalability
- extensible workflows
- resilience opportunities

## Limitations and trade-offs

- Debugging and consistency complexity
- duplicate and ordering handling
- schema governance

## Operations

Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.

## Security

Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.

## Alternatives

- Request-response
- workflow orchestration
- batch integration

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 3 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Event-driven architecture style](https://learn.microsoft.com/azure/architecture/guide/architecture-styles/event-driven)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
