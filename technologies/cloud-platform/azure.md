---
id: azure
name: Microsoft Azure
record_type: platform
category: cloud-platform
subcategory: public-cloud
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://learn.microsoft.com/azure/
---

# Microsoft Azure

## Overview

A public-cloud platform closely integrated with Microsoft enterprise identity data developer and hybrid-cloud products.

## Best fit

- Microsoft enterprises
- hybrid cloud
- .NET and data workloads

## Avoid or reconsider when

- Organizations avoiding Microsoft coupling
- teams without Azure governance skills

## Strengths

- Enterprise integration
- hybrid capabilities
- global service catalog

## Limitations and trade-offs

- Portal and service complexity
- cost control
- product naming and lifecycle changes

## Operations

Establish landing zones, account/project structure, quotas, networking, cost controls, service ownership, backup, and multi-region recovery policy.

## Security

Make IAM, organization policy, network boundaries, logging, encryption, secret management, and continuous configuration assessment foundational controls.

## Alternatives

- AWS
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

- Primary starting source: [Azure documentation](https://learn.microsoft.com/azure/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
