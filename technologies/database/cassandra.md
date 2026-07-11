---
id: cassandra
name: Apache Cassandra
record_type: technology
category: database
subcategory: wide-column-database
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://cassandra.apache.org/doc/latest/
---

# Apache Cassandra

## Overview

A distributed wide-column database designed for high availability and large write-heavy workloads across nodes or regions.

## Best fit

- Very large write workloads
- multi-region availability
- predictable query patterns

## Avoid or reconsider when

- Small teams
- ad hoc queries
- strong multi-row transaction needs

## Strengths

- Horizontal scale
- fault tolerance
- multi-datacenter design

## Limitations and trade-offs

- High operational complexity
- data modeling constraints
- repair and capacity expertise

## Operations

Define backup and restore objectives, high availability, capacity, schema migration, indexing, upgrades, and disaster-recovery tests.

## Security

Use network isolation, least-privilege roles, encryption in transit and at rest, audited administration, protected backups, and tested credential rotation.

## Alternatives

- DynamoDB
- ScyllaDB
- CockroachDB

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 3 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 2 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 4 | 10% |
| **Total** | **80/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Apache Cassandra documentation](https://cassandra.apache.org/doc/latest/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
