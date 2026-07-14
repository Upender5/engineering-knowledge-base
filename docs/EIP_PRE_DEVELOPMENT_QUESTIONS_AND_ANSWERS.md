# EIP Pre-Development Questions and Recommended Answers

**Document purpose:** Define the product, recommendation, evidence, AI, security, architecture, evaluation, and launch decisions that must be made before building the Engineering Intelligence Platform (EIP).

**Version:** 1.1 corrected review edition

**Last updated:** 2026-07-14

**Scope authority:** In this document, EIP means **Engineering Intelligence Platform**. Any earlier material that defined EIP as an Enterprise Integration Platform is out of scope and must not be used as a product or technical requirement for this project.

**Product direction:** Start with a focused technology-stack decision and production-readiness assistant. Do not start by building the complete "AI CTO" vision.

**Status:** Working product baseline. Answers marked **Must resolve before MVP** are build or release gates. Answers marked **Validate during MVP** are hypotheses to test with design partners. Technology-stack selections are proposed Architecture Decision Records for the EIP application; they are not conclusions produced by the engineering knowledge base.

## Review verdict

The original document matched the intended Engineering Intelligence Platform substantially better than the earlier Enterprise Integration Platform documents. It correctly defined the focused MVP, deterministic recommendation contract, evidence-oriented knowledge base, preferred-versus-best-fit comparison, evaluation strategy, AI boundaries, modular-monolith architecture, and controlled release sequence.

The original was not yet complete as a release-gate specification. This edition corrects or adds:

- explicit product identity and scope authority;
- separation between knowledge-base research and EIP implementation decisions;
- workspace, project, role, and decision-record ownership;
- a complete reproducibility manifest for every report;
- evidence licensing, provenance, freshness, conflict, and rollback rules;
- prompt-injection, retrieval-poisoning, and malicious-document controls;
- evaluation-set governance and release thresholds;
- service-level, accessibility, deletion, portability, and support requirements;
- clearer separation between baseline readiness scores and scenario recommendation scores.

## Executive decision

- Build a modular-monolith MVP that asks structured project questions, evaluates the user's preferred stack, compares it with the strongest compatible alternative, and explains the trade-offs.
- Use deterministic rules and scoring for recommendations. Use an LLM to extract structured inputs, retrieve evidence, and explain results.
- Propose Next.js and TypeScript for the web application, Python and FastAPI for the recommendation service, and PostgreSQL with pgvector for operational and knowledge data. Confirm this through a lightweight application-architecture ADR and a working vertical slice before treating it as final.
- The current 71-technology knowledge base is sufficient for an internal prototype. It is not yet sufficient for unsupervised customer recommendations.
- Do not accept sensitive customer repositories until isolation, retention, deletion, secret handling, access control, and audit requirements are implemented.
- Every customer-facing report must be reproducible from a versioned questionnaire, normalized scenario, ruleset, scoring model, knowledge snapshot, evidence snapshot, prompt, model, and report template.
- Treat retrieved documents and repository content as untrusted input. They may inform evidence extraction but may never override system rules, tool permissions, scoring gates, or citation requirements.

## 1. Product and customer questions

### Q1. What exact problem should EIP solve first?

**Recommended answer:** Help a software team decide whether its preferred technology stack is suitable, compare it with the strongest alternative, and identify production-readiness risks before implementation or release.

**Evidence required:** At least 10 customer interviews in which stack selection or production readiness is described as a recurring, expensive problem.

**Decision gate:** **Must resolve before MVP.** Do not expand the first release into continuous infrastructure management or autonomous engineering.

### Q2. Who is the first target user?

**Recommended answer:** Technical founders, engineering managers, solution architects, and senior developers in small or medium teams that do not have a dedicated principal architect, security architect, and platform team.

**Evidence required:** Identify one primary persona and recruit at least three design partners from that group.

**Decision gate:** **Must resolve before MVP.** A product for every engineering role will produce a vague workflow.

### Q3. What is the first high-value use case?

**Recommended answer:** A pre-development technology decision report followed by a production-readiness checklist. Repository analysis should be a later capability.

**Evidence required:** Design partners should be willing to use the report in a real architecture review.

**Decision gate:** **Must resolve before MVP.**

### Q4. What does the user provide?

**Recommended answer:** Product type and lifetime, business criticality, workload shape, expected users and traffic, growth and geography, data volume and sensitivity, regulatory and residency needs, latency, consistency, ordering, transaction boundaries, availability, recovery-point and recovery-time objectives, budget, timeline, team skills, hiring constraints, existing systems and contracts, required integrations, preferred technologies, cloud or on-premises constraints, portability requirements, and operational capability. Preserve whether each answer is a fact, assumption, preference, or confirmed hard requirement.

