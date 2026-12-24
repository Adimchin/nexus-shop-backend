# Nexus Shop — Backend

REST API for **Nexus Shop**, a full-stack e-commerce app with inventory management. The frontend lives in [nexus-shop-frontend](https://github.com/Adimchin/nexus-shop-frontend).

**Live API:** https://nexus-shop-backend-production.up.railway.app
**Live storefront:** https://nexus-shop-frontend.vercel.app/

## Features

- Auth: sign up with email verification, login issuing a JWT, admin authorization
- Products: list with filtering/search/pagination, recent products, admin add/edit/delete
- Categories: list, admin create/delete
- Admin dashboard stats; CORS restricted to the frontend origin

There is intentionally no logout endpoint: the Next.js frontend owns the JWT cookie and clears it on logout. This API only issues and verifies tokens.

## Tech stack

Node.js, Express 5, TypeScript, Postgres (`pg`, SQL migrations in `src/db/migrations`), JWT, bcrypt, Resend for verification emails.

## API

Base path `/api/v1` — routes for auth, products, categories and dashboard stats. Authenticated requests send `Authorization: Bearer <token>`. `GET /` is a health check.

## Run locally

You need a Postgres database. Run the SQL files in `src/db/migrations` in order, skipping `0001` if your host already created the database and `0005` if `products.image` already exists.

```bash
git clone https://github.com/Adimchin/nexus-shop-backend.git
cd nexus-shop-backend
npm install
cp .env.example .env
npm run dev
```

Environment variables (`.env`):

- `DATABASE_DEV_URL` — Postgres connection string used locally
- `DATABASE_PROD_URL` — Postgres connection string used when `NODE_ENV=production`
- `JWT_SECRET` — secret for signing JWTs
- `RESEND_API_KEY` — Resend key for verification emails
- `CLIENT_URL` — frontend origin allowed by CORS, defaults to `http://localhost:3000`
- `PORT` — defaults to `5001`; most hosts inject this

Production: `npm run build` then `npm start`.

## Deployment

API on Railway, Postgres on Neon, frontend on Vercel. Set `DATABASE_PROD_URL`, `JWT_SECRET`, `RESEND_API_KEY`, `NODE_ENV=production` and `CLIENT_URL` on the host, and point the frontend's `NEXT_PUBLIC_API_URL` at this API.

## Author

Built by [Adimchin](https://github.com/Adimchin).
