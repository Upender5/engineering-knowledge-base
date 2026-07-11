---
id: terraform
name: Terraform
record_type: technology
category: infrastructure-platform
subcategory: infrastructure-as-code
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://developer.hashicorp.com/terraform/docs
---

# Terraform

## Overview

A declarative infrastructure-as-code tool with a broad provider ecosystem and state-based planning.

## Best fit

- Multi-provider provisioning
- repeatable cloud infrastructure
- policy-driven workflows

## Avoid or reconsider when

- Teams unable to secure and govern state
- configuration better handled by native controllers

## Strengths

- Large provider ecosystem
- plan workflow
- mature modules

## Limitations and trade-offs

- State management
- provider drift
- license and ecosystem considerations

## Operations

Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.

## Security

Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.

## Alternatives

- OpenTofu
- Pulumi
- cloud-native templates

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
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Terraform documentation](https://developer.hashicorp.com/terraform/docs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
