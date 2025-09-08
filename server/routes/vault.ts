import { RequestHandler } from "express";

export const handleVault: RequestHandler = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method Not Allowed" });
  }

  const required = process.env.VAULT_PASSPHRASE;
  if (!required) {
    return res.status(500).json({ ok: false, message: "Server not configured: set VAULT_PASSPHRASE." });
  }

  const { secret } = req.body ?? {};
  if (typeof secret !== "string" || secret.length < 1) {
    return res.status(400).json({ ok: false, message: "Invalid passphrase." });
  }

  if (secret !== required) {
    return res.status(403).json({ ok: false, message: "Incorrect passphrase." });
  }

  return res.status(200).json({ ok: true, message: "Access granted." });
};
