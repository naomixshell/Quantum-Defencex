import { Pool } from "pg";
import fs from "fs";
import path from "path";

const connectionString = process.env.NEON_DATABASE_URL || process.env.DATABASE_URL || "";

export const pool = new Pool({ connectionString, max: 10, ssl: connectionString.includes("sslmode=") ? undefined : { rejectUnauthorized: false } });

export async function ensureSchema() {
  const sqlPath = path.resolve("server/db/schema.sql");
  if (!fs.existsSync(sqlPath)) return;
  const sql = fs.readFileSync(sqlPath, "utf8");
  await pool.query(sql);
}

export async function query<T = any>(text: string, params?: any[]): Promise<{ rows: T[] }> {
  return pool.query(text, params);
}
