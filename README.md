# Movie Explorer

A small React + TypeScript app to search, view, and favorite movies from the OMDb API.

## Quick setup

Prerequisites:
- Node.js (recommended v24.x)
- pnpm

Install dependencies and run the app:

```bash
pnpm install
pnpm dev
```

Run tests:

```bash
pnpm test
```

Formatting / linting:

```bash
pnpm format
pnpm lint
pnpm lint:fix
```

## Configuration

- Add your OMDb API key in the code where marked (replace `YOUR_API_KEY`).
- The project uses pnpm for package management and Biome for lint/format.

## Project structure

- `src/components` – UI components
- `src/context` – React Context for favorites
- `src/hooks` – custom hooks
- `src/utils` – utilities

See `INSTRUCTIONS.md` for full requirements and evaluation criteria.
