---
id: cockroachdb
name: CockroachDB
record_type: technology
category: database
subcategory: distributed-sql-database
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://www.cockroachlabs.com/docs/
---

# CockroachDB

## Overview

A distributed SQL database offering PostgreSQL-compatible access and resilient multi-node transactions.

## Best fit

- Geo-distributed SQL
- resilient transactional systems
- teams needing horizontal scale

## Avoid or reconsider when

- Simple single-region systems where PostgreSQL is sufficient
- latency-sensitive cross-region writes

## Strengths

- Distributed transactions
- SQL interface
- automated resilience

## Limitations and trade-offs

- Operational and cost complexity
- compatibility is not complete
- distributed latency trade-offs

## Operations

Define backup and restore objectives, high availability, capacity, schema migration, indexing, upgrades, and disaster-recovery tests.

## Security

Use network isolation, least-privilege roles, encryption in transit and at rest, audited administration, protected backups, and tested credential rotation.

## Alternatives

- PostgreSQL
- YugabyteDB
- Spanner

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [CockroachDB documentation](https://www.cockroachlabs.com/docs/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
