# Implementation Plan: AI Agentic Exam Architecture

**Branch**: `1-ai-exam-architecture` | **Date**: 2026-02-21 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/1-ai-exam-architecture/spec.md`

## Summary

Deliver a web application that automates IELTS-style exam evaluation across Listening, Reading, Writing, and Speaking using an AI scoring pipeline (gpt-oss-120b via Cerebras Cloud). Prioritize reproducible scoring, low inference cost per exam, observability, and accessibility.

## Technical Context

**Language/Version**: Node.js 18.x (backend), React 18.x (frontend)  
**Primary Dependencies**: Express.js, MySQL (mysql2/knex or TypeORM), JWT, React Router, React Query, Web Audio / MediaRecorder  
**Storage**: MySQL 8.x for relational data; S3-compatible object storage for audio blobs and large artifacts.  
**Testing**: Jest + Supertest (backend), React Testing Library + Jest (frontend), contract tests for scoring pipeline  
**Target Platform**: Linux server containers (Docker) | Cloud deployment (pilot on single region)  
**Project Type**: Web application (frontend + backend)  
**Performance Goals**: Scoring latency: median < 30s, 95th percentile < 120s for typical workload; SLA for UI feedback: < 2 minutes end-to-end.  
**Constraints**: Minimize external inference cost per exam via batching and feature extraction; ensure determinism (model version + seed) and auditability.  
**Scale/Scope**: Pilot support for 10k monthly users and ~200 concurrent exam sessions (NEEDS CLARIFICATION for long-term scale targets).

## Constitution Check

Gate evaluation (must pass before Phase 0 research):

- AI Evaluation Integrity: PASS — plan mandates model versioning, deterministic scoring pipeline, and repeatable logs/artifacts for each scoring run.
- Test-First Scoring: PASS — plan requires unit, contract and regression tests for scoring logic and feature extractors before changes merge.
- Accessibility & Affordability: PASS — UI tech choices and design constraints mandate WCAG checks and low-bandwidth modes; cost-control patterns (batching, caching) included.
- Security & Privacy: PASS (provisional) — JWT auth, TLS, role-based access, and data-minimization are required; retention policy is proposed and requires legal sign-off.
- Observability & Reproducibility: PASS — structured logging, persisted scoring artifacts, and metric alerts are included.

**Result**: All constitution gates have been addressed in principle; retention period and long-term scale targets remain to be finalized (see `research.md`).

## Project Structure

backend/
├── src/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   └── workers/  # async scoring queue
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/  # API client, real-time timer
migrations/
tests/

**Structure Decision**: Use a two-repo-like layout inside the same repository (backend + frontend) to enable independent development and deployment.

## Complexity Tracking

No constitution violations detected that require additional complexity justification. Retention policy and long-term scale are listed as follow-ups.

***

Phase plan output files will be placed in `specs/1-ai-exam-architecture/`:
- research.md (Phase 0)
- data-model.md (Phase 1)
- contracts/openapi.yaml (Phase 1)
- quickstart.md (Phase 1)

