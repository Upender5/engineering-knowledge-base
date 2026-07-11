---
id: aws
name: Amazon Web Services
record_type: platform
category: cloud-platform
subcategory: public-cloud
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.aws.amazon.com/
---

# Amazon Web Services

## Overview

A broad public-cloud platform spanning compute storage networking databases analytics security and managed services.

## Best fit

- Organizations needing the broadest service catalog
- global cloud scale
- AWS ecosystem

## Avoid or reconsider when

- Strong multi-cloud portability requirements
- teams unable to govern service and cost complexity

## Strengths

- Service breadth
- global reach
- mature ecosystem
- deep managed services

## Limitations and trade-offs

- Complexity
- cost management
- service coupling and lock-in

## Operations

Establish landing zones, account/project structure, quotas, networking, cost controls, service ownership, backup, and multi-region recovery policy.

## Security

Make IAM, organization policy, network boundaries, logging, encryption, secret management, and continuous configuration assessment foundational controls.

## Alternatives

- Microsoft Azure
- Google Cloud
- private cloud

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 3 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 2 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [AWS documentation](https://docs.aws.amazon.com/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
