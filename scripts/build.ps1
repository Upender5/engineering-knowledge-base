param(
    [string]$RepositoryRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
$dataPath = Join-Path $RepositoryRoot 'data\core-technologies.csv'
$technologyRoot = Join-Path $RepositoryRoot 'technologies'
$catalogPath = Join-Path $RepositoryRoot 'CATALOG.md'
$verifiedDate = '2026-07-11'

$scoreColumns = @(
    'maturity', 'ecosystem', 'developer_experience', 'performance_efficiency',
    'scalability', 'operability', 'security_governance', 'portability_lockin',
    'cost_efficiency', 'future_outlook'
)

$scoreLabels = @{
    maturity = 'Maturity'
    ecosystem = 'Ecosystem'
    developer_experience = 'Developer experience'
    performance_efficiency = 'Performance efficiency'
    scalability = 'Scalability'
    operability = 'Operability'
    security_governance = 'Security and governance'
    portability_lockin = 'Portability and lock-in'
    cost_efficiency = 'Cost efficiency'
    future_outlook = 'Future outlook'
}

$operationsByCategory = @{
    'programming-language-runtime' = 'Pin supported runtime/compiler versions, automate dependency updates, test upgrades, and monitor runtime resource behavior in production.'
    'frontend-web' = 'Control bundle size, browser compatibility, rendering strategy, accessibility, dependency updates, and client-side observability.'
    'backend-framework' = 'Standardize configuration, health checks, graceful shutdown, migrations, dependency updates, tracing, and runtime patching.'
    'database' = 'Define backup and restore objectives, high availability, capacity, schema migration, indexing, upgrades, and disaster-recovery tests.'
    'cache' = 'Define eviction, persistence, failover, memory limits, cache invalidation, stampede protection, and degraded-mode behavior.'
    'messaging-streaming' = 'Design delivery semantics, ordering, retries, dead-letter handling, retention, partitioning, consumer lag monitoring, and disaster recovery.'
    'search-vector' = 'Plan indexing, relevance evaluation, shard/capacity management, backup, schema evolution, and reindexing without service interruption.'
    'infrastructure-platform' = 'Automate provisioning and upgrades, define ownership, observe control-plane health, test rollback and recovery, and manage configuration drift.'
    'cloud-platform' = 'Establish landing zones, account/project structure, quotas, networking, cost controls, service ownership, backup, and multi-region recovery policy.'
    'observability' = 'Set telemetry standards, retention, sampling, alert ownership, cardinality controls, privacy rules, and reliability objectives for the observability system itself.'
    'security' = 'Use threat modeling, least privilege, key rotation, audit logging, secure defaults, patching, and independent verification appropriate to the component.'
    'testing-quality' = 'Define test ownership, deterministic environments, failure triage, coverage intent, flake controls, and execution in CI with retained evidence.'
    'cicd' = 'Protect credentials and deployment environments, pin dependencies, make pipelines reproducible, retain provenance, and test rollback and recovery paths.'
    'architecture-pattern' = 'Document boundaries, ownership, failure modes, deployment topology, data consistency, observability, and the conditions that trigger reevaluation.'
}

$securityByCategory = @{
    'programming-language-runtime' = 'Track runtime and package advisories, minimize dependencies, generate an SBOM, scan artifacts, and patch supported release lines promptly.'
    'frontend-web' = 'Treat browser input and third-party packages as untrusted; apply CSP, output encoding, dependency controls, secure session handling, and supply-chain review.'
    'backend-framework' = 'Apply authentication and authorization explicitly, validate inputs, protect secrets, configure safe headers and transport security, and monitor framework advisories.'
    'database' = 'Use network isolation, least-privilege roles, encryption in transit and at rest, audited administration, protected backups, and tested credential rotation.'
    'cache' = 'Do not expose the service publicly; require authentication and transport encryption, isolate networks, restrict commands, and avoid storing sensitive data unnecessarily.'
    'messaging-streaming' = 'Use authenticated clients, authorization per topic/queue, transport encryption, schema validation, secret rotation, and controls against replay or poison messages.'
    'search-vector' = 'Restrict index access, encrypt transport and storage, prevent sensitive-data leakage through queries or embeddings, and audit administrative actions.'
    'infrastructure-platform' = 'Harden hosts and control planes, sign and scan artifacts, isolate workloads, apply policy as code, protect state and credentials, and audit privileged actions.'
    'cloud-platform' = 'Make IAM, organization policy, network boundaries, logging, encryption, secret management, and continuous configuration assessment foundational controls.'
    'observability' = 'Telemetry may contain credentials or personal data; minimize collection, redact sensitive fields, encrypt transport/storage, and strictly control query and export access.'
    'security' = 'Security depends on correct protocol and product configuration. Prefer maintained libraries, tested defaults, separation of duties, and independent control verification.'
    'testing-quality' = 'Keep production secrets and personal data out of test fixtures, isolate runners, pin dependencies, validate downloaded browsers/tools, and protect reports and artifacts.'
    'cicd' = 'Use short-lived credentials, protected branches/environments, isolated runners, signed provenance, pinned actions/images, approval gates, and tamper-evident audit logs.'
    'architecture-pattern' = 'Model trust boundaries, data flows, blast radius, tenant isolation, authorization ownership, auditability, and incident containment before implementation.'
}

function Convert-ToBullets([string]$value) {
    if ([string]::IsNullOrWhiteSpace($value)) { return '- unknown' }
    return (($value -split ';') | ForEach-Object { '- ' + $_.Trim() }) -join "`n"
}

function Get-ScoreInterpretation([int]$score) {
    if ($score -ge 90) { return 'Exceptional general production readiness' }
    if ($score -ge 80) { return 'Strong production option' }
    if ($score -ge 70) { return 'Solid but context-sensitive' }
    if ($score -ge 60) { return 'Specialist or trade-off-heavy choice' }
    return 'Narrow, emerging, legacy, or high-friction choice'
}

$rows = Import-Csv -LiteralPath $dataPath
New-Item -ItemType Directory -Force -Path $technologyRoot | Out-Null

$catalogRows = @()
foreach ($row in $rows) {
    $scores = @{}
    foreach ($column in $scoreColumns) { $scores[$column] = [int]$row.$column }
    $total = [int][math]::Round((($scores.Values | Measure-Object -Sum).Sum / 50) * 100)
    $interpretation = Get-ScoreInterpretation $total
    $categoryPath = Join-Path $technologyRoot $row.category
    New-Item -ItemType Directory -Force -Path $categoryPath | Out-Null

    $scoreRows = foreach ($column in $scoreColumns) {
        '| ' + $scoreLabels[$column] + ' | ' + $scores[$column] + ' | 10% |'
    }

    $document = @"
---
id: $($row.id)
name: $($row.name)
record_type: $($row.record_type)
category: $($row.category)
subcategory: $($row.subcategory)
status: baseline
scoring_model: 1.0.0
last_verified: $verifiedDate
confidence: medium
official_source: $($row.official_source)
---

# $($row.name)

## Overview

$($row.summary)

## Best fit

$(Convert-ToBullets $row.best_for)

## Avoid or reconsider when

$(Convert-ToBullets $row.avoid_when)

## Strengths

$(Convert-ToBullets $row.strengths)

## Limitations and trade-offs

$(Convert-ToBullets $row.limitations)

## Operations

$($operationsByCategory[$row.category])

## Security

$($securityByCategory[$row.category])

## Alternatives

$(Convert-ToBullets $row.alternatives)

## Baseline scoring

Scoring model: [Core Technology Scoring Model](../../methodology/SCORING_MODEL.md), version `1.0.0`.

| Dimension | Score (1-5) | Weight |
|---|---:|---:|
$($scoreRows -join "`n")
| **Total** | **$total/100** | **100%** |

Interpretation: **$interpretation**.

The score is a scenario-neutral baseline. It is not a benchmark result or a universal ranking; project constraints can change both dimension scores and weights.

## Evidence and review notes

- Primary starting source: [$($row.source_title)]($($row.official_source))
- Source class: official documentation, specification, or original pattern description
- Last verified: $verifiedDate
- Review status: baseline; claim-level citation and specialist peer review are still required before automated production recommendations
"@

    $documentPath = Join-Path $categoryPath ($row.id + '.md')
    Set-Content -LiteralPath $documentPath -Value $document -Encoding utf8
    $relativePath = './technologies/' + $row.category + '/' + $row.id + '.md'
    $catalogRows += [pscustomobject]@{ Category=$row.category; Name=$row.name; Path=$relativePath; Score=$total; Interpretation=$interpretation }
}

$catalog = @(
    '# Core Technology Catalog',
    '',
    'Generated from `data/core-technologies.csv` using scoring model `1.0.0`.',
    '',
    '> Scores are scenario-neutral production-readiness baselines. Compare within a relevant category and re-score for actual requirements.',
    '',
    '| Category | Technology | Baseline | Interpretation |',
    '|---|---|---:|---|'
)
foreach ($item in ($catalogRows | Sort-Object Category, Name)) {
    $catalog += '| ' + $item.Category + ' | [' + $item.Name + '](' + $item.Path + ') | ' + $item.Score + ' | ' + $item.Interpretation + ' |'
}
$catalog += ''
$catalog += '**Coverage:** ' + $rows.Count + ' core records across ' + (($rows.category | Sort-Object -Unique).Count) + ' categories.'
Set-Content -LiteralPath $catalogPath -Value ($catalog -join "`n") -Encoding utf8

Write-Output ("Built {0} technology records." -f $rows.Count)
