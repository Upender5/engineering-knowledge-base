---
id: c-sharp
name: C#
record_type: technology
category: programming-language-runtime
subcategory: dotnet-language
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://learn.microsoft.com/dotnet/csharp/
---

# C#

## Overview

A modern statically typed language for the .NET platform used across services desktop cloud and games.

## Best fit

- Enterprise APIs
- Microsoft ecosystems
- cross-platform services
- Unity development

## Avoid or reconsider when

- Teams without .NET skills
- minimal runtimes where ecosystem size is excessive

## Strengths

- Strong tooling
- modern type system
- high performance
- broad Microsoft support

## Limitations and trade-offs

- Ecosystem strongest around Microsoft
- runtime and framework breadth can overwhelm

## Operations

Pin supported runtime/compiler versions, automate dependency updates, test upgrades, and monitor runtime resource behavior in production.

## Security

Track runtime and package advisories, minimize dependencies, generate an SBOM, scan artifacts, and patch supported release lines promptly.

## Alternatives

- Java
- Go
- TypeScript

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **96/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [C# documentation](https://learn.microsoft.com/dotnet/csharp/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
