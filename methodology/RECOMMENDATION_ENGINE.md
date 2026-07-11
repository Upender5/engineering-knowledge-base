# Recommendation Engine

## Principle

EIP is an engineering decision assistant. It does not override the user. It produces transparent, comparable options from the same requirements and lets the user make the final decision.

## Workflow

```text
Discovery answers
      |
      v
Constraints + scenario weights + stack roles
      |
      +-----------------------------+
      |                             |
      v                             v
User-preferred candidate       Unrestricted eligible candidates
      |                             |
Compatible preferred stack     Highest-scoring alternative stack
      |                             |
      +-------------+---------------+
                    v
       Same scoring and evidence model
                    |
                    v
     Side-by-side explanation and user choice
```

## 1. Normalize the scenario

Create a versioned scenario containing raw answers, confirmed constraints, assumptions, ten dimension weights, stack-role weights, team and delivery inputs, compatibility inputs, and preferred technologies with their reasons.

## 2. Build the preferred track

If the user selects Java, Java is fixed only for this track. The engine searches for the strongest compatible Java configuration: framework, database, deployment, security, observability, and testing.

Preference receives no arbitrary bonus. Its benefit appears through real inputs such as current expertise, migration cost, organizational standards, and support contracts.

## 3. Build the best-fit track

The engine evaluates every eligible combination without fixing Java. If answers favor Python because the workload is AI-heavy, the team already knows Python, and delivery speed dominates, a Python framework may lead this track.

The best-fit search still respects all hard constraints and compatibility rules. It cannot assemble individually high-scoring but incompatible technologies.

## 4. Score and compare

Both tracks use the formula in `SCORING_MODEL.md` with identical questions, weights, evidence rules, and freshness thresholds.

## 5. Explain the decision

The result answers:

1. What did the user prefer?
2. What is the strongest stack using that preference?
3. What is the independently strongest alternative?
4. Why do the scores differ?
5. Which requirements favor each option?
6. What risks and costs accompany each option?
7. Which unanswered question could reverse the ranking?
8. What does EIP recommend, and how confident is it?

## 6. User chooses

The user may select the preferred track, best-fit alternative, a hybrid/other candidate, or “need more information.” EIP records the selected option and rationale while preserving alternatives and scoring-model version for future review.

## Guardrails

- Never say Python is better than Java without a scenario.
- Never convert a preference into a hard constraint unless confirmed.
- Never hide an excluded candidate or exclusion reason.
- Never compare scores created with different weights or model versions as equivalent.
- Never use popularity as a substitute for workload fit.
- Never fabricate benchmark, cost, security, or compatibility evidence.

