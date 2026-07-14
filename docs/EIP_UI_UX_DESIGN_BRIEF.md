# Document 3 — EIP UI/UX Design Brief

| Document field | Value |
|---|---|
| Product | Engineering Intelligence Platform (EIP) |
| Document ID | EIP-DES-003 |
| Status | Draft for product and engineering review |
| Primary audience | Product, design, frontend engineering, data visualization, accessibility, and QA |
| Related documents | Technology Questionnaire, Recommendation Engine, Scoring Model, Pre-Development Questions and Answers |
| Last updated | 14 July 2026 |

> **Naming clarification:** In this project, EIP means **Engineering Intelligence Platform**. It is a technology-decision and production-readiness assistant. It is not an Enterprise Integration Platform, connector orchestration product, or workflow-execution engine.

## 1. Executive summary

EIP helps teams make defensible engineering decisions. A user describes an application, identifies requirements and preferred technologies, and receives a transparent comparison between the strongest version of that preferred stack and the best-fit alternative. EIP explains the score, hard constraints, risks, confidence, evidence, and next actions while leaving the final choice with the user.

The interface must make a complex engineering decision understandable to a non-technical stakeholder in less than two minutes while allowing technical users to inspect every assumption, rule, score, compatibility relationship, and source.

The experience should feel calm, rigorous, trustworthy, and operationally mature. It should not resemble an experimental chatbot or a decorative analytics demo.

## 2. Design objective

Design a responsive web application that enables users to:

1. Create a project assessment.
2. Answer a progressive technology-decision questionnaire.
3. State a preferred language, framework, database, cloud, or complete stack.
4. Review assumptions and hard constraints before scoring.
5. Compare the preferred stack with the independently selected best-fit alternative.
6. Understand why scores differ and which answers influenced them.
7. Inspect evidence, freshness, compatibility, uncertainty, risks, and cost drivers.
8. Select a final option and record the decision rationale.
9. Export an executive report and a detailed engineering report.
10. Review and maintain the underlying engineering knowledge base.

## 3. Product experience goals

### 3.1 Primary goals

- **Fast comprehension:** communicate the recommendation, most important trade-off, and next action within two minutes.
- **Decision transparency:** expose the questions, constraints, weights, scoring version, and evidence behind the result.
- **Respect user preference:** show the strongest viable implementation of the user's preference without biasing the independent best-fit search.
- **Calibrated trust:** distinguish fact, assumption, preference, inference, and unknown information.
- **Safe recommendations:** make hard-constraint failures and low-confidence conclusions impossible to overlook.
- **Progressive complexity:** lead with the decision, then allow users to inspect technical depth.
- **Repeatability:** make assessments reproducible and preserve the history of changing answers, evidence, and model versions.

### 3.2 Non-goals for the initial product

- A chat-only experience with no structured decision state.
- Autonomous code changes or infrastructure provisioning.
- Security or compliance certification.
- A universal technology leaderboard detached from a project scenario.
- A workflow-builder canvas for enterprise integrations.
- An interface that presents an LLM response as authoritative evidence.

## 4. Target users

| Persona | Primary need | Interface priority |
|---|---|---|
| Technical founder | Select a credible stack quickly without creating future operational problems | Guided questions, plain-language comparison, cost and delivery implications |
| Engineering manager | Balance delivery time, team capability, maintainability, and hiring | Team-fit evidence, delivery risks, decision record, shareable report |
| Architect or staff engineer | Validate constraints, architecture, compatibility, and trade-offs | Full score breakdown, evidence, assumptions, architecture view, version history |
| Security or platform reviewer | Identify production-readiness gaps and high-risk recommendations | Control mapping, risk severity, evidence state, remediation ownership |
| Knowledge curator | Maintain technology records and scoring evidence | Data quality, freshness, review workflow, source traceability |
| Executive stakeholder | Understand the recommendation and business impact | Executive summary, confidence, cost range, major risks, final decision |

## 5. Experience principles

### 5.1 Decision before detail

The first result view answers five questions immediately:

1. What did the user prefer?
2. Is that preference viable?
3. What is the best-fit alternative?
4. Why is one option stronger for this scenario?
5. What should happen next?

Detailed score dimensions, evidence, rules, and raw answers remain available through progressive disclosure.

