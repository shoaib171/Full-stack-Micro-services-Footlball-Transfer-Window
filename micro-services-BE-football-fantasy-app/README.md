# Football Fantasy Online Manager — Microservices Backend (Node.js, Express, Kafka, PostgreSQL, Docker)

It prioritizes **security**, **performance**, and **scalability** with clean architecture and consistent service layout.

## Services
- **api-gateway** — edge service for routing/aggregation.
- **auth-service** — unified login/register (email+password).
- **team-service** — team provisioning job (budget + 20 players with role distribution).
- **market-service** — listing/unlisting & filters.
- **transfer-service** — atomic purchase at 95% of asking; squad-size and budget rules.
- **kafka** — event bus via Kafka (with Zookeeper).
- **postgres-*** — one Postgres per service for true microservice data isolation.

### Tech
- Node.js 20 + Express 4 + TypeScript
- PostgreSQL 16 (per-service DB)
- Kafka + Zookeeper (kafkajs client)
- Docker & docker-compose
- Jest (unit), Supertest (API), ESLint + Prettier
- Zod for runtime validation
- Pino for structured logs

## Folder structure (per service)
```
service-name/
  Dockerfile
  package.json
  tsconfig.json
  src/
    app.ts
    index.ts
    config/
      env.ts
      logger.ts
      kafka.ts
      db.ts
    routes/
      index.ts
    controllers/
      health.controller.ts
    middlewares/
      error.middleware.ts
      request-id.middleware.ts
      validation.middleware.ts
    models/        # ORM or SQL mappers
    repositories/  # DB access layer
    services/      # business logic
    events/        # producers/consumers
    utils/
    types/
  jest.config.js
```
All services follow this exact structure for maintainability and discoverability.

## Quick start

### 1) Prereqs
- Docker Desktop (or Docker Compose v2)
- Make (optional)

### 2) Environment
Copy env examples:
```bash
cp .env.example .env
cp -R env/ .env.d/
```
Edit `.env` (ports/passwords) as needed. Default values work locally.

### 3) Build & run (all services)
```bash
docker compose build
docker compose up -d
docker compose logs -f api-gateway
```

### 4) First checks
- Gateway health: `http://localhost:8080/healthz`
- Auth health:    `http://localhost:3001/healthz`
- Team health:    `http://localhost:3002/healthz`
- Market health:  `http://localhost:3003/healthz`
- Transfer health:`http://localhost:3004/healthz`

### 5) Dev workflow
Hot-reload in containers via `ts-node-dev`:
```bash
docker compose up -d
docker compose logs -f auth-service
```
Install new deps for a service:
```bash
docker compose exec auth-service npm i <package>
```

### 6) Tests
```bash
docker compose exec auth-service npm test
```

### 7) Tear down
```bash
docker compose down -v
```

## ERD
See `docs/erd.png`. It reflects **separate databases** per service with **event-driven** integration via Kafka.

## Security & performance notes
- HTTP-only cookies or Bearer JWT supported; password hashing with Argon2id.
- Rate limiting & Helmet; input validation (Zod).
- PostgreSQL indices on hot paths; prepared statements pooling.
- Atomic transfer enforced with DB transactions **and** idempotent Kafka consumers.
- Structured logs (Pino) + request IDs for traceability.
- CI-friendly: lint, typecheck, test stages.

---

| **Day 1 (4h)** | Setup & base structure | Initialize repositories, Dockerfiles, compose setup, health routes for all services. Configure PostgreSQL + Kafka containers.                              |
| **Day 2 (4h)** | Core logic & data flow | Implement `auth-service`, `team-service`, and `market-service` endpoints. Add validation (Zod), middleware (authGuard), and DB schema migrations.          |
| **Day 3 (4h)** | Integration & testing  | Connect all services via gateway, add `transfer-service`, verify event propagation and REST calls, Postman + Jest tests, final polish (security, logging). |



** How It Works (End-to-End Flow)

User Authenticates
→ POST /auth/authenticate returns a JWT.
→ Gateway injects the JWT in every subsequent request.

Team Management
→ GET /teams?owner=me retrieves user’s team.
→ PATCH /teams/:id updates budget or name.

Market Listing
→ POST /listings creates a new listing (with validation).
→ GET /listings?team=... filters by team/player/price.

Player Transfer
→ POST /listings/:id/buy triggers:

player removed from seller team

player added to buyer team

budgets adjusted (95% of asking)

transfer logged in transfer-service

Transfer History
→ GET /transfers?teamId=<id> retrieves historical deals.

Asynchronous Events (Kafka)
→ Emits “player_sold”, “budget_updated”, etc. for analytics or leaderboard microservices (future-ready).