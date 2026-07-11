# EIP Technology Decision Questionnaire

## Purpose

The questionnaire converts business and engineering answers into hard constraints, scenario weights, stack-role weights, and fit adjustments. Questions are progressive: EIP stops when additional answers are unlikely to change the ranking materially.

## Required discovery groups

| Group | Questions | Scoring effect |
|---|---|---|
| Product | What are you building? Who uses it? Prototype or long-lived product? | Selects stack roles and delivery priorities |
| Workload | API, web, mobile, AI/ML, streaming, batch, analytics, embedded, or mixed? | Changes performance, ecosystem, and role weights |
| Scale | Expected users, requests, data volume, growth, geography, and availability? | Changes scalability, performance, operability, and cost weights |
| Latency and consistency | Latency targets, transaction boundaries, consistency, ordering, and recovery objectives? | Creates constraints and database/messaging fit |
| Team | Team size, current languages, framework experience, hiring plan, and on-call maturity? | Creates team-fit and delivery-fit scores |
| Timeline | Prototype date, production date, migration deadline, and expected product lifetime? | Changes delivery, maturity, and maintainability weights |
| Budget | Build, hosting, licenses, support, and staffing constraints? | Changes cost and managed-service fit |
| Existing environment | Current stack, cloud, repositories, data, integrations, and contracts? | Creates migration and compatibility adjustments |
| Operations | Self-managed versus managed services, platform capability, and support expectations? | Changes operability and infrastructure choices |
| Security and compliance | Data sensitivity, residency, audit, industry standards, authentication, and authorization? | Creates hard constraints and governance weights |
| Portability | Cloud preference, on-premises needs, vendor-lock-in tolerance, and exit requirements? | Changes portability weight and service eligibility |
| User preference | Preferred language, framework, database, cloud, and reasons? | Creates the preferred track; never modifies the independent best-fit search |

## Answer processing rules

1. Preserve the user's exact answer and its source.
2. Distinguish facts, assumptions, preferences, and hard requirements.
3. Confirm ambiguity before creating a hard constraint.
4. Map each answer to scoring effects with a versioned rule ID.
5. Never count the same benefit twice through overlapping questions.
6. Show which answers had the largest influence on the result.

## Example mappings

| Answer | Effect |
|---|---|
| AI/ML is the primary workload | Increase ecosystem and delivery weight for AI libraries; expand Python candidates |
| Existing Java team with strong Spring experience | Increase Java/Spring team fit; lower migration cost |
| Production required in eight weeks | Increase delivery and developer-experience importance |
| Strict sub-20 ms compute latency | Add performance constraint; require benchmark evidence |
| Team cannot operate Kubernetes | Reduce Kubernetes operability fit or exclude self-managed Kubernetes |
| Must run on-premises and two clouds | Increase portability weight; reduce proprietary managed-service fit |
| Regulated personal or payment data | Add security, audit, encryption, lifecycle, and support constraints |
| User prefers Java | Build a Java preferred track; do not add preference points to the independent best-fit track |

## Progressive questioning

After each answer, EIP recalculates uncertainty. The next question targets the input with the greatest expected ability to change candidate eligibility, the top-two ordering, confidence, or risk classification. Questions that cannot affect those outcomes are deferred.

