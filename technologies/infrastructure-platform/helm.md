---
id: helm
name: Helm
record_type: technology
category: infrastructure-platform
subcategory: kubernetes-package-manager
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://helm.sh/docs/
---

# Helm

## Overview

A package manager and templating system for installing and upgrading Kubernetes applications.

## Best fit

- Reusable Kubernetes deployment packages
- third-party application installation

## Avoid or reconsider when

- Simple manifests where templating adds unnecessary indirection
- non-Kubernetes deployment

## Strengths

- Large chart ecosystem
- release lifecycle
- Kubernetes standard tool

## Limitations and trade-offs

- Template debugging
- configuration sprawl
- secrets need separate handling

## Operations

Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.

## Security

Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.

## Alternatives

- Kustomize
- Jsonnet
- Kubernetes operators

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **92/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Helm documentation](https://helm.sh/docs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