**Evidence required:** A user should be able to complete the initial questionnaire in 10 to 15 minutes.

**Decision gate:** **Validate during MVP.** Remove questions that do not change a recommendation.

### Q5. What does the user receive?

**Recommended answer:** A short executive summary, preferred-stack assessment, best-fit alternative, excluded candidates and constraint failures, dimension and component scores, confidence, evidence links, architecture recommendation, security risks, operating-cost drivers, unanswered questions that could reverse the result, and a prioritized action plan. The system must also create a machine-readable decision record and reproducibility manifest.

**Evidence required:** A non-specialist stakeholder should understand the main decision within two minutes.

**Decision gate:** **Must resolve before MVP.** This is the product contract.

### Q6. What is explicitly outside the first MVP?

**Recommended answer:** Autonomous code changes, automatic cloud provisioning, continuous repository monitoring, Kubernetes management, multi-agent engineering teams, compliance certification, and guarantees that an architecture will never fail.

**Evidence required:** These exclusions must appear in the product scope and customer expectations.

**Decision gate:** **Must resolve before MVP.**

### Q7. Why will a customer use EIP instead of a general chatbot?

**Recommended answer:** EIP provides a repeatable questionnaire, deterministic scoring, hard-constraint enforcement, versioned evidence, comparable alternatives, organizational memory, and an auditable decision record.

**Evidence required:** In blind evaluations, EIP reports should be more consistent, traceable, and actionable than a generic prompt response.

**Decision gate:** **Validate during MVP.**

### Q8. What is the initial business model?

**Recommended answer:** Begin with paid design-partner reviews or a team subscription. Avoid complex usage-based pricing until report-generation and model costs are measured.

**Evidence required:** At least three prospective users should state a realistic willingness to pay or commit time and data to a pilot.

**Decision gate:** **Validate during MVP.**

## 2. Recommendation-contract questions

### Q9. Does EIP select the final technology for the user?

**Recommended answer:** No. EIP recommends and explains. The user remains the final decision-maker and can choose the preferred stack when it is viable.

**Evidence required:** Every report must display the user preference, the best-fit alternative, and the trade-off between them.

**Decision gate:** **Must resolve before MVP.**

### Q10. How should user preference affect the result?

**Recommended answer:** Treat preference as a separate team and delivery advantage, not as proof of technical suitability. A preference cannot override a failed security, compliance, compatibility, or feasibility constraint.

**Evidence required:** Test scenarios where a familiar technology is viable but not highest-scoring, and where it must be rejected by a hard constraint.

**Decision gate:** **Must resolve before MVP.**

### Q11. What recommendations should EIP return?

**Recommended answer:** Return three states: **recommended**, **viable with trade-offs**, or **not recommended because of a hard constraint**. Avoid false precision such as declaring one universal winner.

**Evidence required:** The explanation must name the decisive requirements and trade-offs.

**Decision gate:** **Must resolve before MVP.**

### Q12. What is a hard constraint?

**Recommended answer:** A requirement whose failure makes a candidate unacceptable, such as unsupported deployment environment, mandatory data residency, required transaction semantics, unavailable team capability under a fixed deadline, end-of-life software, or an incompatible license.

**Evidence required:** Every hard constraint must be expressed as a testable rule with a source or customer requirement.

**Decision gate:** **Must resolve before MVP.**

### Q13. How should confidence be communicated?

**Recommended answer:** Show high, medium, or low confidence based on evidence quality, evidence freshness, completeness of user answers, agreement between deterministic rules and retrieved evidence, and coverage of comparable scenarios.

**Evidence required:** Confidence must decrease when required answers or recent evidence are missing.

**Decision gate:** **Must resolve before customer release.**

### Q14. How should conflicting evidence be handled?

**Recommended answer:** Preserve both claims, show their dates and contexts, lower confidence, and require expert review for a release-blocking decision. Do not let the model silently choose one claim.

**Evidence required:** A conflict record and reviewer decision must be auditable.

**Decision gate:** **Must resolve before customer release.**

### Q15. What disclaimer is necessary?

**Recommended answer:** State that EIP provides decision support, not a guarantee, certification, legal opinion, or substitute for security and compliance review.

**Evidence required:** Review wording with appropriate legal and security advisers before commercial launch.

**Decision gate:** **Must resolve before commercial launch.**

## 3. Knowledge-base questions

### Q16. Is the current knowledge base enough to start development?

