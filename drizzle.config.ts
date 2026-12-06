import { defineConfig } from "drizzle-kit";

// DATABASE_URL is required for drizzle-kit commands (generate/studio) and
// for the app itself. drizzle-kit only reads this file when you actually
// run `npm run db:generate` / `db:studio` — it's fine for DATABASE_URL to
// be unset while just writing schema code.
export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
  strict: true,
  verbose: true,
});
