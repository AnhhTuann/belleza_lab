import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

export const pool = new Pool({
  connectionString,
  max: Number(process.env.DB_POOL_SIZE) || (process.env.VERCEL === "1" ? 2 : 5),
  idleTimeoutMillis: 5000,
  connectionTimeoutMillis: 10000,
});