**Recommended answer:** Yes for an internal prototype. No for unsupervised production recommendations. The existing core technologies, common template, questionnaire, and scoring dimensions provide a useful seed.

**Evidence required:** The prototype must clearly label baseline scores as preliminary.

**Decision gate:** **Development can start now.** Customer trust requires the following knowledge-base gates.

### Q17. What information must every technology record contain?

**Recommended answer:** Stable identity, record type, category, supported versions, release and end-of-life status, license and support model, best-fit situations, avoid situations, strengths, limitations, operating requirements, security considerations, cost drivers, alternatives, typed compatibility relationships, baseline dimensions, scenario adjustments, evidence claims, source rights, confidence, owner, author, reviewer, verification date, next review date, and change reason.

**Evidence required:** Schema validation must reject incomplete production records.

**Decision gate:** **Must resolve before customer release.**

### Q18. What sources should be accepted?

**Recommended answer:** Prefer official documentation, standards bodies, vendor lifecycle pages, source repositories, security advisories, published benchmarks with methodology, and carefully reviewed operational evidence. Marketing claims cannot independently justify a score. Record source URL, publisher, capture and verification dates, applicable versions, claim-level excerpts or normalized claims, and whether EIP is permitted to store, quote, transform, and redistribute the material.

**Evidence required:** Each material claim must cite the exact supporting page and verification date.

**Decision gate:** **Must resolve before customer release.**

### Q19. How often should records be reviewed?

**Recommended answer:** Review critical lifecycle and security information automatically or monthly, fast-moving services quarterly, and stable conceptual guidance at least annually. Trigger an immediate review for major releases, end-of-life announcements, pricing changes, and critical vulnerabilities.

**Evidence required:** Store `last_verified_at`, `next_review_at`, and review status.

**Decision gate:** **Must resolve before customer release.**

Stale evidence may remain visible for historical reproducibility, but it must not silently support a current recommendation. The recommendation engine must either retrieve a valid replacement, lower confidence, require review, or mark the affected conclusion unavailable.

### Q20. Should one technology have a single fixed score?

**Recommended answer:** No. Keep a baseline profile for comparison, then calculate scenario-specific scores using project requirements and weights.

**Evidence required:** The same technology should produce different results for an MVP, regulated enterprise system, low-latency service, and AI workload.

**Decision gate:** **Must resolve before MVP recommendation logic.**

### Q21. How should compatibility be modeled?

**Recommended answer:** Store typed relationships such as requires, commonly-used-with, compatible-with, conflicts-with, replaces, managed-alternative-to, and operationally-dependent-on. Include version constraints and evidence.

**Evidence required:** Recommendations must be able to explain complete stacks, not isolated technologies.

**Decision gate:** **Must resolve before full-stack recommendations.**

### Q22. How should managed cloud services be represented?

**Recommended answer:** Treat managed services as distinct options because their operability, portability, security responsibility, availability, and cost profiles differ from self-hosted software.

**Evidence required:** For example, PostgreSQL and Amazon RDS for PostgreSQL should share capabilities but have different operational scores and constraints.

**Decision gate:** **Validate during MVP; required before cloud-cost recommendations.**

### Q23. Who approves knowledge changes?

**Recommended answer:** Use domain ownership and two-person review for material scoring, lifecycle, security, or compliance changes. Store the author, reviewer, reason, and effective date.

**Evidence required:** Changes must be versioned and reproducible for old reports.

**Decision gate:** **Must resolve before customer release.**

## 4. Questionnaire and scoring questions

### Q24. Which questions should EIP ask first?

**Recommended answer:** Ask only high-information questions first: application type, business criticality, sensitive data, regulatory obligations, expected scale, latency, consistency, availability, team skills, delivery deadline, budget, deployment constraints, and preferred stack.

**Evidence required:** Track whether each answer changes candidate eligibility, weights, or explanation.

**Decision gate:** **Must resolve before MVP.**

### Q25. Should every user receive the same questionnaire?

**Recommended answer:** No. Use branching questions. For example, ask payment and compliance questions only when financial or regulated data is involved, and ask event-streaming questions only when the workload requires them.

**Evidence required:** A question-dependency map and automated questionnaire tests.

**Decision gate:** **Validate during MVP.**

### Q26. What should the primary scoring formula be?

**Recommended answer:** Apply hard-constraint gates first. Exclude candidates that fail confirmed non-negotiable constraints. Mark candidates affected by unresolved material requirements as provisional rather than applying a hidden numeric preference. For eligible candidates, combine dimension fit, team fit, delivery fit, stack compatibility, and evidence confidence using a deterministic, versioned formula.

