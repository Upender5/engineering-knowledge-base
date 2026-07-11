---
id: redis
name: Redis
record_type: technology
category: cache
subcategory: in-memory-data-store
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://redis.io/docs/latest/
---

# Redis

## Overview

An in-memory data structure server used for caching sessions coordination streams and low-latency data access.

## Best fit

- Caches
- rate limits
- sessions
- leaderboards
- short-lived coordination

## Avoid or reconsider when

- Primary durable system of record without explicit persistence design
- datasets exceeding affordable memory

## Strengths

- Very low latency
- rich data structures
- broad client support

## Limitations and trade-offs

- Memory cost
- eviction and persistence trade-offs
- cluster behavior needs understanding

## Operations

Define eviction, persistence, failover, memory limits, cache invalidation, stampede protection, and degraded-mode behavior.

## Security

Do not expose the service publicly; require authentication and transport encryption, isolate networks, restrict commands, and avoid storing sensitive data unnecessarily.

## Alternatives

- Memcached
- KeyDB
- database-native caching

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 5 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 5 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 4 | 10% |
| Cost efficiency | 4 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **92/100** | **100%** |

Interpretation: **Exceptional general production readiness**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Redis documentation](https://redis.io/docs/latest/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
