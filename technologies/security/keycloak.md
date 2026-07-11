---
id: keycloak
name: Keycloak
record_type: technology
category: security
subcategory: identity-access-management
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://www.keycloak.org/documentation
---

# Keycloak

## Overview

An open-source identity and access-management server supporting OIDC SAML federation and centralized administration.

## Best fit

- Self-hosted SSO
- enterprise federation
- teams needing identity ownership

## Avoid or reconsider when

- Small products better served by managed identity
- teams unable to operate a critical stateful service

## Strengths

- Standards support
- feature depth
- open source
- extensibility

## Limitations and trade-offs

- Upgrade and cluster operations
- customization complexity
- critical availability requirements

## Operations

Use threat modeling, least privilege, key rotation, audit logging, secure defaults, patching, and independent verification appropriate to the component.

## Security

Security depends on correct protocol and product configuration. Prefer maintained libraries, tested defaults, separation of duties, and independent control verification.

## Alternatives

- Auth0
- Microsoft Entra ID
- Amazon Cognito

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
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **90/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Keycloak documentation](https://www.keycloak.org/documentation)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
