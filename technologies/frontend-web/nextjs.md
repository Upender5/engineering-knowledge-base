---
id: nextjs
name: Next.js
record_type: technology
category: frontend-web
subcategory: fullstack-react-framework
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://nextjs.org/docs
---

# Next.js

## Overview

A React framework that integrates routing rendering data fetching and server capabilities for web applications.

## Best fit

- SEO-sensitive React sites
- full-stack web products
- hybrid rendering

## Avoid or reconsider when

- Non-React teams
- applications requiring strict infrastructure portability without adaptation

## Strengths

- Integrated React platform
- multiple rendering modes
- strong deployment ecosystem

## Limitations and trade-offs

- Framework churn
- complex caching and rendering semantics
- hosting coupling risks

## Operations

Control bundle size, browser compatibility, rendering strategy, accessibility, dependency updates, and client-side observability.

## Security

Treat browser input and third-party packages as untrusted; apply CSP, output encoding, dependency controls, secure session handling, and supply-chain review.

## Alternatives

- Nuxt
- SvelteKit
- Remix

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 3 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Next.js documentation](https://nextjs.org/docs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
