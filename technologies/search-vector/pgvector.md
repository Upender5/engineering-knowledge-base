---
id: pgvector
name: pgvector
record_type: technology
category: search-vector
subcategory: postgresql-extension
status: baseline
scoring_model: 1.0.0
last_verified: 2026-07-11
confidence: medium
official_source: https://github.com/pgvector/pgvector
---

# pgvector

## Overview

A PostgreSQL extension adding vector similarity search and indexes to relational data.

## Best fit

- AI retrieval already centered on PostgreSQL
- moderate vector scale
- hybrid relational filtering

## Avoid or reconsider when

- Dedicated billion-scale vector workloads
- teams unable to tune PostgreSQL indexes

## Strengths

- Simple architecture
- transactional co-location
- SQL integration

## Limitations and trade-offs

- Scale and tuning limits versus specialized engines
- PostgreSQL resource contention

## Operations

Plan indexing, relevance evaluation, shard/capacity management, backup, schema evolution, and reindexing without service interruption.

## Security

Restrict index access, encrypt transport and storage, prevent sensitive-data leakage through queries or embeddings, and audit administrative actions.

## Alternatives

- Qdrant
- Pinecone
- Milvus

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version 1.0.0.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
| Maturity | 4 | 10% |
| Ecosystem | 4 | 10% |
| Developer experience | 5 | 10% |
| Performance efficiency | 4 | 10% |
| Scalability | 4 | 10% |
| Operability | 4 | 10% |
| Security and governance | 4 | 10% |
| Portability and lock-in | 5 | 10% |
| Cost efficiency | 5 | 10% |
| Future outlook | 5 | 10% |
| **Total** | **88/100** | **100%** |

Interpretation: **Strong production option**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [pgvector repository](https://github.com/pgvector/pgvector)
- Source class: official documentation, specification, or original pattern description
- Last verified: 2026-07-11
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
