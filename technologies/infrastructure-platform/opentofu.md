---
id: opentofu
name: OpenTofu
record_type: technology
category: infrastructure-platform
subcategory: infrastructure-as-code
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://opentofu.org/docs/
---

# OpenTofu

## Overview

An open-source Terraform-compatible infrastructure-as-code project under Linux Foundation governance.

## Best fit

- Teams wanting open governance and Terraform-style workflows

## Avoid or reconsider when

- Organizations depending on unsupported proprietary Terraform features

## Strengths

- Open governance
- familiar workflow
- provider compatibility

## Limitations and trade-offs

- Younger project
- compatibility divergence risk
- smaller commercial ecosystem

## Operations

Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.

## Security

Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.

## Alternatives

- Terraform
- Pulumi
- Crossplane

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 3 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **86/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [OpenTofu documentation](https://opentofu.org/docs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
