---
id: cypress
name: Cypress
record_type: technology
category: testing-quality
subcategory: end-to-end-testing
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.cypress.io/
---

# Cypress

## Overview

A developer-focused web testing framework with an interactive runner and browser-oriented debugging.

## Best fit

- Frontend E2E and component tests
- teams prioritizing local debugging experience

## Avoid or reconsider when

- Multi-tab or deep browser automation scenarios better served by Playwright
- non-web testing

## Strengths

- Excellent debugging
- approachable API
- strong frontend ecosystem

## Limitations and trade-offs

- Execution model constraints
- CI scale and cloud features can add cost

## Operations

Define test ownership, deterministic environments, failure triage, coverage intent, flake controls, and execution in CI with retained evidence.

## Security

Keep production secrets and personal data out of test fixtures, isolate runners, pin dependencies, validate downloaded browsers/tools, and protect reports and artifacts.

## Alternatives

- Playwright
- Selenium
- WebdriverIO

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Cypress documentation](https://docs.cypress.io/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
