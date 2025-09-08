import { RequestHandler } from "express";
import { query } from "../db/client";

export const getAnalytics: RequestHandler = async (_req, res) => {
  try {
    const [{ rows: users }, { rows: docs }, { rows: verifs }] = await Promise.all([
      query("SELECT COUNT(*)::int AS c FROM users"),
      query("SELECT COUNT(*)::int AS c FROM vault_docs"),
      query("SELECT COUNT(*)::int AS c FROM verifications"),
    ]);
    res.json({ ok: true, metrics: { users: users[0]?.c ?? 0, documents: docs[0]?.c ?? 0, verifications: verifs[0]?.c ?? 0 } });
  } catch (e) {
    res.json({ ok: true, metrics: { users: 0, documents: 0, verifications: 0 } });
  }
};
