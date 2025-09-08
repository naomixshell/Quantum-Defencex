import { RequestHandler } from "express";

export const getUsers: RequestHandler = async (_req, res) => {
  const base = process.env.NEON_DATA_API_BASE; // e.g., https://<your-neon-db>.neon.tech
  const key = process.env.NEON_DATA_API_KEY;   // Neon Data API key
  if (!base || !key) {
    return res.status(500).json({ ok: false, message: "Missing NEON_DATA_API_BASE or NEON_DATA_API_KEY" });
  }
  try {
    const resp = await fetch(`${base.replace(/\/$/, "")}/v1/table/users`, {
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
    });
    if (!resp.ok) {
      const text = await resp.text();
      return res.status(resp.status).json({ ok: false, message: text });
    }
    const data = await resp.json();
    const records: any[] = Array.isArray(data) ? data : data?.data || data?.records || [];
    const users = records.map((r: any) => ({
      id: r.id ?? r.user_id ?? r.uuid ?? null,
      name: r.name ?? r.full_name ?? r.username ?? "Unknown",
      email: r.email ?? r.mail ?? "",
      status: r.verification_status ?? r.status ?? "unknown",
    }));
    res.json({ ok: true, users });
  } catch (e: any) {
    res.status(500).json({ ok: false, message: e.message || "Failed to fetch users" });
  }
};
