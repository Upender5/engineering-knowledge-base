---
id: dynamodb
name: Amazon DynamoDB
record_type: service
category: database
subcategory: managed-key-value-database
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.aws.amazon.com/dynamodb/
---

# Amazon DynamoDB

## Overview

A fully managed AWS key-value and document database designed for predictable low-latency operation at scale.

## Best fit

- AWS-native serverless systems
- known access patterns
- very high scale with low operations

## Avoid or reconsider when

- Ad hoc relational queries
- multi-cloud portability
- poorly understood access patterns

## Strengths

- Managed scaling
- high availability
- low operational burden

## Limitations and trade-offs

- AWS lock-in
- access-pattern-first modeling
- cost surprises from inefficient use

## Operations

Define backup and restore objectives, high availability, capacity, schema migration, indexing, upgrades, and disaster-recovery tests.

## Security

Use network isolation, least-privilege roles, encryption in transit and at rest, audited administration, protected backups, and tested credential rotation.

## Alternatives

- MongoDB
- Cassandra
- Cosmos DB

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

- Primary starting source: [DynamoDB documentation](https://docs.aws.amazon.com/dynamodb/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
