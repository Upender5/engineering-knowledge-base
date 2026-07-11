---
id: ansible
name: Ansible
record_type: technology
category: infrastructure-platform
subcategory: configuration-management
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.ansible.com/
---

# Ansible

## Overview

An agentless automation tool for configuration management orchestration and procedural infrastructure tasks.

## Best fit

- Server configuration
- operational runbooks
- heterogeneous environments

## Avoid or reconsider when

- Highly dynamic immutable infrastructure needing continuous declarative reconciliation

## Strengths

- Agentless operation
- readable playbooks
- large module ecosystem

## Limitations and trade-offs

- Idempotency varies
- large inventories can be slow
- procedural drift

## Operations

Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.

## Security

Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.

## Alternatives

- Salt
- Chef
- Puppet

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 3 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 4 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Ansible documentation](https://docs.ansible.com/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