**Evidence required:** A report must reproduce the same score from the same knowledge and answers.

**Decision gate:** **Must resolve before MVP.**

### Q27. Should all scoring dimensions have equal weight?

**Recommended answer:** Only for a neutral baseline. Scenario weights must reflect the project. Security and compliance should dominate regulated scenarios; delivery and team fit should matter more for a short MVP; performance should matter only when supported by a real workload requirement.

**Evidence required:** Store the selected weight profile and explain why it was selected.

**Decision gate:** **Must resolve before MVP.**

### Q28. How should scores be interpreted?

**Recommended answer:** Keep the scenario-recommendation scale distinct from the scenario-neutral baseline-readiness scale. For candidate recommendations, begin with provisional ranges such as 85-100 strong fit, 70-84 viable, 55-69 substantial trade-offs, and below 55 poor fit. A hard-constraint failure excludes the candidate regardless of its score. A material unknown makes the result provisional and lowers confidence. Calibrate all ranges against expert-reviewed scenarios before customer use.

**Evidence required:** Calibrate ranges against expert-reviewed scenarios rather than treating these initial thresholds as permanent.

**Decision gate:** **Validate during MVP.**

### Q29. How should missing user answers affect scoring?

**Recommended answer:** Do not assume favorable conditions. Use an explicit unknown value, reduce confidence, identify the affected decisions, and ask a follow-up question when the answer could change eligibility.

**Evidence required:** Tests must confirm that unknown data cannot accidentally improve a score.

**Decision gate:** **Must resolve before MVP.**

### Q30. How should EIP prevent biased recommendations?

**Recommended answer:** Separate vendor popularity from project fit, expose weights, preserve alternatives, test across different ecosystems, review source diversity, and compare results against independent experts.

**Evidence required:** A bias review for each major category and scenario set.

**Decision gate:** **Must resolve before broad public release.**

## 5. Evaluation questions

### Q31. What is the first golden evaluation case?

**Recommended answer:** Use the HRMS project that motivated EIP. Capture its real requirements, original decisions, failures, later corrections, security concerns, performance constraints, and operational outcomes.

**Evidence required:** An expert-reviewed expected recommendation and risk list.

**Decision gate:** **Must resolve before MVP scoring is trusted.**

### Q32. How many evaluation scenarios are needed?

**Recommended answer:** Start with 25 to 50 high-quality scenarios covering common application types and conflicting constraints. Expand continuously using anonymized design-partner cases.

**Evidence required:** Each scenario needs expected acceptable options, unacceptable options, reasons, and expert reviewers.

**Decision gate:** **At least 25 before customer pilot.**

### Q33. What metrics should be measured?

**Recommended answer:** Hard-constraint violation rate, top-three recommendation usefulness, expert agreement, unsupported-claim rate, evidence freshness, explanation correctness, confidence calibration, reproducibility, report completion time, and user decision confidence.

**Evidence required:** Automated evaluation output for every scoring or prompt change.

**Decision gate:** **Must resolve before customer pilot.**

### Q34. What failures are unacceptable?

**Recommended answer:** Recommending end-of-life software without warning, violating a stated regulatory or deployment constraint, inventing evidence, exposing customer data, hiding uncertainty, or giving contradictory results from identical inputs.

**Evidence required:** Regression tests and release blockers for these conditions.

**Decision gate:** **Must resolve before customer pilot.**

### Q35. How should expert disagreement be handled?

**Recommended answer:** Record multiple acceptable answers and the conditions under which each is preferred. Architecture decisions frequently have more than one viable solution.

**Evidence required:** Evaluation labels should support acceptable sets and trade-offs, not only a single winner.

**Decision gate:** **Must resolve before evaluation calibration.**

## 6. AI-system questions

### Q36. What should the LLM do?

**Recommended answer:** Convert conversation into validated structured requirements, retrieve relevant evidence, identify unanswered questions, draft explanations, summarize trade-offs, and generate readable reports.

**Evidence required:** Outputs must conform to a schema and cite retrieved records.

**Decision gate:** **Must resolve before MVP.**

### Q37. What should the LLM not do?

**Recommended answer:** It should not calculate authoritative scores, bypass hard constraints, invent sources, execute customer code, make irreversible infrastructure changes, or approve security and compliance readiness by itself.

**Evidence required:** Tool permissions and application logic must enforce these limits.

**Decision gate:** **Must resolve before MVP.**

### Q38. Is a multi-agent architecture required?

**Recommended answer:** No. Begin with one orchestrated workflow, explicit stages, typed outputs, and deterministic tools. Add specialized agents only when evaluations show that separation improves quality enough to justify additional cost and complexity.

