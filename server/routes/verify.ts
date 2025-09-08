import { RequestHandler } from "express";
import { z } from "zod";
import { submitVerification } from "../services/verification";

export const postVerify: RequestHandler = async (req, res) => {
  const body = z.object({ base64: z.string().min(1) }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ ok: false, error: body.error.flatten() });
  const result = await submitVerification(body.data.base64);
  res.json({ ok: true, result });
};
