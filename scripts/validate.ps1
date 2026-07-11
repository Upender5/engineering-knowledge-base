param(
    [string]$RepositoryRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
$dataPath = Join-Path $RepositoryRoot 'data\core-technologies.csv'
$technologyRoot = Join-Path $RepositoryRoot 'technologies'
$rows = Import-Csv -LiteralPath $dataPath

$requiredColumns = @(
    'id','name','record_type','category','subcategory','summary','best_for','avoid_when',
    'strengths','limitations','alternatives','source_title','official_source','maturity',
    'ecosystem','developer_experience','performance_efficiency','scalability','operability',
    'security_governance','portability_lockin','cost_efficiency','future_outlook'
)
$scoreColumns = @('maturity','ecosystem','developer_experience','performance_efficiency','scalability','operability','security_governance','portability_lockin','cost_efficiency','future_outlook')
$requiredHeadings = @('## Overview','## Best fit','## Avoid or reconsider when','## Strengths','## Limitations and trade-offs','## Operations','## Security','## Alternatives','## Baseline scoring','## Evidence and review notes')
$errors = [System.Collections.Generic.List[string]]::new()

if ($rows.Count -eq 0) { $errors.Add('Catalog is empty.') }
foreach ($column in $requiredColumns) {
    if ($column -notin $rows[0].PSObject.Properties.Name) { $errors.Add("Missing column: $column") }
}
foreach ($duplicate in ($rows | Group-Object id | Where-Object Count -gt 1)) { $errors.Add("Duplicate id: $($duplicate.Name)") }

foreach ($row in $rows) {
    if ($row.id -notmatch '^[a-z0-9]+(?:-[a-z0-9]+)*$') { $errors.Add("Invalid id: $($row.id)") }
    if ($row.official_source -notmatch '^https://') { $errors.Add("Invalid source URL for $($row.id)") }
    foreach ($column in $scoreColumns) {
        $score = 0
        if (-not [int]::TryParse($row.$column, [ref]$score) -or $score -lt 1 -or $score -gt 5) {
            $errors.Add("Invalid $column score for $($row.id): $($row.$column)")
        }
    }
    $docPath = Join-Path (Join-Path $technologyRoot $row.category) ($row.id + '.md')
    if (-not (Test-Path -LiteralPath $docPath)) {
        $errors.Add("Missing document: $docPath")
        continue
    }
    $content = Get-Content -Raw -LiteralPath $docPath
    foreach ($heading in $requiredHeadings) {
        if (-not $content.Contains($heading)) { $errors.Add("$($row.id) missing heading: $heading") }
    }
    if (-not $content.Contains('scoring_model: 1.0.0')) { $errors.Add("$($row.id) uses the wrong scoring model") }
}

$generatedDocuments = @(Get-ChildItem -LiteralPath $technologyRoot -Recurse -Filter '*.md')
if ($generatedDocuments.Count -ne $rows.Count) { $errors.Add("Expected $($rows.Count) documents; found $($generatedDocuments.Count)") }

if ($errors.Count -gt 0) {
    $errors | ForEach-Object { Write-Error $_ }
    exit 1
}

Write-Output ("Validated {0} records across {1} categories; all scores and documents are consistent." -f $rows.Count, (($rows.category | Sort-Object -Unique).Count))

