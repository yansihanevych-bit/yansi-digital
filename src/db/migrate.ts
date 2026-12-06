// Applies every migration under src/db/migrations/ that hasn't run yet
// against DATABASE_URL. Run `npm run db:generate` first whenever
// src/db/schema.ts changes, to turn the schema diff into a new SQL
// migration file — this script only applies what's already generated.
import "./load-env";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error(
      "DATABASE_URL is not set. Copy .env.example to .env.local (or export it in your shell) with a real Postgres connection string first.",
    );
    process.exit(1);
  }

  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes("sslmode=disable") ? false : { rejectUnauthorized: true },
  });
  const db = drizzle(pool);

  console.log("Applying migrations from src/db/migrations ...");
  await migrate(db, { migrationsFolder: "./src/db/migrations" });
  console.log("Migrations applied.");

  await pool.end();
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