### 5.2 Evidence before authority

EIP should never rely on confident wording alone. Material claims must display a source, evidence date, and confidence state. The UI must distinguish:

- Verified evidence
- Expert-reviewed guidance
- Scenario inference
- User-provided fact
- User preference
- Assumption requiring confirmation
- Missing or stale information

### 5.3 Comparison before ranking

Do not reduce the result to one large score. Show the preferred and best-fit tracks side by side using the same scoring dimensions and model version. Explain material differences and show when both choices are viable.

### 5.4 Constraints before scores

A hard-constraint failure must appear above numeric scores. A high baseline score cannot visually compensate for an incompatibility, unsupported lifecycle, regulatory failure, or deployment restriction.

### 5.5 Human decision remains visible

Recommendations support a decision; they do not replace it. The selected option, decision owner, date, rationale, dissent, and follow-up conditions should be recorded separately from the generated recommendation.

### 5.6 Calm technical clarity

The product should feel:

- Reliable and methodical
- Intelligent without appearing experimental
- Data-rich without becoming visually dense
- Precise without presenting false certainty
- Professional without feeling cold
- Calm when showing risk or uncertainty

Avoid excessive gradients, decorative illustrations, glass effects, animated AI motifs, and unnecessary card nesting.

## 6. Information architecture

### 6.1 Primary navigation

| Area | Purpose |
|---|---|
| Home | Active assessments, recent decisions, review tasks, and knowledge alerts |
| Projects | Project context, assessment history, collaborators, and exported reports |
| Assessments | Questionnaire, requirements, constraints, candidates, results, and final decision |
| Knowledge base | Technology catalog, compatibility, evidence, lifecycle, and review status |
| Evaluations | Golden scenarios, regression results, failure analysis, and scoring calibration |
| Reports | Executive and detailed decision reports |
| Administration | Workspace, roles, integrations, retention, models, and audit configuration |

### 6.2 Project-level navigation

Use a visible assessment stepper rather than independent tabs for the decision workflow:

1. Project context
2. Requirements
3. Preferred stack
4. Constraints and assumptions
5. Candidates
6. Recommendation
7. Final decision

After completion, resource tabs may be used for **Overview**, **Assessments**, **Decisions**, **Reports**, **Activity**, and **Settings**.

## 7. Primary user journey

```mermaid
flowchart LR
    A["Create project"] --> B["Answer high-information questions"]
    B --> C["Choose preferred technologies"]
    C --> D["Confirm constraints and assumptions"]
    D --> E["Generate eligible stack candidates"]
    E --> F["Compare preferred and best-fit tracks"]
    F --> G["Inspect evidence, risk, confidence, and cost drivers"]
    G --> H{"Enough confidence?"}
    H -->|No| I["Answer follow-up question or request expert review"]
    I --> F
    H -->|Yes| J["Record final decision and rationale"]
    J --> K["Export report and create action plan"]
```

The user should always know:

- Where they are in the process
- What information is required next
- Why a question is being asked
- How an answer can affect the result
- Whether the current assessment is complete enough to trust

## 8. Key screens

### 8.1 Home

Show:

- Continue assessment
- Recent decisions
- Assessments waiting for answers or review
- Knowledge records with stale or weak evidence
- Evaluation regressions
- A single primary action: **Start assessment**

Avoid generic vanity KPIs. Every metric must lead to a meaningful action.

### 8.2 Project setup

Collect project name, product type, lifecycle stage, business criticality, owners, expected release date, and optional context. Explain which information is private and how it will be used.

### 8.3 Progressive questionnaire

The questionnaire is a guided decision interview, not a long static form.

Each question should include:

- Plain-language question
- Reason EIP is asking
- Examples or units where helpful
- Answer type and validation
- **I do not know yet** option when valid
- Previous answer and change history
- Impact preview when an answer creates a hard constraint

Show progress as completed decision areas, not a misleading percentage when branching makes the final question count unknown.

### 8.4 Requirements review

Before scoring, present normalized information in five groups:

- Confirmed facts
- Hard constraints
- Preferences
- Assumptions
- Unknowns that could change the ranking

Require explicit confirmation for inferred hard constraints. Provide **Edit answer** links directly from every normalized requirement.

### 8.5 Candidate generation

