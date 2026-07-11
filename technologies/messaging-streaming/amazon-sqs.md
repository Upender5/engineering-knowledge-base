---
id: amazon-sqs
name: Amazon SQS
record_type: service
category: messaging-streaming
subcategory: managed-queue
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.aws.amazon.com/sqs/
---

# Amazon SQS

## Overview

A fully managed AWS queue service for decoupling components with standard and FIFO queue options.

## Best fit

- AWS workloads
- asynchronous jobs
- teams wanting minimal broker operations

## Avoid or reconsider when

- Cloud portability
- stream replay
- complex broker-side routing

## Strengths

- Managed durability
- simple scaling
- low operations

## Limitations and trade-offs

- AWS lock-in
- limited routing
- delivery semantics require idempotent consumers

## Operations

Design delivery semantics, ordering, retries, dead-letter handling, retention, partitioning, consumer lag monitoring, and disaster recovery.

## Security

Use authenticated clients, authorization per topic/queue, transport encryption, schema validation, secret rotation, and controls against replay or poison messages.

## Alternatives

- RabbitMQ
- Azure Service Bus
- Google Cloud Tasks

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 5 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 2 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **90/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Amazon SQS documentation](https://docs.aws.amazon.com/sqs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
