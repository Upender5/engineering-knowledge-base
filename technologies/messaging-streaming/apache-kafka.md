---
id: apache-kafka
name: Apache Kafka
record_type: technology
category: messaging-streaming
subcategory: event-streaming-platform
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://kafka.apache.org/documentation/
---

# Apache Kafka

## Overview

A distributed event-streaming platform for durable ordered logs data pipelines and stream processing.

## Best fit

- High-throughput event backbones
- data integration
- replayable streams
- event-driven systems

## Avoid or reconsider when

- Simple low-volume task queues
- small teams without platform operations capability

## Strengths

- High throughput
- durable replay
- partitioned scale
- large connector ecosystem

## Limitations and trade-offs

- Operational complexity
- partition design
- consumer and schema governance required

## Operations

Design delivery semantics, ordering, retries, dead-letter handling, retention, partitioning, consumer lag monitoring, and disaster recovery.

## Security

Use authenticated clients, authorization per topic/queue, transport encryption, schema validation, secret rotation, and controls against replay or poison messages.

## Alternatives

- RabbitMQ
- Pulsar
- Amazon Kinesis

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 2 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **82/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Apache Kafka documentation](https://kafka.apache.org/documentation/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
