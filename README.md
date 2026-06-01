# TacticMint

Nightshift build 101: a dark-mode Solana tactical encounter-map forge for game masters and players.

## Capabilities

- Compose a deterministic 7x7 battlefield with terrain, objectives, hazards, spawn points, and one boss anchor.
- Tune waves, elite patrols, pressure, loot bias, and boss type, then simulate threat, loot, time-to-clear, synergy, readiness, and rarity.
- Preview first-party JSON metadata and generated SVG encounter art at `/api/metadata/:code` and `/api/art/:code`.
- Connect a wallet through wallet-ui and run the connected-wallet-signed devnet MPL Core mint path. The app uses `@obrera/mpl-core-kit-lib` generated instructions and never asks for a pasted destination wallet.
- Inspect runtime readiness, encoded asset state, metadata URL, art URL, and submitted signature in the verifier panel.

## Development

```bash
bun install
bun run dev
```

Open `http://localhost:5173` for the Vite dev app.

## Production

```bash
bun run build
PORT=3000 PUBLIC_BASE_URL=https://tacticmint101.colmena.dev bun run start
```

The Bun/Hono server serves the built SPA and API routes from one container/domain.

## Commands

```bash
bun run lint:fix
bun run check-types
bun run build
bun run smoke
```

## Docker

```bash
docker compose up --build
```

The compose service listens on port `3000` and sets `PUBLIC_BASE_URL=https://tacticmint101.colmena.dev`.

## Mint Flow

The live mint requires a browser wallet on the selected Solana cluster. TacticMint generates a client-side asset signer, builds an MPL Core `CreateV1` instruction with `@obrera/mpl-core-kit-lib/generated`, estimates the fee, and submits the wallet-signed transaction with Solana Kit.
