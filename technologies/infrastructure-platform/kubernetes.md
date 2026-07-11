---
id: kubernetes
name: Kubernetes
record_type: platform
category: infrastructure-platform
subcategory: container-orchestrator
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://kubernetes.io/docs/
---

# Kubernetes

## Overview

A declarative platform for deploying scaling and managing containerized workloads across clusters.

## Best fit

- Many services
- platform teams
- portable orchestration
- advanced availability needs

## Avoid or reconsider when

- Small applications without operations expertise
- teams seeking minimal infrastructure

## Strengths

- Powerful scheduling
- ecosystem
- declarative APIs
- cloud portability

## Limitations and trade-offs

- High operational and conceptual complexity
- cost and platform staffing

## Operations

Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.

## Security

Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.

## Alternatives

- ECS
- Nomad
- managed application platforms

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 2 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Kubernetes documentation](https://kubernetes.io/docs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
