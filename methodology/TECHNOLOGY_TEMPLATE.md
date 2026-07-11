# Technology Record Template

Every generated record must contain these fields and sections in this order.

```markdown
---
id: <stable-kebab-case-id>
name: <canonical name>
record_type: <technology|platform|service|standard|pattern>
category: <controlled category>
subcategory: <controlled subcategory>
status: baseline
scoring_model: 1.0.0
last_verified: YYYY-MM-DD
confidence: medium
official_source: <primary URL>
---

# <Name>

## Overview
<Definition and primary purpose.>

## Best fit
- <Suitable workloads or organizational conditions.>

## Avoid or reconsider when
- <Important counter-indications.>

## Strengths
- <Material advantages.>

## Limitations and trade-offs
- <Material disadvantages.>

## Operations
<Category-specific production concerns.>

## Security
<Category-specific security concerns.>

## Alternatives
- <Comparable options.>

## Baseline scoring
<The ten fixed dimensions, score definitions, total, and interpretation.>

## Evidence and review notes
<Source classification, verification date, and limitations of the baseline.>
```

Lists are stored as semicolon-delimited values in the canonical CSV and rendered as Markdown bullets. Unknown facts must be marked `unknown`; they must never be guessed.