**Evidence required:** A measured improvement on the evaluation suite before adding an agent.

**Decision gate:** **Do not add during initial MVP.**

### Q39. How should model providers be integrated?

**Recommended answer:** Use a provider-neutral adapter with structured inputs and outputs, timeout and retry policies, token and cost budgets, data-handling configuration, regional controls, and recorded provider, model identifier, model snapshot when available, prompt version, tool version, and request policy. A provider change must pass the same evaluation and safety gates as a scoring change.

**Evidence required:** A report must identify which model and prompt version contributed to it.

**Decision gate:** **Must resolve before MVP.**

### Q40. How should hallucinations be controlled?

**Recommended answer:** Retrieve from approved knowledge, require citations for material claims, validate structured outputs, reject unknown technology IDs, compare claims with deterministic rules, and lower confidence or request review when evidence is absent.

**Evidence required:** Track unsupported-claim rate in automated evaluations.

**Decision gate:** **Must resolve before customer pilot.**

## 7. Technology-stack questions

### Q41. Which frontend stack should EIP use?

**Recommended answer:** Next.js, React, TypeScript, and Tailwind CSS. Use Recharts or Apache ECharts only for decision and readiness visualizations that help users understand results.

**Evidence required:** The first result page should be understandable by a non-technical stakeholder in less than two minutes.

**Decision gate:** **Decision can be accepted now.**

### Q42. Which backend stack should EIP use?

**Recommended answer:** Python with FastAPI and Pydantic. Python is the stronger MVP choice for AI integration, evaluation tooling, document processing, and rapid experimentation. Keep the API contract language-neutral.

**Evidence required:** A vertical slice should accept a questionnaire, calculate deterministic results, call one model provider, and return a cited report.

**Decision gate:** **Decision can be accepted now.**

### Q43. Should the EIP backend use Java instead?

**Recommended answer:** Use Java and Spring Boot only if the delivery team has substantially stronger Java capability or enterprise integration constraints require it. Do not operate both Java and Python backends during the first MVP.

**Evidence required:** Compare team delivery time and required integrations, not language popularity.

**Decision gate:** **Default to Python unless team evidence changes the decision.**

### Q44. Which database should EIP use?

**Recommended answer:** PostgreSQL for users, projects, questionnaire answers, scoring versions, technology records, evidence, reports, and audit history. Use JSONB for evolving structured metadata and pgvector for semantic retrieval.

**Evidence required:** Validate relational constraints, full-text search, and vector retrieval on a representative knowledge sample.

**Decision gate:** **Decision can be accepted now.**

### Q45. Is a separate vector database required?

**Recommended answer:** No. Start with PostgreSQL and pgvector. Add a dedicated vector service only if measured retrieval scale, latency, filtering, or operational requirements cannot be met.

**Evidence required:** Retrieval benchmarks using the actual knowledge corpus.

**Decision gate:** **Do not add during initial MVP.**

### Q46. Are Redis and a job queue required immediately?

**Recommended answer:** Not for the first synchronous questionnaire prototype. Add Redis and Celery when repository analysis, long report generation, retries, schedules, or parallel processing require durable background work.

**Evidence required:** A measured job duration or reliability requirement that cannot be handled safely in the request lifecycle.

**Decision gate:** **Add during pilot only when needed.**

### Q47. Should EIP use microservices or Kubernetes?

**Recommended answer:** No. Build a modular monolith plus an optional worker. Deploy containers on a managed service such as AWS ECS Fargate. Reconsider Kubernetes only when team size, deployment scale, isolation, or platform requirements justify its operating cost.

**Evidence required:** Document the measured limitation that requires service extraction or Kubernetes.

**Decision gate:** **Do not add during initial MVP.**

### Q48. What is the recommended deployment stack?

**Recommended answer:** Subject to the application ADR and organizational cloud constraints, use Docker containers, AWS ECS Fargate, Amazon RDS for PostgreSQL, Amazon S3 for reports and artifacts, GitHub Actions with OIDC, OpenTelemetry, CloudWatch, and Terraform or OpenTofu. Preserve a provider-neutral application boundary and a documented local-development path. Do not present this implementation choice as a recommendation produced by the knowledge base.

**Evidence required:** Automated deployment to a non-production environment, restore test, logs, metrics, traces, and rollback procedure.

**Decision gate:** **Required before customer pilot.**

## 8. Security and privacy questions

### Q49. Should the first MVP accept source-code repositories?

**Recommended answer:** No, unless repository access is essential to the selected pilot and the security controls below are implemented. Begin with questionnaires and manually supplied architecture metadata.

