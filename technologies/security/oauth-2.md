---
id: oauth-2
name: OAuth 2.0
record_type: standard
category: security
subcategory: authorization-framework
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://datatracker.ietf.org/doc/html/rfc6749
---

# OAuth 2.0

## Overview

An authorization framework enabling clients to obtain limited access to protected resources.

## Best fit

- Delegated API authorization
- third-party access
- token-based ecosystems

## Avoid or reconsider when

- Authentication without OpenID Connect
- custom flows implemented without specialist review

## Strengths

- Widely supported
- standards-based
- separates authorization roles

## Limitations and trade-offs

- Many profiles and security pitfalls
- incorrect flows create serious risk

## Operations

Use threat modeling, least privilege, key rotation, audit logging, secure defaults, patching, and independent verification appropriate to the component.

## Security

Security depends on correct protocol and product configuration. Prefer maintained libraries, tested defaults, separation of duties, and independent control verification.

## Alternatives

- Mutual TLS
- API keys for narrow internal use
- GNAP emerging

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 3 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [OAuth 2.0 RFC](https://datatracker.ietf.org/doc/html/rfc6749)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
