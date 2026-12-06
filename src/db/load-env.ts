// Standalone scripts run via `tsx` (migrate.ts, bootstrap.ts) don't get
// Next.js's automatic .env loading, so they load it themselves here.
// .env.local takes precedence (matches Next.js's own convention) but
// falls back to .env for CI/deploy environments that set one file only.
// Neither call throws if the file is missing — real values may simply be
// set in the process environment already (Vercel env vars, CI secrets).
import { config } from "dotenv";

config({ path: ".env.local" });
config({ path: ".env" });
