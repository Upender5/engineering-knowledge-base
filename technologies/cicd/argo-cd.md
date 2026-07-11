---
id: argo-cd
name: Argo CD
record_type: technology
category: cicd
subcategory: gitops-delivery
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://argo-cd.readthedocs.io/
---

# Argo CD

## Overview

A declarative GitOps continuous-delivery controller for Kubernetes.

## Best fit

- Kubernetes delivery
- Git-controlled desired state
- multi-cluster deployment

## Avoid or reconsider when

- Non-Kubernetes platforms
- teams without GitOps operating discipline

## Strengths

- Declarative reconciliation
- clear drift visibility
- Kubernetes-native ecosystem

## Limitations and trade-offs

- Kubernetes-only
- repository and secret design complexity
- controller is critical infrastructure

## Operations

Protect credentials and deployment environments, pin dependencies, make pipelines reproducible, retain provenance, and test rollback and recovery paths.

## Security

Use short-lived credentials, protected branches/environments, isolated runners, signed provenance, pinned actions/images, approval gates, and tamper-evident audit logs.

## Alternatives

- Flux
- Spinnaker
- GitLab Kubernetes agent

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **90/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Argo CD documentation](https://argo-cd.readthedocs.io/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
