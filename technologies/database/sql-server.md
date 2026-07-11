---
id: sql-server
name: SQL Server
record_type: technology
category: database
subcategory: relational-database
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://learn.microsoft.com/sql/sql-server/
---

# SQL Server

## Overview

A Microsoft relational database platform with integrated analytics management security and enterprise support.

## Best fit

- Microsoft enterprises
- regulated systems
- BI-integrated workloads

## Avoid or reconsider when

- License-sensitive deployments
- teams requiring open-source portability

## Strengths

- Strong tooling
- enterprise security
- integrated Microsoft ecosystem

## Limitations and trade-offs

- Licensing cost
- vendor coupling
- resource footprint

## Operations

Define backup and restore objectives, high availability, capacity, schema migration, indexing, upgrades, and disaster-recovery tests.

## Security

Use network isolation, least-privilege roles, encryption in transit and at rest, audited administration, protected backups, and tested credential rotation.

## Alternatives

- PostgreSQL
- Oracle Database
- MySQL

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 5 | 10% |
| Portability and lock-in | 3 | 10% |
| Cost efficiency | 3 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [SQL Server documentation](https://learn.microsoft.com/sql/sql-server/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