Show why candidates are included or excluded. Group exclusions by reason, such as lifecycle, compliance, deployment, team, budget, or compatibility. Do not hide an excluded user preference.

### 8.6 Recommendation overview

The top of the page must contain:

- Recommendation statement
- Confidence and evidence freshness
- Preferred-stack status
- Best-fit alternative
- Most influential requirement
- Largest risk
- Next recommended action

Use a two-column comparison on larger screens and a clearly ordered stacked comparison on mobile.

### 8.7 Detailed comparison

Compare both tracks across:

- Maturity
- Ecosystem
- Developer experience
- Performance
- Scalability
- Operability
- Security and governance
- Portability and lock-in
- Cost
- Future outlook
- Team fit
- Delivery fit
- Stack compatibility
- Evidence confidence

Users must be able to view the raw value, scenario weight, weighted contribution, supporting requirement, and evidence for each dimension.

### 8.8 Technology detail

Show identity, category, lifecycle, baseline profile, scenario fit, best-use cases, avoid conditions, strengths, limitations, compatible technologies, managed alternatives, official sources, evidence freshness, and review history.

Clearly separate baseline catalog scores from the active project score.

### 8.9 Production-readiness review

Organize readiness findings by severity and domain:

- Architecture
- Security
- Reliability
- Performance
- Data
- Deployment
- Observability
- Backup and recovery
- Cost governance
- Testing and documentation

Each finding needs impact, evidence, recommendation, owner, status, and release-gate classification.

### 8.10 Final decision

Allow the user to select:

- Preferred stack
- Best-fit alternative
- Another or hybrid option
- More information required

Capture rationale, decision owner, reviewers, assumptions accepted, risks accepted, revisit date, and conditions that would trigger reevaluation.

## 9. Application shell and layout

### 9.1 Desktop

- Maximum content width: 1440px
- Persistent left navigation: 240px expanded and 64px collapsed
- Top utility bar: 64px
- Main page gutter: 32px
- Optional evidence or detail drawer: 400–480px
- Reading-width content: 680–780px
- Comparison content may use the full available width

### 9.2 Tablet

- Navigation becomes a collapsible drawer
- Main gutter: 24px
- Side panels become overlays or move below the primary content
- Comparison remains side by side only when labels and evidence remain readable

### 9.3 Mobile

- Main gutter: 16px
- Navigation uses a compact drawer
- Comparison becomes a consistent vertical sequence: recommendation, preferred track, best-fit track, differences, evidence, actions
- Tables become cards or support intentional horizontal scrolling with the primary identifier fixed
- Report review and simple questionnaire completion are fully supported
- Complex knowledge editing may use a reduced interface

## 10. Visual design system

The initial design system should extend the tokens already implemented in `dashboard/app/globals.css` rather than introduce a competing palette.

### 10.1 Core color tokens

| Token | Light value | Recommended use |
|---|---:|---|
| `background` | `#F4F7FB` | Application background |
| `surface` | `#FFFFFF` | Primary panels, cards, dialogs |
| `surface-2` | `#F7F9FC` | Secondary and grouped surfaces |
| `surface-3` | `#EEF3F9` | Subtle controls and selected regions |
| `text` | `#142033` | Primary text |
| `muted-text` | `#65738A` | Supporting text and metadata |
| `border` | `#DFE6EF` | Standard borders and dividers |
| `border-strong` | `#CCD6E3` | Control boundaries and emphasized dividers |
| `primary` | `#276FFF` | Primary actions, links, active navigation, focus |
| `primary-hover` | `#195DDF` | Primary hover state |
| `primary-soft` | `#EAF1FF` | Selection, information, subtle emphasis |
| `success` | `#139B72` | Verified, viable, complete, healthy |
| `warning` | `#B86B00` | Trade-off, stale evidence, attention required |
| `uncertainty` | `#7256D8` | Assumption, pending review, model inference |
| `danger` | `#C44B4B` | Hard-constraint failure, critical risk, destructive action |

Semantic states must include text and, where useful, an icon. Never communicate meaning through color alone.

### 10.2 Dark theme

Dark mode is supported for extended technical review, but light mode remains the default for executive reading and exported reports. Use the existing dark tokens in `globals.css`. Do not merely invert colors; verify chart contrast, focus visibility, semantic states, and code surfaces independently.

