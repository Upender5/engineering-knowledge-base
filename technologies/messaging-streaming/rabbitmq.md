---
id: rabbitmq
name: RabbitMQ
record_type: technology
category: messaging-streaming
subcategory: message-broker
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://www.rabbitmq.com/docs
---

# RabbitMQ

## Overview

A message broker supporting flexible routing work queues and multiple messaging protocols.

## Best fit

- Task queues
- reliable commands
- complex routing
- moderate-volume messaging

## Avoid or reconsider when

- Very large replayable event logs
- analytics streaming backbones

## Strengths

- Rich routing
- clear queue semantics
- mature management

## Limitations and trade-offs

- Cluster and partition behavior require care
- lower streaming throughput than Kafka

## Operations

Design delivery semantics, ordering, retries, dead-letter handling, retention, partitioning, consumer lag monitoring, and disaster recovery.

## Security

Use authenticated clients, authorization per topic/queue, transport encryption, schema validation, secret rotation, and controls against replay or poison messages.

## Alternatives

- Kafka
- NATS
- Amazon SQS

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 4 | 10% |
| **Total** | **86/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [RabbitMQ documentation](https://www.rabbitmq.com/docs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
