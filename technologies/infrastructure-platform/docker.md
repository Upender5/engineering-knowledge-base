---
id: docker
name: Docker
record_type: platform
category: infrastructure-platform
subcategory: container-platform
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.docker.com/
---

# Docker

## Overview

A container build and runtime ecosystem used to package applications into reproducible portable images.

## Best fit

- Consistent development and deployment
- service isolation
- CI workloads

## Avoid or reconsider when

- Workloads requiring full virtual-machine isolation
- teams treating containers as a security boundary

## Strengths

- Ubiquitous tooling
- portable packaging
- large ecosystem

## Limitations and trade-offs

- Image and supply-chain hygiene required
- daemon and networking complexity

## Operations

Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.

## Security

Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.

## Alternatives

- Podman
- containerd
- virtual machines

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **96/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Docker documentation](https://docs.docker.com/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
