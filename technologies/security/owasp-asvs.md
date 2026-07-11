---
id: owasp-asvs
name: OWASP ASVS
record_type: standard
category: security
subcategory: application-security-standard
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://owasp.org/www-project-application-security-verification-standard/
---

# OWASP ASVS

## Overview

A verification standard defining testable application-security requirements at multiple assurance levels.

## Best fit

- Security requirements
- architecture review
- procurement
- verification checklists

## Avoid or reconsider when

- Using it as a substitute for threat modeling or risk-specific controls

## Strengths

- Vendor-neutral
- testable controls
- wide recognition
- structured assurance levels

## Limitations and trade-offs

- Requires tailoring and skilled verification
- not a tool or certification by itself

## Operations

Use threat modeling, least privilege, key rotation, audit logging, secure defaults, patching, and independent verification appropriate to the component.

## Security

Security depends on correct protocol and product configuration. Prefer maintained libraries, tested defaults, separation of duties, and independent control verification.

## Alternatives

- NIST SSDF
- OWASP SAMM
- organization-specific control catalogs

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

- Primary starting source: [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
