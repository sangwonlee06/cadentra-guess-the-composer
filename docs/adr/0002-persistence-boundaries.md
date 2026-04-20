# ADR 0002: PostgreSQL and Redis Persistence Boundaries

## Status
Accepted

## Context
The game has a mix of durable historical data and highly volatile live coordination state.

## Decision
Use PostgreSQL for durable entities and Redis for ephemeral multiplayer coordination.

## Consequences
- durable game history can remain queryable and auditable
- live round timers and room presence can update cheaply without overloading the relational store
- the application layer must own synchronization rules between Redis state and persisted game history
