import { RequestHandler } from "express";
import { z } from "zod";
import { saveBase64Document } from "../services/vault";
import { query } from "../db/client";

export const postVaultUpload: RequestHandler = async (req, res) => {
  const body = z.object({ filename: z.string().min(1), base64: z.string().min(1), userId: z.string().uuid().optional() }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ ok: false, error: body.error.flatten() });
  const saved = await saveBase64Document(body.data.base64.split(",").pop()!, body.data.filename);
  await query("INSERT INTO vault_docs (user_id, filename, mime_type, storage_path) VALUES ($1,$2,$3,$4)", [body.data.userId ?? null, body.data.filename, "application/octet-stream", saved.filePath]).catch(() => {});
  res.json({ ok: true, id: saved.id });
};