### 10.3 Score colors

Score color is contextual, not universal:

- Strong fit: success
- Viable: primary
- Significant trade-offs: warning
- Poor fit or hard failure: danger
- Unknown or awaiting evidence: uncertainty or neutral

A score must always be accompanied by a text band and explanation. A hard-constraint failure uses a distinct **Not eligible** state rather than a very low score alone.

## 11. Typography

### 11.1 Primary typeface

Use **Geist Sans**, matching the existing Next.js application.

Fallback stack:

```css
font-family: "Geist", Inter, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```

### 11.2 Monospace typeface

Use **Geist Mono** for rule IDs, technology identifiers, source versions, API payloads, formulas, and diagnostic output.

```css
font-family: "Geist Mono", "JetBrains Mono", Consolas, monospace;
```

### 11.3 Type scale

| Style | Size / line height | Weight | Usage |
|---|---:|---:|---|
| Display | 40px / 46px | 650 | Onboarding and major result statement |
| H1 | 32px / 40px | 650 | Page title |
| H2 | 24px / 32px | 650 | Major section |
| H3 | 18px / 26px | 650 | Card, comparison, or drawer section |
| Body large | 16px / 25px | 400 | Executive summaries and introductions |
| Body | 14px / 22px | 400 | Standard interface content |
| Body strong | 14px / 22px | 600 | Labels and important values |
| Small | 12px / 18px | 400 | Evidence dates, metadata, and helper text |
| Code | 13px / 20px | 400 | IDs, formulas, and structured data |

Use sentence case for headings, navigation, form labels, and actions. Do not use body text smaller than 12px.

## 12. Spacing, shape, and elevation

Use a 4px base grid.

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4px | Compact internal adjustment |
| `space-2` | 8px | Icon-to-label and inline gaps |
| `space-3` | 12px | Compact control padding |
| `space-4` | 16px | Standard component padding and field gap |
| `space-5` | 20px | Form groups |
| `space-6` | 24px | Card and panel padding |
| `space-8` | 32px | Section separation |
| `space-10` | 40px | Major grouping |
| `space-12` | 48px | Page-level separation |
| `space-16` | 64px | Onboarding and empty-state layouts |

Shape standards:

- Compact control radius: 8px
- Standard control radius: 9px
- Card radius: 13–15px
- Modal and large panel radius: 15px
- Pill radius: 999px
- Border: 1px solid `border`
- Default elevation: minimal
- Floating elevation: soft low-opacity shadow

Use elevation for menus, dialogs, drawers, tooltips, and drag interactions—not for every surface.

## 13. Component specifications

### 13.1 Buttons

- **Primary:** one per action region; represents the recommended next action.
- **Secondary:** alternatives such as save draft, compare, or export.
- **Tertiary:** low-emphasis actions, links, and disclosure.
- **Destructive:** used only for explicit deletion, revocation, or irreversible reset.

Every button requires default, hover, pressed, focus, loading, disabled, and permission-denied behavior. Labels describe the action: **Generate recommendation**, **Confirm constraints**, **Choose this stack**, or **Request expert review**.

### 13.2 Forms

- Labels appear above controls.
- Helper text explains why information matters.
- Units are included in the control.
- Validation is inline and summarized at submission.
- Unknown is distinct from empty, zero, and not applicable.
- Inferred values require confirmation.
- Advanced technical fields remain collapsed until relevant.
- Saved answers show provenance and last change.

### 13.3 Assessment question card

Each question card includes:

- Decision category
- Question and concise explanation
- Answer control
- Examples
- Confidence or certainty input when relevant
- Why this matters disclosure
- Previous and next navigation
- Save state

When an answer creates or removes a hard constraint, announce the change without waiting until the final result.

### 13.4 Recommendation card

Display:

- Stack name and role
- Recommendation state
- Overall score band
- Confidence
- One-sentence rationale
- Top strengths
- Largest trade-off
- Hard-constraint status
- Evidence freshness
- **View details** action

The preferred-stack card must be labeled **Your preferred track**. The independent result must be labeled **Best-fit alternative**. Avoid winner/loser language when both are viable.

### 13.5 Constraint alert

Use a high-visibility panel containing:

