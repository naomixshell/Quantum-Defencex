# QuantumDefence Backend

Node.js + TypeScript + Express backend scaffold for QuantumDefence (security SaaS), microservice-friendly and ready for container/serverless.

## Stack
- Node 20, TypeScript, Express
- PostgreSQL (Neon) via `pg`
- Zod validation, custom RS512 + optional HMAC (hybrid) JWT
- R3F is frontend; backend independent

## Quick start
1. Copy `.env.example` to `.env` and fill values (NEON_DATABASE_URL, optional JWT keys).
2. Install deps: `pnpm install`
3. Dev: `pnpm dev` (integrated with Vite server)
4. Build: `pnpm build` then `pnpm start`

## API
- POST `/api/hanko/generate` { name } → { svg, hash }
- POST `/api/hanko/register` { svg, publicKeyPem } → { receipt, jwt }
- POST `/api/vault/upload` { filename, base64 } → { id }
- POST `/api/verify` { base64 } → { result }
- GET `/api/analytics` → metrics
- POST `/api/payment` { amountCents, provider } → queued

## Database
Schema in `server/db/schema.sql`. Boot auto-runs `ensureSchema()`.

## Security
- HTTPS via platform or proxy
- Hybrid JWT (RS512 + optional HMAC binding)
- RBAC middleware examples in `server/utils/auth.ts`

## Docker
- `docker-compose up --build`

## Deploy
- Vercel/Netlify serverless functions or container on Fly/Render.