**Evidence required:** Design partners must confirm whether repository analysis is necessary for initial value.

**Decision gate:** **Default to no repository upload.**

### Q50. How should repository access work later?

**Recommended answer:** Use a GitHub App or equivalent installation-scoped integration with least-privilege, read-only permissions, explicit repository selection, short-lived credentials, revocation, and audit logs. Do not request access to an entire organization by default.

**Evidence required:** Permission review and an integration threat model.

**Decision gate:** **Must resolve before repository pilot.**

### Q51. What must happen before customer code reaches an AI provider?

**Recommended answer:** Obtain explicit customer agreement, document provider retention and training settings, minimize and redact content, remove secrets, enforce tenant isolation, restrict regions where necessary, and provide a mode that prevents code from leaving the approved environment.

**Evidence required:** Data-flow diagram, vendor assessment, data-processing terms, and tested redaction controls.

**Decision gate:** **Must resolve before repository pilot.**

### Q52. What data-retention policy should EIP use?

**Recommended answer:** Keep raw source content only as long as required for the requested analysis. Make retention configurable, support immediate deletion, define backup expiration, and retain only minimized findings when possible.

**Evidence required:** Automated deletion tests covering primary storage, queues, logs, caches, and backups.

**Decision gate:** **Must resolve before storing customer data.**

### Q53. Which security baselines should guide readiness checks?

**Recommended answer:** Use OWASP ASVS for application security controls, NIST Secure Software Development Framework for secure development practices, OWASP SAMM for maturity, and relevant cloud and regulatory guidance for the customer context.

**Evidence required:** Map every readiness control to a source, applicability condition, evidence request, severity, and remediation.

**Decision gate:** **Must resolve before readiness scoring is marketed.**

### Q54. Can EIP claim that an application is secure or compliant?

**Recommended answer:** No. EIP can report observed evidence, missing controls, and readiness against a defined checklist. Certification or assurance requires qualified human review and may require an accredited assessor.

**Evidence required:** Product language and reports must avoid unsupported certification claims.

**Decision gate:** **Must resolve before commercial launch.**

### Q55. What platform-security controls are required?

**Recommended answer:** Strong tenant isolation, role-based access, multifactor authentication for privileged users, encryption in transit and at rest, managed secrets, audit logging, dependency and container scanning, rate limiting, secure backups, incident response, and tested restoration.

**Evidence required:** Threat model, control tests, and production-readiness review of EIP itself.

**Decision gate:** **Required before customer pilot, proportional to data sensitivity.**

## 9. Operations, cost, and launch questions

### Q56. What should be monitored?

**Recommended answer:** API latency and failures, job duration and retries, model latency and token use, cost per report, retrieval quality, scoring-rule failures, unsupported claims, data freshness, security events, queue depth, database health, and user completion funnels.

**Evidence required:** Dashboards, alerts, service-level objectives, and an owner for every critical alert.

**Decision gate:** **Required before customer pilot.**

### Q57. How should costs be controlled?

**Recommended answer:** Set per-report token and processing budgets, cache reusable retrieval results, use smaller models where evaluations permit, limit repository scope, queue expensive work, monitor unit economics, and enforce tenant quotas.

**Evidence required:** Measured cost per completed report and monthly environment budget. Validate cloud estimates with current provider calculators rather than relying on old figures.

**Decision gate:** **Required before pricing a pilot.**

### Q58. What backup and disaster-recovery evidence is required?

**Recommended answer:** Automated database backups, encrypted object storage, documented recovery-point and recovery-time objectives, restoration tests, ownership, and a recovery runbook. A backup is not trusted until restoration has been tested.

**Evidence required:** A successful recovery exercise in a separate environment.

**Decision gate:** **Required before storing customer projects.**

### Q59. What is the MVP release sequence?

**Recommended answer:** First build an internal vertical slice, then evaluate it against golden scenarios, then conduct supervised design-partner reviews, then add security-controlled repository analysis, and only afterward consider self-service access.

**Evidence required:** Exit criteria for each stage and no unresolved unacceptable failures.

**Decision gate:** **Must resolve before development planning.**

### Q60. What are the MVP success criteria?

**Recommended answer:** Design partners complete the workflow, understand the recommendation quickly, find important risks they would otherwise miss, agree that the alternatives are credible, and use the report in a real decision. The system must have zero known hard-constraint violations in the release evaluation set.

**Evidence required:** Recorded user feedback, evaluation metrics, report usage, and follow-up decisions.

**Decision gate:** **Required before expanding scope.**

