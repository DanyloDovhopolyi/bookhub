<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

`bookhub` is a Next.js 16 (App Router) + Prisma 7 app backed by PostgreSQL. Standard commands live in `package.json` (`dev`, `build`, `start`, `lint`); Prisma commands use `npx prisma ...` (config in `prisma.config.ts`).

Services:
- Next.js dev server: `npm run dev` (serves on port 3000). This is the app.
- PostgreSQL: required for anything DB-backed (the `Book` model).

Non-obvious caveats:
- Postgres is NOT managed by systemd here. Start it with `sudo pg_ctlcluster 16 main start` (it is not auto-started on VM boot).
- DB connection is configured in `.env` (gitignored, so not in the repo but persisted in the VM snapshot): role/db are both `bookhub` / password `bookhub` on `127.0.0.1:5432`. Both `DATABASE_URL` and `DIRECT_URL` are set. If `.env` is missing, recreate it with those two vars and run `npx prisma migrate deploy`.
- Prisma CLI (`generate`, `migrate`, `studio`) reads its datasource URL from `prisma.config.ts` (`DIRECT_URL ?? DATABASE_URL`). The schema's `datasource` block has NO `url`, which is expected for Prisma 7.
- Runtime Prisma client gotcha: Prisma 7 uses engine type `client`, so `new PrismaClient()` throws unless you pass a driver adapter (e.g. `@prisma/adapter-pg`) or `accelerateUrl`. This scaffold has no adapter installed yet, so there is no working runtime DB access until one is wired up — add `@prisma/adapter-pg` + `pg` when building DB-backed pages/routes.
- After editing `prisma/schema.prisma`, run `npx prisma migrate dev` (needs Postgres running + `.env`).
- No test framework is configured (no `test` script). End-to-end verification is manual (dev server + Postgres).
