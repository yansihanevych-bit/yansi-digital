import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

// A single pooled connection, reused across hot-reloads in dev and across
// invocations in a long-running Node server (see README's deployment
// story — this project runs as one Node process, not one-function-per-
// request, so a module-level pool is the right lifetime for it). On
// Vercel's serverless functions this same pattern still works because
// each function instance keeps its own pool for its (short) lifetime —
// if this ever moves to a very high-concurrency serverless deployment,
// swap `pg.Pool` for `@vercel/postgres` or `@neondatabase/serverless`,
// which are built for that connection model; the `db` export and every
// call site stay the same either way since they only use the Drizzle API.
declare global {
  var __pgPool: Pool | undefined;
}

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and fill in a real Postgres connection string (e.g. from Vercel Storage → Postgres) before running anything that touches the database.",
    );
  }
  return new Pool({
    connectionString,
    // Vercel Postgres / Neon require TLS; rejectUnauthorized stays true
    // (the default) — we don't disable certificate verification.
    ssl: connectionString.includes("sslmode=disable") ? false : { rejectUnauthorized: true },
  });
}

// Lazily constructed. This module is imported by src/lib/auth.ts, which in
// turn is imported by the /api/auth/[...nextauth] route handler — and
// Next.js's build step ("Collecting page data") imports every route
// handler module just to read its exported HTTP methods, even for a route
// that is 100% dynamic and never runs any code at build time. If the pool
// (and its DATABASE_URL check) ran at module-eval time, that build-time
// import alone would throw and fail the whole build whenever DATABASE_URL
// isn't present in the build environment — which is exactly what happened
// the first time this shipped. Deferring both the Pool and the drizzle()
// wrapper behind a Proxy means nothing runs until a request handler
// actually touches the database, so `DATABASE_URL` only needs to exist at
// runtime, not at build time.
function getPool(): Pool {
  if (!globalThis.__pgPool) {
    globalThis.__pgPool = createPool();
  }
  return globalThis.__pgPool;
}

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | undefined;
function getDb() {
  if (!dbInstance) {
    dbInstance = drizzle(getPool(), { schema });
  }
  return dbInstance;
}

export const db = new Proxy({} as ReturnType<typeof drizzle<typeof schema>>, {
  get(_target, prop, receiver) {
    return Reflect.get(getDb() as object, prop, receiver);
  },
});
