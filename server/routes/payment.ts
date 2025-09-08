import { RequestHandler } from "express";
import { z } from "zod";

const schema = z.object({
  amountCents: z.number().int().min(1),
  currency: z.string().default("JPY"),
  provider: z.enum(["stripe", "paypay", "bank"]),
  metadata: z.record(z.any()).optional(),
});

export const postPayment: RequestHandler = async (req, res) => {
  const body = schema.safeParse(req.body);
  if (!body.success) return res.status(400).json({ ok: false, error: body.error.flatten() });
  // Enqueue payment processing job (stub)
  setTimeout(() => {}, 0);
  res.json({ ok: true, status: "queued" });
};