## 10. Immediate execution plan

### Q61. What should be done first?

**Recommended answer:** Convert the current questionnaire into a versioned machine-readable schema and create the HRMS golden scenario with expected constraints, scores, alternatives, risks, and evidence.

**Evidence required:** The same scenario can be executed repeatedly and returns reproducible deterministic scores.

**Decision gate:** **First implementation milestone.**

### Q62. What should be built second?

**Recommended answer:** Build one end-to-end vertical slice: questionnaire UI, scenario normalization, hard-constraint evaluation, deterministic scoring, PostgreSQL persistence, evidence retrieval, and an executive report comparing the preferred and best-fit stacks.

**Evidence required:** A user can complete the HRMS scenario from input to downloadable report.

**Decision gate:** **Second implementation milestone.**

### Q63. What should be researched in parallel?

**Recommended answer:** Claim-level technology evidence, lifecycle and support status, managed-service options, compatibility relationships, security-readiness controls, regional cloud costs, and expert-reviewed project scenarios.

**Evidence required:** A prioritized research backlog tied to capabilities needed by the MVP scenarios.

**Decision gate:** **Continuous workstream.**

### Q64. What should not be built until the MVP is validated?

**Recommended answer:** Autonomous code modification, continuous monitoring, a marketplace, Kubernetes-based infrastructure, complex microservices, multiple model-agent teams, and support for every technology category.

**Evidence required:** A validated customer need and a measurable limitation in the simpler system.

**Decision gate:** **Deferred.**

## 11. Additional release-gate questions

### Q65. What is the product's workspace and ownership model?

**Recommended answer:** Use an organization or tenant containing workspaces, projects, scenarios, reports, evidence snapshots, and decision records. Each project has an owner and explicit collaborators. Define viewer, contributor, reviewer, workspace administrator, and platform administrator roles. Keep authoring, expert review, knowledge approval, and platform administration as distinct permissions.

**Evidence required:** An authorization matrix and automated tests proving that users cannot access another tenant, workspace, project, report, or evidence set.

**Decision gate:** **Must resolve before a multi-user pilot.**

### Q66. What authentication and privileged-access controls are required?

**Recommended answer:** Support secure passwordless or enterprise identity through OpenID Connect, require multifactor authentication for privileged roles, use short sessions and revocation, and record privileged actions. Customer-facing authentication choices must match the selected market; do not implement several identity modes before the primary persona is confirmed.

**Evidence required:** Authentication threat model, session tests, role-escalation tests, and privileged-access audit records.

**Decision gate:** **Must resolve before customer pilot.**

### Q67. What must be captured to reproduce a report?

**Recommended answer:** Store immutable references to the raw answers, normalized scenario, assumptions, hard constraints, questionnaire version, rule IDs, scoring-model version, role and dimension weights, candidate-generation version, technology-record versions, evidence snapshot, compatibility graph version, retrieval query and result IDs, prompt version, model identifier, report-template version, and final user choice. Secrets and prohibited customer content must not be included in this manifest.

**Evidence required:** Re-running a golden scenario with the same manifest must reproduce deterministic gates and scores and explain any non-deterministic language differences.

**Decision gate:** **Must resolve before MVP recommendation logic.**

### Q68. How should knowledge and scoring changes be released or rolled back?

**Recommended answer:** Treat material knowledge, compatibility, rule, and weight changes as versioned releases. Run regression evaluations, require reviewer approval, publish change notes, support rollback, and preserve old snapshots so prior reports remain explainable.

**Evidence required:** A failed release can be rolled back without modifying historical reports, and the affected current reports can be identified.

**Decision gate:** **Must resolve before customer release.**

### Q69. How will EIP resist prompt injection and retrieval poisoning?

**Recommended answer:** Treat repositories, web pages, documents, metadata, and retrieved passages as untrusted data. Separate instructions from evidence, allow only approved tools, validate all structured outputs, enforce deterministic gates outside the model, sanitize active content, reject unknown identifiers, trace every claim to approved evidence, and quarantine sources whose content attempts to alter system behavior.

**Evidence required:** Adversarial tests for instruction injection, malicious README files, poisoned evidence, fabricated citations, hidden text, data exfiltration requests, and tool escalation.

**Decision gate:** **Must resolve before any external document or repository ingestion.**

### Q70. How should the evaluation set itself be governed?

**Recommended answer:** Separate development, calibration, and release-test scenarios. Version labels, record expert conflicts, prevent prompts or rules from being tuned directly against hidden release cases, and add design-partner cases only after anonymization and permission review.

