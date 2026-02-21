# Feature Specification: AI Agentic Exam Architecture

**Feature Branch**: `1-ai-exam-architecture`  
**Created**: 2026-02-21  
**Status**: Draft  
**Input**: Based on constitution and user request describing frontend, backend, database, and AI integration (React, Node.js/Express, MySQL, GPT-OSS-120B via Cerebras Cloud).

## System Overview

Build an inexpensive, fully automated IELTS-style exam portal that automates evaluation for Listening, Reading, Writing, and Speaking using an AI scoring pipeline. Core components:

- Frontend: React web app with authentication, exam interfaces for Listening/Reading/Writing/Speaking, real-time timer, and score dashboard with AI-generated feedback.
- Backend: Node.js + Express REST API that manages sessions, authentication (JWT), submissions, scoring endpoints, and result storage.
- Database: MySQL with normalized tables for Users, Exams, Submissions, Scores, Feedback, Sessions.
- AI: gpt-oss-120b via Cerebras Cloud API for automated essay evaluation, speaking transcription & scoring, response validation, and band-score prediction with rationale.

All components MUST support the project's constitution: reproducible scoring, observability, data minimization, accessibility, and low cost per exam.

## User Scenarios & Testing (mandatory)

### User Story 1 - Complete Exam Journey (Priority: P1)

A candidate can register/login, start a timed exam, complete all sections (Listening, Reading, Writing, Speaking simulation), submit, and receive an AI-generated score and feedback.

**Why this priority**: Primary user value — delivers end-to-end automated exam experience and scoring.

**Independent Test**: Create a test candidate account, start an exam, submit synthetic answers (including an essay and recorded speaking sample), and verify a score and feedback are returned and persisted.

**Acceptance Scenarios**:

1. Given an authenticated candidate, When they start an exam, Then a session record is created and a timer begins.
2. Given completed answers, When the candidate submits, Then the backend accepts the submission, triggers scoring, and returns a result with band scores and feedback within the SLA (see Success Criteria).

---

### User Story 2 - Timed Section & Auto-Submit (Priority: P1)

Timed enforcement for sections: the system auto-saves progress and auto-submits when time expires.

**Why this priority**: Prevents accidental overrun and ensures consistent exam conditions.

**Independent Test**: Start an exam, simulate passage of time beyond section limit, confirm auto-save and auto-submit behavior and correct session state.

**Acceptance Scenarios**:

1. Given an in-progress exam, When section time expires, Then the system auto-submits answers for that section and marks the session accordingly.

---

### User Story 3 - Score Dashboard & Feedback (Priority: P2)

Candidates can view a dashboard showing overall band score, section breakdown, and AI-generated structured feedback with actionable improvement suggestions.

**Why this priority**: Supports candidate learning and transparency of automated scoring.

**Independent Test**: After submission, candidate navigates to dashboard and verifies presence of section scores, overall band, and textual feedback including explicit justifications for scores.

**Acceptance Scenarios**:

1. Given a completed exam, When candidate opens the dashboard, Then scores and feedback are displayed and persisted in `Scores` and `Feedback` tables.

---

### Edge Cases

- Network interruption during submission: system must persist partial answers and allow resume or safe retry.
- AI scoring latency or external API outage: implement retry/backoff and failover behavior; present user-friendly messages and queue scoring for async processing.
- Malformed audio/text inputs: validation and rejection with clear error messages. Store sanitized copies for debugging only when permitted by privacy policy.

## Requirements (mandatory)

### Functional Requirements

- **FR-001**: System MUST allow user registration and authentication (login/signup) and issue JWTs for session management.
- **FR-002**: System MUST provide a React-based exam interface supporting Listening, Reading, Writing, and Speaking simulations with a visible real-time timer.
- **FR-003**: System MUST create and persist an exam `Session` when a candidate starts an exam and persist incremental progress (auto-save).
- **FR-004**: System MUST accept submissions for each section and expose scoring endpoints that trigger the AI evaluation pipeline.
- **FR-005**: System MUST store final results in `Scores` and structured feedback in `Feedback`, linked to `Submissions` and `Users`.
- **FR-006**: System MUST produce deterministic, versioned scoring outputs for a given model version and seed; each score MUST reference the model artifact identifier.
- **FR-007**: System MUST provide a dashboard endpoint that retrieves historical scores and feedback for a candidate.
- **FR-008**: System MUST handle JWT refresh and revoke tokens on logout or account deletion.
- **FR-009**: System MUST queue scoring requests for async processing and expose status endpoints for progress tracking.
- **FR-010**: System MUST implement role-based access control for exam content and scoring configuration.

### Non-Functional Requirements

- **NFR-001**: Scoring latency for an average submission SHOULD be under 60 seconds (async queue OK; UI should poll/notify when ready).
- **NFR-002**: System SHOULD limit external inference cost per exam via batching, lightweight feature extractors, and caching of repeated operations.
- **NFR-003**: System MUST log structured events for each scoring run to enable reproducibility and drift monitoring.
- **NFR-004**: System MUST protect personal data in transit and at rest per project constitution.

### Key Entities

- **User**: Candidate or admin; key attributes: id, email (minimized), role, metadata.
- **Exam**: Exam template or instance with sections, durations, and scoring config.
- **Session**: Active exam attempt tied to a `User` and `Exam`; track start/end times, section timestamps, auto-save snapshots.
- **Submission**: Raw answers for a section (text, MCQ selections, audio blobs), timestamps, validation state.
- **Score**: Computed band for each section and overall band, model_version, score_components.
- **Feedback**: Structured feedback items with justification text and pointers to evidence in the submission.

## Success Criteria (mandatory)

### Measurable Outcomes

- **SC-001**: 95% of end-to-end exam submissions receive an automated score and feedback within 2 minutes of submission for the typical workload.
- **SC-002**: System produces reproducible scoring outputs for the same submission and model version 99% of the time (deterministic pipeline + seed).
- **SC-003**: Candidate usability: 90% of test users can complete an end-to-end exam (start → submit → view results) without encountering blocking errors in a controlled pilot.
- **SC-004**: Cost target: average inference cost per exam is reduced compared to manual scoring by at least 80% (tracked as a business metric, baseline to be recorded in plan).
- **SC-005**: Accessibility: core exam flows meet WCAG 2.1 AA checks for keyboard navigation and screen reader compatibility in the pilot.

## Assumptions

- The project will provision Cerebras Cloud API access to run `gpt-oss-120b` for scoring and transcription tasks.
- Audio transcription accuracy is sufficient for speaking scoring; fallback human review paths exist for low-confidence cases.
- MySQL is chosen for structured persistence; long-term artifacts (audio blobs) may be stored externally (object storage) and only references kept in DB.

## Next Steps (planning handoff)

1. Create implementation plan (`/speckit.plan`) that details service boundaries, APIs, and data model.
2. Define evaluation datasets and metrics for automated scoring; prepare representative pilot dataset.
3. Scaffold backend API routes and async scoring pipeline; instrument observability for scoring runs.
4. Prototype lightweight client exam UI and timer to validate UX and latency.

