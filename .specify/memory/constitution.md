<!--
Sync Impact Report

- Version change: unset -> 1.0.0
- Modified principles: (added) "AI Evaluation Integrity"; "Test-First Scoring"; "Accessibility & Affordability"; "Security & Privacy"; "Observability & Reproducibility"; "Simplicity & Iterative Delivery"
- Added sections: "Security & Compliance"; "Development Workflow & Quality Gates"
- Removed sections: none
- Templates requiring updates:
	- .specify/templates/plan-template.md ✅ updated
	- .specify/templates/spec-template.md ✅ updated
	- .specify/templates/tasks-template.md ✅ updated
	- .specify/templates/agent-file-template.md ✅ updated
- Follow-up TODOs:
	- TODO(RATIFICATION_DATE): original ratification date not found; please set ISO date YYYY-MM-DD
-->

# AI-Exam-Portal Constitution

## Core Principles

### AI Evaluation Integrity (NON-NEGOTIABLE)
All automated scoring and feedback MUST be reproducible, auditable, and accompanied by an explicit explanation of the model's inputs,
outputs, and scoring rationale. Evaluations that materially affect a candidate's result MUST include a versioned model identifier, a
deterministic scoring pipeline, and a human-review escalation path. Rationale: Candidate trust and regulatory compliance require
traceability and accountability for every automated decision.

### Test-First Scoring (NON-NEGOTIABLE)
All scoring algorithms, feature extractors, and evaluation contracts MUST have automated tests that demonstrate expected behavior on
representative input sets. Test artifacts include unit tests, contract tests, and evaluation metric regressions. New scoring logic
MUST ship with failing tests first, then be implemented to make tests pass.

### Accessibility & Affordability
The platform MUST be accessible (WCAG 2.1 AA where applicable) and optimized to minimize compute cost per exam. Design and
architecture decisions SHOULD prioritize low-cost inference, client-side optimizations, and progressive enhancement so exams remain
affordable and available in low-bandwidth environments.

### Security & Privacy (NON-NEGOTIABLE)
Candidate data, exam content, and model artifacts MUST be protected at rest and in transit. Personal data collection MUST follow
data-minimization, retention, and deletion policies that satisfy applicable laws (e.g., GDPR) and MUST be documented in the project
privacy registry. Access to scoring models and answer-key artifacts MUST be role-gated and audited.

### Observability & Reproducibility
All evaluation runs MUST emit structured logs, deterministic outputs for a given model version and seed, and store artifacts necessary
to reproduce a scoring decision. Monitoring MUST track scoring drift, latency, and correctness metrics; alerts MUST surface
statistical regressions in scoring behavior.

### Simplicity & Iterative Delivery
Prefer modular, well-scoped components and an MVP-first delivery. Design choices that add complexity MUST be justified in the plan with
measurable benefits and acceptance criteria. Breaking or restructuring principles requires explicit governance approval.

## Security & Compliance

Security and compliance requirements for AI-Exam-Portal:

- Data minimization: only collect fields required for scoring or identity verification.
- Encryption: TLS for transport; AES-256 or equivalent for sensitive data at rest.
- Access control: Role-based access control for exam content, scoring models, and candidate records.
- Retention & deletion: Documented retention schedule; candidate data deletions MUST be supported and audited.
- Content leak prevention: Model artifacts and training/exam data MUST be isolated and not exposed in public logs or debug outputs.

## Development Workflow & Quality Gates

- Pull requests implementing scoring logic or model updates MUST include: tests, evaluation metrics, a model artifact identifier, and a
	short reproducibility checklist.
- Merge gates: CI must run unit + contract tests, smoke evaluation on a representative dataset, and static analysis/security scans.
- Approvals: Any model or scoring changes require sign-off from at least one ML engineer and one product/assessment owner.

## Governance

Amendments to this constitution MUST be proposed as a pull request targeting `.specify/memory/constitution.md` and include:

1. A clear summary of the change and rationale.
2. The semantic version bump proposed (MAJOR/MINOR/PATCH) with justification.
3. Migration steps for any impacted artifacts (tests, templates, plans).

Approval policy:

- A successful amendment requires two approving reviewers, including at least one ML engineer or assessment specialist and one
	project owner.
- MAJOR version bumps (breaking governance or principle redefinition) require a migration plan and explicit announcement to the
	project stakeholders.
- MINOR bumps are for added principles or materially expanded guidance.
- PATCH bumps cover wording clarifications, typo fixes, and non-semantic refinements.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): set initial ratification date | **Last Amended**: 2026-02-21
