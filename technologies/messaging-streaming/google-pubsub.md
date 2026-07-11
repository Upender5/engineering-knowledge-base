---
id: google-pubsub
name: Google Cloud Pub/Sub
record_type: service
category: messaging-streaming
subcategory: managed-event-bus
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://cloud.google.com/pubsub/docs
---

# Google Cloud Pub/Sub

## Overview

A managed Google Cloud messaging service for asynchronous event distribution and streaming ingestion.

## Best fit

- Google Cloud event systems
- fan-out
- global managed messaging

## Avoid or reconsider when

- Cloud-neutral deployments
- workloads needing broker control

## Strengths

- Managed scale
- global service
- strong cloud integrations

## Limitations and trade-offs

- Google Cloud lock-in
- cost and delivery behavior need modeling

## Operations

Design delivery semantics, ordering, retries, dead-letter handling, retention, partitioning, consumer lag monitoring, and disaster recovery.

## Security

Use authenticated clients, authorization per topic/queue, transport encryption, schema validation, secret rotation, and controls against replay or poison messages.

## Alternatives

- Kafka
- Amazon SNS and SQS
- Azure Service Bus

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 5 | 10% |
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

- Primary starting source: [Pub/Sub documentation](https://cloud.google.com/pubsub/docs)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