- Constraint name
- Source answer or policy
- Failed candidate
- Why it is blocking
- Possible resolution
- Whether user confirmation or expert review is required

### 13.6 Confidence badge

Confidence is displayed as **High**, **Medium**, **Low**, or **Insufficient evidence**, never as an unexplained percentage. The detail view explains contributing factors: answer completeness, evidence quality, freshness, evaluation coverage, and unresolved conflicts.

### 13.7 Evidence citation

Every citation component includes source title, source type, publisher, relevant technology version, verified date, claim supported, and external link. Stale or conflicting evidence must be visually explicit.

### 13.8 Comparison table

- Keep dimension labels fixed during horizontal scrolling.
- Show preferred and best-fit tracks in the same row.
- Provide raw score, weight, contribution, and reason.
- Highlight material differences, not every numerical variation.
- Allow users to hide dimensions that do not affect the result.
- Provide an accessible non-visual summary.

### 13.9 Risk and recommendation item

Each item contains severity, affected area, business impact, evidence, recommended action, owner, due state, and release-gate status. Use consistent wording and ordering across architecture, security, cost, and readiness reviews.

### 13.10 Tables, drawers, and dialogs

Use tables for technologies, evidence, evaluation scenarios, assessment history, and audit activity. Include sorting, filtering, search, column configuration, pagination or virtualization, empty/loading/error states, and accessible row navigation.

Use right-side drawers for evidence, technology detail, score contribution, and contextual inspection. Use dialogs for confirmations and small focused inputs. Use full pages for assessments, comparisons, knowledge editing, and report review.

## 14. Data visualization standards

Charts must answer a decision question and include a plain-language interpretation.

| Decision need | Preferred pattern |
|---|---|
| Compare two or more stacks | Grouped horizontal bars or aligned dot plot |
| Explain weighted contribution | Contribution bars or waterfall chart |
| Show dimension profile | Aligned horizontal bars; radar only as a secondary overview |
| Show technology-category coverage | Sorted bar chart |
| Show score distribution | Histogram |
| Show evidence freshness | Age bands or timeline |
| Show compatibility | Filterable relationship graph or matrix |
| Show evaluation regressions | Trend line and failure table |
| Show risk composition | Stacked bars by domain and severity |

Requirements:

- Start numeric axes at zero when bar length represents magnitude.
- Include units, scale, scenario, and scoring-model version.
- Use the same dimension order everywhere.
- Do not use pie or donut charts for close comparisons.
- Avoid 3D charts, decorative gauges, and unexplained composite scores.
- Provide keyboard-accessible data and a table alternative.
- Pair every chart with **What this shows**, **Why it matters**, and **Recommended action**.
- Make underlying records inspectable.

## 15. AI interaction design

AI is a supporting capability, not the primary information architecture.

### 15.1 Structured conversation

The assistant may ask and clarify questions conversationally, but confirmed answers must appear in structured project state. Users should never need to search chat history to understand what EIP believes.

### 15.2 Streaming and progress

For longer analysis, show meaningful stages:

1. Validating requirements
2. Applying hard constraints
3. Building candidate stacks
4. Calculating scenario scores
5. Retrieving and checking evidence
6. Drafting the comparison

Do not show fabricated precision or theatrical “thinking” messages.

### 15.3 Corrections

Every generated assumption, normalized requirement, and recommendation must be editable or challengeable. Provide **Why?**, **Show evidence**, **Change answer**, and **Report a problem** actions where appropriate.

### 15.4 Failure behavior

If the model is unavailable, deterministic questionnaire, constraints, scoring, saved assessments, and evidence browsing should continue to function. Explain which narrative features are temporarily unavailable.

## 16. Trust and transparency patterns

Every recommendation report must expose:

- Scenario and answer version
- Scoring-model version
- Knowledge snapshot date
- Model and prompt version when an LLM contributed
- Hard constraints applied
- Major assumptions
- Unknowns that could change the ranking
- Evidence freshness and conflicts
- Excluded candidates and reasons
- Human reviewers and final decision

Use a persistent **Decision basis** action from the recommendation overview.

## 17. Empty, loading, error, and permission states

### Empty states

Explain the value of the area and present one primary next action. Examples:

- No assessments: **Start your first assessment**
- No preferred stack: **Add a preferred technology** or **Continue without a preference**
- No trusted evidence: **Request knowledge review**

