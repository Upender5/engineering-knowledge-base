---
id: react
name: React
record_type: technology
category: frontend-web
subcategory: ui-library
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://react.dev/
---

# React

## Overview

A component-based JavaScript library for building interactive user interfaces.

## Best fit

- Complex interactive UIs
- large component ecosystems
- multi-platform React teams

## Avoid or reconsider when

- Simple mostly-static pages
- teams wanting a complete opinionated framework

## Strengths

- Large ecosystem
- composable model
- strong hiring market

## Limitations and trade-offs

- Requires architecture choices
- frequent ecosystem churn
- client performance can degrade

## Operations

Control bundle size, browser compatibility, rendering strategy, accessibility, dependency updates, and client-side observability.

## Security

Treat browser input and third-party packages as untrusted; apply CSP, output encoding, dependency controls, secure session handling, and supply-chain review.

## Alternatives

- Vue
- Angular
- Svelte

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **94/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [React documentation](https://react.dev/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
