# research.md — AI Agentic Exam Architecture (Phase 0)

This file consolidates decisions for items previously marked as NEEDS CLARIFICATION.

## Unknowns and Decisions

1. Scale targets
   - Decision: Pilot targets set to ~10k monthly users and ~200 concurrent exam sessions.  
   - Rationale: Provides a realistic pilot load while keeping cloud inference costs manageable.  
   - Alternatives: 1) Large-scale immediate target (10k concurrent) — rejected due to cost and unknown model tuning. 2) Smaller pilot (1k monthly) — viable but limits early feedback.

2. Data retention period
   - Decision: Default retention = 180 days for submission artifacts (audio blobs), 365 days for aggregated scoring artifacts; deletion workflows and legal review required.  
   - Rationale: Balances auditability and privacy; shorter retention for raw artifacts reduces storage cost.
   - Action: Legal/assessment owner to confirm retention windows and regional requirements.

3. Object storage
   - Decision: Use S3-compatible object storage (AWS S3, MinIO, or cloud provider equivalent) for audio and model artifacts.  
   - Rationale: Cost-effective, supports pre-signed URLs for secure uploads, easy lifecycle management.

4. Authentication approach
   - Decision: JWT-based access tokens + refresh tokens; token revocation tracked in DB for logout/account deletion.  
   - Rationale: Simple, stateless sessions with revocation support; aligns with constitutions' security goals.

5. Model execution strategy and cost control
   - Decision: Use Cerebras Cloud API for `gpt-oss-120b`. Implement lightweight feature extractors client-side (where safe) and server-side batching + caching for repeated inference.  
   - Rationale: Batching reduces per-request overhead; moving some pre-processing client-side reduces server compute.
   - Alternatives: Host model on own infra (rejected for initial MVP due to ops cost).

6. Deterministic scoring
   - Decision: All scoring runs must include model artifact identifier and seed; scoring pipeline versioned and logged with input snapshot.  
   - Rationale: Enables reproducibility and auditability required by constitution.

7. Fallback & Escalation for low-confidence cases
   - Decision: If model confidence below threshold, mark submission for human review (async) and surface a clear candidate message.  
   - Rationale: Prevents incorrect automatic decisions and provides safety net; config threshold requires calibration during pilot.

## Research Tasks (Phase 0 outputs)

- Task: Validate Cerebras Cloud pricing for target pilot and estimate average inference cost per exam.
- Task: Define model confidence scoring and thresholds for escalation.
- Task: Prepare representative pilot dataset with labeled essays and spoken samples for regression testing.

## Decisions Summary

- Tech stack: React 18 + Node.js 18 + Express + MySQL 8 + S3-compatible storage + Cerebras Cloud (gpt-oss-120b).  
- Retention defaults: raw artifacts 180 days; scoring artifacts 365 days (requires legal sign-off).  
- Pilot scale: 10k monthly, 200 concurrent sessions.

