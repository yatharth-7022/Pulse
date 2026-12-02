# Pulse

npm-workspaces monorepo.

| Package    | Stack                      | Default port |
| ---------- | -------------------------- | ------------ |
| `frontend` | Vite + React + TypeScript  | 5173         |
| `backend`  | Express 5 + TypeScript     | 4000         |

Requires Node >= 22.12.

## Getting started

```bash
npm install

# one-time: create local env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# run API + web together
npm run dev
```

Check the API:

```bash
curl http://localhost:4000/health
# {"status":"ok","uptime":12.3,"timestamp":"2026-12-02T08:18:13.339Z"}
```

## Scripts

| Command                 | What it does                          |
| ----------------------- | ------------------------------------- |
| `npm run dev`           | Run backend and frontend together     |
| `npm run dev:backend`   | Backend only (`tsx watch`)            |
| `npm run dev:frontend`  | Frontend only (Vite)                  |
| `npm run build`         | Build both workspaces                 |
| `npm run lint`          | Lint workspaces that define `lint`    |

Production backend: `npm run build -w backend && npm run start -w backend`.

## Environment variables

Real `.env` files are git-ignored; only `.env.example` files are committed.

**`backend/.env`** (validated at startup in `backend/src/config/env.ts`; the process exits on invalid values)

| Variable      | Default                 | Notes                                  |
| ------------- | ----------------------- | -------------------------------------- |
| `NODE_ENV`    | `development`           | `development`, `test` or `production`  |
| `PORT`        | `4000`                  | Integer 1-65535                        |
| `CORS_ORIGIN` | `http://localhost:5173` | Comma-separated list of allowed origins |

**`frontend/.env`** (only `VITE_`-prefixed vars reach the browser; read via `frontend/src/config/env.ts`)

| Variable       | Default                 | Notes            |
| -------------- | ----------------------- | ---------------- |
| `VITE_API_URL` | `http://localhost:4000` | Base URL of API  |

## API

### `GET /health`

Liveness check. Returns `200`:

```json
{ "status": "ok", "uptime": 12.3, "timestamp": "2026-12-02T08:18:13.339Z" }
```
