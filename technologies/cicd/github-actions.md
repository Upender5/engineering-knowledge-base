---
id: github-actions
name: GitHub Actions
record_type: service
category: cicd
subcategory: hosted-automation
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.github.com/actions
---

# GitHub Actions

## Overview

A GitHub-integrated workflow platform for CI CD repository automation and marketplace actions.

## Best fit

- GitHub-hosted repositories
- integrated pull-request checks
- standard cloud deployments

## Avoid or reconsider when

- Non-GitHub source control
- highly isolated builds without runner governance

## Strengths

- Tight GitHub integration
- large action marketplace
- easy onboarding

## Limitations and trade-offs

- Third-party action supply-chain risk
- workflow sprawl
- hosted cost and lock-in

## Operations

Protect credentials and deployment environments, pin dependencies, make pipelines reproducible, retain provenance, and test rollback and recovery paths.

## Security

Use short-lived credentials, protected branches/environments, isolated runners, signed provenance, pinned actions/images, approval gates, and tamper-evident audit logs.

## Alternatives

- GitLab CI
- Jenkins
- CircleCI

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 3 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [GitHub Actions documentation](https://docs.github.com/actions)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
