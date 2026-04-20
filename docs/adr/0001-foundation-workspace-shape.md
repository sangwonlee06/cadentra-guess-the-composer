# ADR 0001: Initial Workspace Shape

## Status
Accepted

## Context
The project needs a public-repo-friendly structure that can grow into a real-time multiplayer system without committing to a full implementation too early.

## Decision
Use a small npm workspace with:
- `apps/api` for the NestJS backend
- `packages/contracts` for shared contract definitions

## Consequences
- shared contracts get a clear home early
- the repository stays smaller than a full monorepo template
- backend and contract evolution can stay coordinated without forcing a frontend scaffold yet
