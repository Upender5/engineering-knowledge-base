---
id: nats
name: NATS
record_type: technology
category: messaging-streaming
subcategory: message-broker
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.nats.io/
---

# NATS

## Overview

A lightweight messaging system with core publish-subscribe and JetStream persistence.

## Best fit

- Low-latency service messaging
- cloud-native control planes
- simple pub-sub

## Avoid or reconsider when

- Teams needing Kafka-scale ecosystem and long event-history analytics

## Strengths

- Simple operations
- low latency
- small footprint

## Limitations and trade-offs

- Smaller ecosystem
- JetStream semantics require careful design

## Operations

Design delivery semantics, ordering, retries, dead-letter handling, retention, partitioning, consumer lag monitoring, and disaster recovery.

## Security

Use authenticated clients, authorization per topic/queue, transport encryption, schema validation, secret rotation, and controls against replay or poison messages.

## Alternatives

- RabbitMQ
- Kafka
- Redis Streams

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
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **90/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [NATS documentation](https://docs.nats.io/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
