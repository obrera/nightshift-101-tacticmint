# Build Log

## 2026-06-01

- Shipped TacticMint as the primary Nightshift 101 app route.
- Added a feature-based `src/tacticmint/{data-access,feature,ui,util}` structure.
- Added deterministic encounter encoding, scoring, metadata, and SVG art helpers.
- Added Bun/Hono API routes for `/api/metadata/:code`, `/api/art/:code`, and `/api/health`.
- Added wallet-ui/Solana Kit mint orchestration with `@obrera/mpl-core-kit-lib/generated` MPL Core `CreateV1` instructions and a verifier readiness panel.
- Added Dockerfile, docker-compose.yml, README updates, and a smoke script for local route verification.
