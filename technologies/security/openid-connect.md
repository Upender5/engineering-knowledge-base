---
id: openid-connect
name: OpenID Connect
record_type: standard
category: security
subcategory: identity-layer
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://openid.net/specs/openid-connect-core-1_0.html
---

# OpenID Connect

## Overview

An identity layer on OAuth 2.0 that standardizes authentication and user claims.

## Best fit

- Web and mobile login
- single sign-on
- federated identity

## Avoid or reconsider when

- Pure service authorization with no end-user identity
- custom token designs

## Strengths

- Interoperable identity
- discovery
- large provider and library support

## Limitations and trade-offs

- Protocol complexity
- claim and session design
- depends on correct OAuth usage

## Operations

Use threat modeling, least privilege, key rotation, audit logging, secure defaults, patching, and independent verification appropriate to the component.

## Security

Security depends on correct protocol and product configuration. Prefer maintained libraries, tested defaults, separation of duties, and independent control verification.

## Alternatives

- SAML
- WebAuthn with sessions
- proprietary identity APIs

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
| Security and governance | 5 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **94/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
