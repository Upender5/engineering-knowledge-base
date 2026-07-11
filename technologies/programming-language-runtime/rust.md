---
id: rust
name: Rust
record_type: technology
category: programming-language-runtime
subcategory: systems-language
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://doc.rust-lang.org/
---

# Rust

## Overview

A memory-safe systems language focused on predictable performance and strong compile-time correctness.

## Best fit

- Systems software
- performance-critical services
- security-sensitive components
- WebAssembly

## Avoid or reconsider when

- Short-lived prototypes
- teams without time for ownership-model learning

## Strengths

- Memory safety without garbage collection
- excellent performance
- strong tooling

## Limitations and trade-offs

- Steep learning curve
- longer compile times
- smaller hiring pool

## Operations

Pin supported runtime/compiler versions, automate dependency updates, test upgrades, and monitor runtime resource behavior in production.

## Security

Track runtime and package advisories, minimize dependencies, generate an SBOM, scan artifacts, and patch supported release lines promptly.

## Alternatives

- C++
- Go
- Zig

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **90/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Rust documentation](https://doc.rust-lang.org/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
