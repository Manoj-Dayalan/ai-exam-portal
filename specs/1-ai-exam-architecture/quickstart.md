# Quickstart — AI Agentic Exam Architecture (Prototype)

Prerequisites

- Node.js 18.x
- Docker & Docker Compose (optional for local MySQL and S3 emulation)
- MySQL 8.x or local Docker container

Backend (development)

```bash
# from repo root
cd backend
npm install
# set env vars: DATABASE_URL, JWT_SECRET, CEREBRAS_API_KEY, S3_*
npm run dev
```

Frontend (development)

```bash
cd frontend
npm install
npm start
```

Local object storage (optional)

```bash
docker run -p 9000:9000 -e MINIO_ROOT_USER=minio -e MINIO_ROOT_PASSWORD=minio minio/minio server /data
```

Run migrations (example using knex/TypeORM)

```bash
# backend
npm run migrate:latest
```

Testing

```bash
# backend unit + integration
npm test
# frontend tests
cd frontend && npm test
```

Notes

- Configure `CEREBRAS_API_KEY` and model identifier in env for scoring.
- Use S3-compatible storage for audio blobs; the DB stores references only.

