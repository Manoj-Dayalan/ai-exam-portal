---
description: "Task list for feature AI Agentic Exam Architecture"
---

# Tasks: AI Agentic Exam Architecture

**Input**: Design documents from `/specs/1-ai-exam-architecture/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/openapi.yaml`

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Initialize repository structure: create `backend/`, `frontend/`, `migrations/`, `tests/`
- [ ] T002 Initialize Node.js backend project in `backend/package.json`
- [ ] T003 Initialize React frontend project in `frontend/package.json`
- [ ] T004 [P] Configure linting and formatting for backend and frontend: `backend/.eslintrc`, `frontend/.eslintrc`, `.prettierrc`
- [ ] T005 [P] Add CI workflow: `.github/workflows/ci.yml`
- [ ] T006 Create environment template and docs: `.env.example`, `specs/1-ai-exam-architecture/quickstart.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T007 Setup MySQL migrations framework and initial migrations in `migrations/` (create `users`, `exams`, `sessions` tables)
- [ ] T008 [P] Implement DB connection and ORM configuration in `backend/src/models/db.js`
- [ ] T009 Implement authentication controllers and routes in `backend/src/controllers/authController.js` and `backend/src/routes/auth.js`
- [ ] T010 [P] Create `User` model and migration: `backend/src/models/user.js`, `migrations/0001_create_users.sql`
- [ ] T011 [P] Create `Exam`, `Session`, `Submission` models and migrations: `backend/src/models/exam.js`, `backend/src/models/session.js`, `migrations/0002_create_exam_session_submission.sql`
- [ ] T012 Implement object storage integration (S3-compatible) in `backend/src/services/storage.js`
- [ ] T013 Implement async scoring queue worker in `backend/src/workers/scoringWorker.js` and queue config in `backend/src/workers/queue.js`
- [ ] T014 Setup structured logging and observability helpers in `backend/src/lib/logging.js` and monitoring config `infra/monitoring.yaml`
- [ ] T015 Implement RBAC middleware and token revocation tracking in `backend/src/middleware/rbac.js` and `backend/src/models/token_revoke.js`

---

## Phase 3: User Story 1 - Complete Exam Journey (Priority: P1) 🎯 MVP

**Goal**: Candidate can take a full exam, submit answers, and receive AI-generated scores and feedback.

**Independent Test**: End-to-end integration test that creates user → starts exam → submits synthetic answers (essay + audio) → polls for result → verifies `Scores` + `Feedback` persisted.

### Tests (Test-First: write and fail first)

- [ ] T016 [P] [US1] Contract test for `POST /exams/{examId}/start` in `tests/contract/test_exams_start.spec.js`
- [ ] T017 [P] [US1] End-to-end integration test for full exam submission in `tests/integration/test_end_to_end.spec.js`

### Implementation

- [ ] T018 [US1] Implement `POST /exams/{examId}/start` in `backend/src/controllers/examController.js` (depends on T007, T011)
- [ ] T019 [US1] Implement session autosave and progress snapshot endpoint in `backend/src/controllers/sessionController.js` (persist to `sessions.progress_snapshot`)
- [ ] T020 [US1] Implement `POST /sessions/{sessionId}/submit` in `backend/src/controllers/submissionController.js` to accept answers and enqueue scoring (depends on T013)
- [ ] T021 [US1] Implement scoring trigger/service to enqueue submissions in `backend/src/services/scoringService.js` (depends on T013, T034)
- [ ] T022 [US1] Implement `GET /results/{resultId}` in `backend/src/controllers/resultController.js` to retrieve `Scores` + `Feedback` (depends on T032)
- [ ] T023 [P] [US1] Create React exam page component `frontend/src/pages/ExamPage.jsx`
- [ ] T024 [P] [US1] Implement reusable timer component `frontend/src/components/Timer.jsx`
- [ ] T025 [US1] Implement client submission flow and API client integration in `frontend/src/services/api.js` and `frontend/src/components/SubmitButton.jsx`

**Checkpoint**: After these tasks, a candidate can complete and submit an exam and receive persisted results.

---

## Phase 4: User Story 2 - Timed Section & Auto-Submit (Priority: P1)

**Goal**: Section timers auto-save progress and auto-submit when time expires.

**Independent Test**: Simulate time expiry and verify server-side session state updated and submission processed.

- [ ] T026 [P] [US2] Contract test for auto-submit behavior in `tests/contract/test_autosubmit.spec.js`
- [ ] T027 [US2] Implement server-side section timer enforcement and auto-submit in `backend/src/services/timerService.js` (depends on T011)
- [ ] T028 [US2] Implement client-side auto-save and time expiry handling in `frontend/src/components/AutoSave.jsx` and update `ExamPage.jsx`

---

## Phase 5: User Story 3 - Score Dashboard & Feedback (Priority: P2)

**Goal**: Candidate dashboard displays overall band, section breakdown, and structured AI feedback with justifications.

**Independent Test**: After a completed exam, retrieve dashboard and verify `Scores` and `Feedback` presence and schema.

- [ ] T029 [P] [US3] Contract test for dashboard retrieval in `tests/contract/test_dashboard.spec.js`
- [ ] T030 [US3] Implement dashboard API `GET /dashboard` in `backend/src/controllers/dashboardController.js` (reads `Scores` + `Feedback`)
- [ ] T031 [P] [US3] Implement React `frontend/src/pages/Dashboard.jsx` to display band scores and feedback items
- [ ] T032 [US3] Persist `Scores` and `Feedback` in `backend/src/services/feedbackService.js` (depends on T021, T034)

---

## AI Integration Tasks (Cross-cutting)

- [ ] T033 [P] Design and version structured prompts for IELTS scoring in `backend/src/ai/prompts/` (store prompt templates and examples)
- [ ] T034 [P] Implement Cerebras Cloud client and request orchestration in `backend/src/ai/cerebrasClient.js` (store API keys in env)
- [ ] T035 [US1] Implement AI scoring parser to normalize model outputs into `Score` + `Feedback` schema in `backend/src/ai/parsingService.js` (used by scoringWorker)
- [ ] T036 [P] Implement model-versioning, seed control, and scoring artifact logging in `backend/src/ai/versioning.js`

---

## Database & Performance Tasks

- [ ] T037 [P] Add indexes and optimize critical queries via migrations in `migrations/` (e.g., index on `sessions.user_id`, `scores.model_version`)
- [ ] T038 [P] Implement DB-level constraints and FK relationships in migrations (referenced by `data-model.md`)

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T039 [P] Add security hardening: input validation, rate limiting, helmet, CORS config in `backend/src/lib/security.js`
- [ ] T040 [P] Add end-to-end tests and performance regression tests in `tests/e2e/` and CI config
- [ ] T041 [P] Update documentation and quickstart: `specs/1-ai-exam-architecture/quickstart.md`, `README.md`
- [ ] T042 [P] Conduct pilot evaluation tasks: prepare pilot dataset, run scoring regression, and cost analysis in `research.md` and `specs/1-ai-exam-architecture/research.md`

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: T001–T006 — no prerequisites; run immediately.
- **Foundational (Phase 2)**: T007–T015 — BLOCKS all user-story implementation; must complete before T018, T020, T021, T027, etc.
- **User Stories (Phase 3+)**: depend on Foundational phase completion; tests (T016, T017) should be written before implementation.

## Parallel Execution Examples

- Run linting and CI setup in parallel: `T004` + `T005`  
- Create model migrations in parallel: `T010` [P] and `T011` [P]  
- Frontend components for `ExamPage.jsx` and `Timer.jsx` can be developed in parallel: `T023` [P] + `T024` [P]  
- AI prompt design and Cerebras client can be developed in parallel: `T033` [P] + `T034` [P]

## Implementation Strategy

- MVP first: Deliver Phase 1 + Phase 2 + Phase 3 (User Story 1) to achieve an independently testable product that lets a candidate take an exam and receive AI scores (stop and validate).  
- Incremental delivery: Add auto-submit (US2) then dashboard (US3).  
- Emphasize test-first scoring: write contract and integration tests for scoring paths before implementing `scoringWorker` and `parsingService`.

## Validation & Format Check

- **Total task count**: 42 tasks (T001–T042).
- **By story**:  
  - Setup/Foundational (no story): 15 tasks (T001–T015)  
  - US1 (P1): 10 tasks (T016–T025, T035 included under AI integration)  
  - US2 (P1): 3 tasks (T026–T028)  
  - US3 (P2): 4 tasks (T029–T032)  
  - AI & DB & Polish (cross-cutting): 10 tasks (T033–T034, T036–T042)

- **Parallel opportunities identified**: tasks with `[P]` marker are parallelizable as noted above.
- **Independent test criteria per story**: Each user story includes an "Independent Test" earlier in its phase that is independently executable (contract tests + integration tests listed).
- **Suggested MVP scope**: Complete Phase 1 + Phase 2 + Phase 3 (User Story 1) — stop, validate, and pilot.

**Format validation**: All tasks follow the required checklist format `- [ ] T### [P?] [US?] Description with file path`.

