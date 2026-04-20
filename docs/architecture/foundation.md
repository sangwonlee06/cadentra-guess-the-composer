# Foundation Architecture

## Scope

The current scaffold is backend-first. It establishes the boundaries, infrastructure, and contract conventions needed for the MVP without implementing the full gameplay loop.

## Workspace Layout

- `apps/api`: NestJS application shell for HTTP and WebSocket entry points.
- `packages/contracts`: shared TypeScript package for versioned REST and WebSocket contracts.

## API Module Boundaries

- `auth`: future registration, login, token refresh, and session issuance.
- `users`: authenticated profile and user-facing account queries.
- `guest-sessions`: guest identity bootstrap for live play.
- `rooms`: room creation, lookup, lobby membership, and room WebSocket namespace.
- `game-engine`: round lifecycle, timers, answer acceptance, and game broadcasts.
- `answers-scoring`: normalization, correctness matching, and scoring policy.
- `catalog`: composers, works, aliases, and tags.
- `match-history`: durable game retrieval and player results.
- `admin`: future catalog and moderation tools.
- `jobs`: background work and queue wiring.

## Infrastructure Boundaries

- PostgreSQL is the system of record for accounts, rooms, completed games, answers, scores, and catalog metadata.
- Redis is reserved for live room presence, active rounds, timer metadata, and queue coordination.
- BullMQ is wired as the queue mechanism but does not yet have feature processors.

## Intentional Omissions

- no end-to-end room lifecycle
- no auth persistence or hashing
- no room presence data model in Redis yet
- no persistence services or repositories beyond Prisma access scaffolding
- no frontend application scaffold

Those omissions are deliberate. The repository should remain easy to reason about while the core rules and contracts settle.
