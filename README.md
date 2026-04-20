# Composer Guessing Game

Composer Guessing Game is a real-time multiplayer web application where players join a live room, receive musical clues, and race to identify the correct composer or work before the round ends.

This repository is currently in **Phase 0: foundation scaffolding**.

What exists today:
- a small npm workspace with a NestJS API app and shared contracts package
- a PostgreSQL and Redis local environment via Docker Compose
- Prisma schema direction for the core domain entities
- versioned REST and WebSocket contract stubs
- modular NestJS boundaries for the main backend domains
- pure domain utilities with tests for normalization, matching, scoring, and answer submission timing
- architecture notes and ADRs for early design choices

What is intentionally not implemented yet:
- registration and login flows
- room creation and joining logic
- live room presence orchestration
- timed round scheduling
- persistence workflows
- background job processors
- frontend application

## Repository Structure

```text
apps/
  api/                  NestJS backend scaffold
packages/
  contracts/            Shared REST and WebSocket contracts

docs/
  architecture/         Architecture and versioning notes
  adr/                  Early architectural decisions
```

## Local Development

1. Copy `.env.example` to `.env`.
2. Start infrastructure with `docker compose up -d`.
3. Install dependencies with `npm install`.
4. Generate the Prisma client with `npm run prisma:generate`.
5. Validate the schema with `npm run prisma:validate`.
6. Run the API with `npm run dev:api`.
7. Run domain tests with `npm test`.

The root scripts intentionally build the shared contracts package before the API app so the workspace stays simple.

## Current Backend Shape

The API app is split into explicit modules for:
- Auth
- Users
- Guest Sessions
- Rooms
- Game Engine
- Answers and Scoring
- Catalog
- Match History
- Admin
- Jobs

Only the health endpoint is functional. Contract-facing endpoints and gateways are present as deliberate stubs that throw `NotImplementedException` or emit a scaffold error payload.

## Design Principles

- Server-authoritative gameplay
- PostgreSQL for durable history and catalog data
- Redis for ephemeral room and round state
- Versioned REST and WebSocket contracts from the start
- Incomplete-by-design implementation with clear extension points

## Next Focus Areas

1. Guest identity and room creation
2. Redis-backed live room presence
3. First game session lifecycle
4. Match persistence and user stats aggregation

## Docs

- [Foundation Architecture](docs/architecture/foundation.md)
- [Versioning Conventions](docs/architecture/versioning.md)
- [ADR 0001](docs/adr/0001-foundation-workspace-shape.md)
- [ADR 0002](docs/adr/0002-persistence-boundaries.md)

