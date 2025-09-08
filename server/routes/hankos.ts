import { RequestHandler } from "express";

export const getHankos: RequestHandler = async (_req, res) => {
  const base = process.env.NEON_DATA_API_BASE;
  const key = process.env.NEON_DATA_API_KEY;
  if (!base || !key) return res.status(500).json({ ok: false, message: "Missing NEON_DATA_API_BASE or NEON_DATA_API_KEY" });
  try {
    const resp = await fetch(`${base.replace(/\/$/, "")}/v1/table/hankos`, {
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    });
    if (!resp.ok) {
      const text = await resp.text();
      return res.status(resp.status).json({ ok: false, message: text });
    }
    const data = await resp.json();
    const records: any[] = Array.isArray(data) ? data : data?.data || data?.records || [];
    const hankos = records.map((r: any) => ({
      id: r.id ?? r.hanko_id ?? null,
      name: r.name ?? r.hanko_name ?? "",
      owner: r.owner ?? r.user_id ?? r.user ?? "",
      issuedAt: r.issued_at ?? r.created_at ?? null,
      image: r.image ?? r.svg ?? null,
    }));
    res.json({ ok: true, hankos });
  } catch (e: any) {
    res.status(500).json({ ok: false, message: e.message || "Failed to fetch hankos" });
  }
};
