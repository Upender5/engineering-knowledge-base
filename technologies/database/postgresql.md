---
id: postgresql
name: PostgreSQL
record_type: technology
category: database
subcategory: relational-database
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://www.postgresql.org/docs/current/
---

# PostgreSQL

## Overview

An extensible open-source relational database emphasizing correctness SQL capability and broad workload support.

## Best fit

- Transactional systems
- SaaS
- geospatial and JSON workloads
- systems needing strong SQL

## Avoid or reconsider when

- Massive write distribution without sharding strategy
- simple ephemeral key-value needs

## Strengths

- Rich SQL
- ACID reliability
- extensions
- strong ecosystem

## Limitations and trade-offs

- Scaling writes requires design
- vacuum and tuning need expertise
- major upgrades require planning

## Operations

Define backup and restore objectives, high availability, capacity, schema migration, indexing, upgrades, and disaster-recovery tests.

## Security

Use network isolation, least-privilege roles, encryption in transit and at rest, audited administration, protected backups, and tested credential rotation.

## Alternatives

- MySQL
- SQL Server
- CockroachDB

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **94/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [PostgreSQL documentation](https://www.postgresql.org/docs/current/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
