---
id: vault
name: HashiCorp Vault
record_type: technology
category: security
subcategory: secrets-management
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://developer.hashicorp.com/vault/docs
---

# HashiCorp Vault

## Overview

A secrets and encryption platform providing dynamic credentials key management and audited access.

## Best fit

- Central secrets management
- dynamic database credentials
- PKI and encryption workflows

## Avoid or reconsider when

- Small environments without operations capability
- simple cloud-native secret needs

## Strengths

- Strong secret lifecycle
- dynamic credentials
- audit and policy model

## Limitations and trade-offs

- High availability and unsealing complexity
- critical dependency
- license considerations

## Operations

Use threat modeling, least privilege, key rotation, audit logging, secure defaults, patching, and independent verification appropriate to the component.

## Security

Security depends on correct protocol and product configuration. Prefer maintained libraries, tested defaults, separation of duties, and independent control verification.

## Alternatives

- Cloud secret managers
- SOPS
- CyberArk

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 3 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **86/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Vault documentation](https://developer.hashicorp.com/vault/docs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