### Loading states

Use skeletons for predictable content. For analysis, use stage-based progress and allow navigation away when work can continue asynchronously.

### Error states

Include:

- Plain-language summary
- Affected stage or data
- Whether saved work is safe
- Recovery action
- Correlation ID for support
- Sanitized technical details in disclosure

### Permission states

Do not present authorization failure as missing data. State which role or approval is required and provide a safe route to request access.

## 18. Interaction and motion

Motion explains hierarchy and state change.

| Interaction | Duration |
|---|---:|
| Hover and focus | 100–150ms |
| Tooltip and menu | 120–180ms |
| Drawer and dialog | 180–240ms |
| Comparison reordering | 180–240ms |
| Saved or completed confirmation | Up to 250ms |

Respect `prefers-reduced-motion`. Do not continuously animate AI, confidence, health, or risk states. Never use animation to imply certainty or intelligence.

## 19. Accessibility requirements

Target **WCAG 2.2 Level AA**. W3C recommends using the latest WCAG 2 version, and WCAG 2.2 adds criteria covering focus visibility, target size, dragging alternatives, consistent help, redundant entry, and accessible authentication.

Required behavior:

- Complete keyboard navigation
- Visible focus indicators that are not obscured
- Skip-navigation links
- Semantic headings and landmarks
- Programmatically associated labels, instructions, and errors
- Error summary with links to invalid fields
- Text alternatives for icons and charts
- Live announcements for analysis, validation, save, and export status
- No state communicated by color alone
- Browser zoom support to 200% without loss of information
- Minimum target size consistent with WCAG 2.2 AA requirements; prefer 44×44px for primary touch controls
- No drag-only interaction
- Accessible authentication without cognitive-function tests where possible
- Data-table alternative for every visualization
- Logical reading and focus order in responsive layouts and drawers

Reference: [W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/).

## 20. Content design and voice

The interface voice is direct, calm, specific, respectful, and transparent about uncertainty.

### Preferred

> Python/FastAPI leads for this AI-heavy workload because delivery speed and library compatibility have high scenario weights. Java/Spring Boot remains viable because your team already operates it successfully.

### Avoid

> Python is the best language and should replace Java.

### Preferred

> Two unanswered questions could change this recommendation: the production deadline and the team's Python support capability.

### Avoid

> Analysis confidence: 63.7%.

Content rules:

- Explain acronyms on first use.
- Prefer “best fit for this scenario” over “best technology.”
- State the reason before implementation detail.
- Separate observed evidence from inference.
- Use action labels such as **Confirm requirement**, **Compare stacks**, **Choose this option**, and **Request review**.
- Do not anthropomorphize the model or imply that it independently understands the customer's business.

## 21. Privacy and security experience

- Clearly label sensitive project information and repository access.
- Explain retention and model-provider handling before data submission.
- Show repository and organization permissions before authorization.
- Use least-privilege, explicit repository selection.
- Display when source content leaves the approved environment.
- Provide visible deletion, export, access history, and revocation controls.
- Never expose secrets, stored credentials, or raw sensitive code in previews, logs, notifications, or exported reports.
- Require explicit confirmation before sharing a report outside the project workspace.

Trust settings must be understandable without requiring the user to read a legal policy first.

## 22. Responsive priorities

| Capability | Desktop | Tablet | Mobile |
|---|---|---|---|
| Project overview | Full | Full | Optimized |
| Questionnaire | Full | Full | Full |
| Requirements review | Full | Full | Stacked |
| Stack comparison | Full side by side | Conditional side by side | Structured stacked view |
| Evidence inspection | Drawer | Overlay | Full-screen detail |
| Knowledge catalog | Full table and charts | Reduced columns | Search and cards |
| Knowledge editing | Full | Limited | Review-focused |
| Evaluation dashboard | Full | Full | Summary and failures |
| Final decision and approval | Full | Full | Full |
| Report reading and export | Full | Full | Full |

## 23. Report and print design

Exported reports use a light, high-contrast print theme and must remain understandable without interactive controls.

Report order:

1. Decision and confidence
2. Executive rationale
3. Preferred versus best-fit comparison
4. Hard constraints and assumptions
5. Major risks and business impact
6. Architecture and operational recommendations
7. Detailed score breakdown
8. Evidence and freshness
9. Final human decision
10. Methodology and version information

