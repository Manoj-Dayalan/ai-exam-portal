# data-model.md — AI Agentic Exam Architecture (Phase 1)

Entities and fields (MySQL schema focused)

## User
- id: BIGINT PK
- email: VARCHAR(320) (nullable if external SSO)
- password_hash: VARCHAR(255) (nullable for SSO)
- role: ENUM('candidate','admin','assessor')
- created_at: TIMESTAMP
- last_active_at: TIMESTAMP

## Exam
- id: BIGINT PK
- name: VARCHAR(255)
- sections: JSON (section definitions: type, duration, metadata)
- config: JSON (scoring configs, model version defaults)
- created_at: TIMESTAMP

## Session
- id: BIGINT PK
- exam_id: FK -> Exam.id
- user_id: FK -> User.id
- status: ENUM('in_progress','completed','submitted','review')
- started_at: TIMESTAMP
- submitted_at: TIMESTAMP
- progress_snapshot: JSON (auto-save snapshots)

## Submission
- id: BIGINT PK
- session_id: FK -> Session.id
- section: ENUM('listening','reading','writing','speaking')
- payload_ref: VARCHAR(512) (reference to object storage for large artifacts)
- answer_text: TEXT (for text answers)
- audio_ref: VARCHAR(512) (S3 key for audio blobs)
- validation_state: JSON
- created_at: TIMESTAMP

## Score
- id: BIGINT PK
- submission_id: FK -> Submission.id
- section_score: DECIMAL(5,2)
- band: DECIMAL(3,2)
- model_version: VARCHAR(128)
- seed: VARCHAR(64)
- components: JSON (component scores, e.g., coherence, lexical)
- created_at: TIMESTAMP

## Feedback
- id: BIGINT PK
- score_id: FK -> Score.id
- items: JSON (structured feedback entries: type, message, evidence_refs)
- created_at: TIMESTAMP

## Indexes & Constraints
- Index on `user_id` for Session and Submission queries
- Index on `model_version` + `created_at` for reproducibility queries

## Storage notes
- Large binary artifacts (audio) stored in S3-compatible storage; only references stored in MySQL.
- Consider TTL lifecycle rules on object storage to enforce retention.

