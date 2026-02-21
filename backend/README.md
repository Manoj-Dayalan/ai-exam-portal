# AI Exam Backend (prototype)

This is a minimal scaffold for the AI Exam Portal backend.

Quick start:

```bash
# from repo root
cd backend
npm install
# copy .env.example to .env and fill values
npm run dev
```

Endpoints:
- `POST /api/auth/signup` { email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/health`

Notes:
- DB is MySQL; update `DB_*` env vars accordingly. The server bootstraps a minimal `users` table if not present.
- Next: implement sessions, submissions, scoring worker, and AI integration.
