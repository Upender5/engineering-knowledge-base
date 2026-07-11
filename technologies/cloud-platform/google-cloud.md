---
id: google-cloud
name: Google Cloud
record_type: platform
category: cloud-platform
subcategory: public-cloud
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://cloud.google.com/docs
---

# Google Cloud

## Overview

A public-cloud platform with strong data analytics Kubernetes networking and AI services.

## Best fit

- Data and AI platforms
- Kubernetes-centric teams
- global network workloads

## Avoid or reconsider when

- Teams needing the broadest enterprise service ecosystem
- strict multi-cloud neutrality

## Strengths

- Data and AI strengths
- strong networking
- Kubernetes heritage

## Limitations and trade-offs

- Smaller service and partner breadth in some markets
- service coupling
- cost complexity

## Operations

Establish landing zones, account/project structure, quotas, networking, cost controls, service ownership, backup, and multi-region recovery policy.

## Security

Make IAM, organization policy, network boundaries, logging, encryption, secret management, and continuous configuration assessment foundational controls.

## Alternatives

- AWS
- Azure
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
| Operability | 4 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 2 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **86/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Google Cloud documentation](https://cloud.google.com/docs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