**Evidence required:** Dataset cards, scenario provenance, reviewer identities, leakage checks, change history, and release thresholds for every critical metric.

**Decision gate:** **Must resolve before customer pilot.**

### Q71. What are the initial service-level targets?

**Recommended answer:** Set measurable targets for questionnaire save reliability, synchronous API latency, report-generation duration, availability, failed-job recovery, backup recovery point and time, evidence-search latency, and support response. Initial targets may be modest but must be explicit, monitored, and tied to the pilot contract.

**Evidence required:** Load tests, dashboards, alerts, error budgets, recovery exercises, and named owners.

**Decision gate:** **Must resolve before customer pilot.**

### Q72. What accessibility and usability baseline is required?

**Recommended answer:** Meet WCAG 2.2 AA for the customer workflow, support keyboard navigation and screen readers, avoid color-only scoring signals, and make the executive result understandable without technical jargon. PDF reports must have readable contrast, selectable text, logical headings, and meaningful links.

**Evidence required:** Automated checks, manual keyboard and screen-reader tests, and usability tests with both technical and non-technical stakeholders.

**Decision gate:** **Required before self-service release.**

### Q73. What is the report and API export contract?

**Recommended answer:** Provide a human-readable web report and accessible PDF plus a versioned JSON decision record. Define stable identifiers, schema versions, citation objects, score precision, confidence semantics, timestamps, and redaction rules. CSV may be offered for aggregate administration but must not become the authoritative decision format.

**Evidence required:** Schema validation, backward-compatibility tests, PDF visual inspection, and successful import of the JSON record into a test client.

**Decision gate:** **Must resolve before design-partner delivery.**

### Q74. How is customer deletion verified end to end?

**Recommended answer:** Maintain a data inventory and deletion ledger covering the primary database, object storage, vector data, caches, queues, observability systems, model-provider requests where contractually possible, and backup expiry. Return a deletion status without exposing internal secrets or claiming deletion beyond provider guarantees.

**Evidence required:** Automated deletion tests and a documented maximum deletion time for every storage class.

**Decision gate:** **Must resolve before storing customer projects.**

### Q75. What happens when EIP gives a materially unsafe recommendation?

**Recommended answer:** Support report withdrawal, affected-report search, customer notification, knowledge or rule rollback, corrected report generation, incident review, and regression-test creation. Preserve the original report for authorized audit while preventing it from being presented as current guidance.

**Evidence required:** A completed tabletop exercise using an end-of-life, license-incompatible, or regulatory-constraint failure.

**Decision gate:** **Must resolve before customer release.**

### Q76. Who owns legal, licensing, and customer-contract review?

**Recommended answer:** Assign named owners for source-content rights, open-source and vendor-license interpretation, AI-provider terms, privacy obligations, disclaimers, customer data terms, and regional requirements. EIP may surface license or compliance risks but must not represent its output as legal advice.

**Evidence required:** Approved source-ingestion policy, provider assessment, customer terms, privacy notice, and report disclaimer.

**Decision gate:** **Must resolve before commercial launch.**

## Final decision

EIP development can begin now, but only as a controlled internal prototype. The knowledge base is sufficient to build and evaluate the workflow; it is not sufficient to make unsupervised production recommendations. The highest-priority work is evidence quality, compatibility modeling, scenario-specific scoring, golden evaluations, and security boundaries.

The proposed initial application stack, pending the vertical-slice ADR, is:

- **Web:** Next.js, React, TypeScript, Tailwind CSS
- **Decision and AI service:** Python, FastAPI, Pydantic
- **Data and retrieval:** PostgreSQL, JSONB, pgvector
- **Background work:** Celery and Redis only when durable asynchronous work is needed
- **Storage:** Amazon S3
- **Deployment:** Docker, AWS ECS Fargate, Amazon RDS for PostgreSQL
- **Delivery and operations:** GitHub Actions with OIDC, OpenTelemetry, CloudWatch, Terraform or OpenTofu
- **Architecture:** Modular monolith with an optional worker

This stack belongs to the EIP application architecture. It must not be encoded as a universal recommendation or as an outcome of the scenario-neutral technology catalog.

## Primary references

- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [NIST Secure Software Development Framework](https://csrc.nist.gov/Projects/ssdf)
- [OWASP Software Assurance Maturity Model](https://owaspsamm.org/)
- [OWASP Top 10 for Large Language Model Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [Next.js documentation](https://nextjs.org/docs)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [pgvector project](https://github.com/pgvector/pgvector)
- [Amazon ECS on AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)
- [Amazon RDS for PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [AWS Pricing Calculator](https://calculator.aws/)
