# Nexus Shop — Backend

REST API for **Nexus Shop**, a full-stack e-commerce app with inventory management. The frontend lives in [nexus-shop-frontend](https://github.com/Adimchin/nexus-shop-frontend).

**Live API:** https://nexus-shop-backend-production.up.railway.app  
**Live storefront:** https://nexus-shop-frontend.vercel.app/

## Features

- Auth: sign up with email verification (hashed codes, expiry, resend), login issuing a JWT, admin authorization middleware
- Products: list with filtering/search/pagination, recent products, admin add/edit/delete
- Categories: list, admin create/delete
- Admin dashboard stats
- CORS restricted to the frontend origin, with credentials

There is intentionally **no logout endpoint**: the frontend (Next.js) owns the JWT cookie and clears it on logout, so the backend has no cookie to clear. The backend only issues and verifies tokens.

## Tech stack

- Node.js + Express 5 + TypeScript
- Postgres (via `pg`), SQL migrations in `src/db/migrations`
- JWT (`jsonwebtoken`), bcrypt password hashing
- Resend for verification emails
- Zod (installed; backend request validation is being added step by step)

## Getting started

```bash
git clone https://github.com/Adimchin/nexus-shop-backend.git
cd nexus-shop-backend
npm install
cp .env.example .env   # fill in the values below
npm run dev
```

The API listens on http://localhost:5001 (or `$PORT`). `GET /` is a health check.

You need a Postgres database: create one, set `DATABASE_DEV_URL` (see below), and run the SQL files in `src/db/migrations` in order. Skip `0001_create_database.sql` if your host already created the database, and skip `0005_rename_column.sql` if `products.image` already exists (it does in the current `0002`). Seed scripts are in `src/db/seeds`.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_DEV_URL` | Yes (local) | Postgres connection string used when `NODE_ENV` is not `production` |
| `DATABASE_PROD_URL` | Yes (production) | Postgres connection string used when `NODE_ENV=production` (e.g. Neon pooled connection string) |
| `JWT_SECRET` | Yes | Secret for signing JWTs — long random string in production |
| `RESEND_API_KEY` | Yes | Resend API key for verification emails |
| `CLIENT_URL` | In production | Frontend origin allowed by CORS. Defaults to `http://localhost:3000` |
| `PORT` | No | Port to listen on. Defaults to `5001`; most hosts inject this |
| `NODE_ENV` | In production | Set to `production` when deployed |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start with tsx in watch mode |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server (`node dist/server.js`) |

## API overview

Base path: `/api/v1`

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/signup` | — | Create account, sends verification code |
| POST | `/auth/resend` | — | Resend verification code |
| POST | `/auth/verify` | — | Verify email code |
| POST | `/auth/login` | — | Login, returns JWT |
| GET | `/auth/user` | User | Current user |
| GET | `/auth/user/admin` | Admin | Current admin user |
| GET | `/products` | — | List products (filter/search/paginate) |
| GET | `/products/recent` | — | Recent products |
| GET | `/products/:id` | Admin | Single product |
| POST | `/products/add` | Admin | Add product |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |
| GET | `/categories` | — | List categories |
| POST | `/categories` | Admin | Create category |
| DELETE | `/categories/:category` | Admin | Delete category |
| GET | `/dashboard/stats` | Admin | Dashboard statistics |

Authenticated requests send `Authorization: Bearer <token>`.

## Project structure

```
src/
  server.ts       App setup, CORS, route mounting
  routes/         Route definitions per resource
  controllers/    Request handlers
  middlewares/    Auth (JWT verify) and authorization (admin) middleware
  db/             Postgres pool, queries, migrations, seeds
  utils/          Token generation and helpers
```

## Deployment

Live deployment: API on **Railway** (https://nexus-shop-backend-production.up.railway.app), Postgres on **Neon**, frontend on Vercel.

To deploy your own copy on Railway, Render, Fly.io, or any Node host:

1. Provision Postgres (e.g. Neon) and run the migrations in `src/db/migrations` in order, skipping `0001` if the database already exists and `0005` if `products.image` already exists
2. Build command: `npm install && npm run build`, start command: `npm start`
3. Set `DATABASE_PROD_URL`, `JWT_SECRET`, `RESEND_API_KEY`, `NODE_ENV=production`, and `CLIENT_URL` to the deployed frontend origin
4. Point the frontend's `NEXT_PUBLIC_API_URL` at this API's public URL

## Status / roadmap

- [x] Auth with email verification, products, categories, dashboard stats
- [ ] Backend request validation (in progress, added step by step)
- [ ] Cart routes and checkout (schema in progress)

## Author

Built by [Clifford (Adimchin)](https://github.com/Adimchin).
