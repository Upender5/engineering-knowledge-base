---
id: prometheus
name: Prometheus
record_type: technology
category: observability
subcategory: metrics-monitoring
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://prometheus.io/docs/
---

# Prometheus

## Overview

An open-source metrics monitoring and alerting system built around time-series scraping and PromQL.

## Best fit

- Cloud-native infrastructure metrics
- service monitoring
- Kubernetes ecosystems

## Avoid or reconsider when

- Long-term high-cardinality analytics without remote storage
- logs and traces

## Strengths

- Powerful query language
- large ecosystem
- simple service discovery

## Limitations and trade-offs

- Single-server limits
- cardinality risks
- long-term storage requires additions

## Operations

Set telemetry standards, retention, sampling, alert ownership, cardinality controls, privacy rules, and reliability objectives for the observability system itself.

## Security

Telemetry may contain credentials or personal data; minimize collection, redact sensitive fields, encrypt transport/storage, and strictly control query and export access.

## Alternatives

- VictoriaMetrics
- Datadog
- CloudWatch

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **92/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Prometheus documentation](https://prometheus.io/docs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
