# Versioning Conventions

## REST

- Prefix all HTTP routes with `/api`.
- Use URI versioning from day one: `/api/v1/...`.
- Introduce `v2` only when a breaking contract change is unavoidable.
- Keep DTOs close to the module that owns the route.
- Reflect externally consumed payload shapes in `packages/contracts`.

## WebSocket

- Use versioned namespaces such as `/v1/rooms` and `/v1/game`.
- Include the version in event names: `room.join.request.v1`, `game.round.started.v1`.
- Treat server-to-client events as explicit contracts, not ad hoc payloads.
- Keep room and game traffic separate so clients can subscribe intentionally.

## Contract Evolution

- Additive changes within a version are acceptable when fields are optional.
- Breaking payload changes require a new versioned route or event name.
- Contracts should be updated before implementation details.
