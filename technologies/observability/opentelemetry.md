---
id: opentelemetry
name: OpenTelemetry
record_type: standard
category: observability
subcategory: telemetry-framework
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://opentelemetry.io/docs/
---

# OpenTelemetry

## Overview

A vendor-neutral collection of APIs SDKs conventions and collectors for traces metrics and logs.

## Best fit

- Standardized telemetry
- multi-vendor observability
- instrumentation portability

## Avoid or reconsider when

- Teams expecting it to provide a storage and analysis backend by itself

## Strengths

- Open standard
- vendor portability
- broad instrumentation ecosystem

## Limitations and trade-offs

- Collector and semantic-convention complexity
- backend still required

## Operations

Set telemetry standards, retention, sampling, alert ownership, cardinality controls, privacy rules, and reliability objectives for the observability system itself.

## Security

Telemetry may contain credentials or personal data; minimize collection, redact sensitive fields, encrypt transport/storage, and strictly control query and export access.

## Alternatives

- Vendor-native agents
- Prometheus client libraries
- OpenTracing legacy

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **90/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
