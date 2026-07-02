import { createClient, type Client } from "@libsql/client";

/**
 * Database client (libSQL — SQLite compatible).
 *
 * - Local dev: falls back to a local SQLite file (portfolio.db) so no setup is needed.
 * - Production (Vercel): set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN to a hosted
 *   Turso database. Plain file SQLite does NOT persist on Vercel's serverless
 *   filesystem, so a hosted libSQL/Turso URL is required in production.
 */

let client: Client | null = null;
let initialized = false;

function getClient(): Client {
  if (client) return client;

  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (url) {
    client = createClient({ url, authToken });
  } else {
    // Local development fallback — a SQLite file in the project root.
    client = createClient({ url: "file:portfolio.db" });
  }

  return client;
}

/** Lazily create tables on first access. */
async function ensureSchema(db: Client) {
  if (initialized) return;

  await db.batch(
    [
      `CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        avatar TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS visits (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        count INTEGER NOT NULL DEFAULT 0
      )`,
      `INSERT OR IGNORE INTO visits (id, count) VALUES (1, 0)`,
    ],
    "write"
  );

  initialized = true;
}

export async function db(): Promise<Client> {
  const c = getClient();
  await ensureSchema(c);
  return c;
}