Charts require text summaries and should not split critical legends or labels across pages.

## 24. Design and engineering handoff

### Required design artifacts

- End-to-end assessment journey
- Information architecture
- Low-fidelity flows for desktop and mobile
- High-fidelity core screens
- Design tokens for light, dark, and print themes
- Component states and interaction specifications
- Content and error-message inventory
- Chart specifications and accessible alternatives
- Usability-test script
- Accessibility annotations

### Core component stories

Create documented examples for:

- Assessment question
- Requirements summary
- Constraint alert
- Recommendation card
- Stack comparison
- Dimension contribution
- Confidence explanation
- Evidence citation
- Technology detail
- Readiness finding
- Decision form
- Analysis progress
- Empty, error, stale, conflict, and permission states

### Engineering requirements

- Reuse centralized design tokens.
- Prefer semantic HTML before ARIA.
- Test components with keyboard and screen readers.
- Add automated accessibility checks to CI.
- Add responsive and visual-regression coverage for core decision screens.
- Ensure charts have data-table alternatives.
- Preserve scoring and evidence meaning in dark and print themes.

## 25. UX validation plan

Test the product with technical and non-technical participants.

### Core usability tasks

1. Start an assessment and explain why EIP asks a question.
2. Identify which facts, preferences, and assumptions EIP currently holds.
3. Determine whether the preferred stack is viable.
4. Explain why the alternative scored differently.
5. Find the evidence supporting a material claim.
6. Identify an unanswered question that could reverse the ranking.
7. Select a final option and record the rationale.
8. Export and explain the report to another stakeholder.

### Success measures

- At least 80% of participants identify the recommendation, confidence, main trade-off, and next action within two minutes.
- At least 90% can distinguish the preferred track from the best-fit alternative.
- At least 90% can locate evidence and its verification date.
- No participant mistakes a hard-constraint failure for a merely low score.
- Users can complete the questionnaire without relying on chat history.
- Keyboard-only users can complete every core workflow.
- Automated and manual accessibility review finds no unresolved critical or serious issue before pilot release.

## 26. Acceptance criteria

The UI/UX design is ready for MVP implementation when:

- EIP is consistently described as the Engineering Intelligence Platform.
- The structured assessment journey is complete from project setup to final decision.
- Preferred and best-fit tracks use a consistent and accessible comparison pattern.
- Hard constraints, assumptions, unknowns, confidence, and evidence are visually distinct.
- The recommendation overview is understandable in less than two minutes.
- Every material score can be traced to requirements, weights, and evidence.
- The user can correct generated assumptions and answers.
- The design covers loading, empty, error, stale, conflict, permission, and low-confidence states.
- Desktop, tablet, mobile, dark, and print behavior are specified.
- Core workflows meet WCAG 2.2 AA requirements.
- Sensitive-data and repository-access decisions are explicit and understandable.
- The design can be implemented using the existing Next.js, React, TypeScript, Tailwind CSS, and Recharts/ECharts direction.

## 27. Desired product impression

After using EIP, users should feel:

- “I understand what EIP recommends and why.”
- “My preferred stack was evaluated fairly.”
- “I can see which assumptions and requirements shaped the result.”
- “I know which risks matter before development or production.”
- “I can verify the evidence instead of trusting a black box.”
- “The final engineering decision remains ours.”

## 28. Related project documents

- [`methodology/QUESTIONNAIRE.md`](../methodology/QUESTIONNAIRE.md)
- [`methodology/RECOMMENDATION_ENGINE.md`](../methodology/RECOMMENDATION_ENGINE.md)
- [`methodology/SCORING_MODEL.md`](../methodology/SCORING_MODEL.md)
- [`methodology/STACK_SCORING_EXAMPLE.md`](../methodology/STACK_SCORING_EXAMPLE.md)
- [`docs/EIP_PRE_DEVELOPMENT_QUESTIONS_AND_ANSWERS.md`](./EIP_PRE_DEVELOPMENT_QUESTIONS_AND_ANSWERS.md)
- [`docs/DASHBOARD_ANALYTICS.md`](./DASHBOARD_ANALYTICS.md)

