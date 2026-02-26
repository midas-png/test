# Personal Notes App

Full-stack notes application: create, read, update, and delete notes. Includes user registration/login so notes are scoped per user.

- **Backend:** Node.js, Express, Prisma (PostgreSQL), JWT auth (httpOnly cookie), Zod validation
- **Frontend:** Next.js 14 (App Router), React; auth via cookies (`credentials: 'include'`)
- **Deployment:** Docker + docker-compose; optional `docker-compose.dev.yml` for DB-only local dev

## Quick start with Docker

1. Clone the repo and go to the project folder.

2. Create env file (optional; defaults work for local run):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if you want to set `JWT_SECRET` (recommended for production).

3. Run everything:
   ```bash
   docker compose up --build
   ```

4. Open [http://localhost:3000](http://localhost:3000). Sign up, then create notes.

- Frontend: http://localhost:3000  
- Backend API: http://localhost:4000  
- Health: http://localhost:4000/health  

## Run without Docker (local dev)

### Prerequisites

- Node.js 20+
- PostgreSQL 16 (or start only DB: `docker compose -f docker-compose.dev.yml up -d`)

### Backend

```bash
cd backend
cp ../.env.example .env
# Set DATABASE_URL if needed, e.g. postgresql://notes:notes@localhost:5432/notes
npm install
npx prisma migrate deploy
npm run dev
```

API: http://localhost:4000

### Frontend

```bash
cd frontend
npm install
# Optional: create .env.local with NEXT_PUBLIC_API_URL=http://localhost:4000
npm run dev
```

App: http://localhost:3000

## Environment variables

| Variable | Where | Description |
|----------|--------|--------------|
| `DATABASE_URL` | Backend | PostgreSQL connection string |
| `PORT` | Backend | API port (default 4000) |
| `JWT_SECRET` | Backend | Secret for JWT signing (set in production) |
| `FRONTEND_URL` | Backend | Allowed CORS origin (e.g. http://localhost:3000) |
| `NEXT_PUBLIC_API_URL` | Frontend | API base URL (e.g. http://localhost:4000) |

Create `.env` from `.env.example` and fill in values. For Docker, you can rely on defaults in `docker-compose.yml` and only set `JWT_SECRET` in `.env` if you want.

## Scripts

**Backend** (`backend/`):

- `npm run dev` — start API with hot reload
- `npm run build` / `npm start` — production build and run
- `npm run db:generate` — generate Prisma client
- `npm run db:push` — push schema (dev)
- `npm run db:migrate` — run migrations (prod)
- `npm test` — run tests

**Frontend** (`frontend/`):

- `npm run dev` — dev server
- `npm run build` / `npm start` — production

## Optional: what could be improved

With more time: add request rate limiting and refresh tokens for auth; add E2E tests with Playwright; use React Query for caching and optimistic updates on the frontend.
