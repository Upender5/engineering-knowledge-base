---
id: memcached
name: Memcached
record_type: technology
category: cache
subcategory: distributed-memory-cache
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://docs.memcached.org/
---

# Memcached

## Overview

A simple distributed in-memory key-value cache optimized for ephemeral cached objects.

## Best fit

- Straightforward distributed caching
- teams wanting minimal feature surface

## Avoid or reconsider when

- Persistence
- rich data structures
- queues
- advanced replication needs

## Strengths

- Simple
- fast
- predictable cache semantics

## Limitations and trade-offs

- No persistence
- limited data types
- fewer coordination features

## Operations

Define eviction, persistence, failover, memory limits, cache invalidation, stampede protection, and degraded-mode behavior.

## Security

Do not expose the service publicly; require authentication and transport encryption, isolate networks, restrict commands, and avoid storing sensitive data unnecessarily.

## Alternatives

- Redis
- application-local cache
- Varnish

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 5 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 4 | 10% |
| Performance efficiency | 5 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 3 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 3 | 10% |
| **Total** | **84/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [Memcached documentation](https://docs.memcached.org/)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
