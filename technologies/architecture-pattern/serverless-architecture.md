---
id: serverless-architecture
name: Serverless Architecture
record_type: pattern
category: architecture-pattern
subcategory: deployment-architecture
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/
---

# Serverless Architecture

## Overview

An architecture based on managed services and event-triggered compute with consumption-oriented scaling.

## Best fit

- Bursty workloads
- event processing
- small teams
- rapid managed-service delivery

## Avoid or reconsider when

- Steady high utilization
- strict portability
- long-running or specialized runtime workloads

## Strengths

- Low infrastructure operations
- automatic scaling
- fine-grained cost at low use

## Limitations and trade-offs

- Vendor coupling
- cold starts
- distributed observability
- cost can rise at scale

## Operations

Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.

## Security

Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.

## Alternatives

- Containers
- managed application platforms
- Kubernetes

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 5 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 2 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [AWS Serverless Applications Lens](https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
