import { RequestHandler } from "express";
import { z } from "zod";
import { generateHankoSVG, registerHanko } from "../services/hanko";
import { signJWT } from "../utils/jwt";
import { query } from "../db/client";

export const postGenerate: RequestHandler = async (req, res) => {
  const body = z.object({ name: z.string().min(1) }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ ok: false, error: body.error.flatten() });
  const { svg, hash } = generateHankoSVG(body.data.name);
  await query("INSERT INTO hankos (name, svg, hash, registered) VALUES ($1,$2,$3,false)", [body.data.name, svg, hash]).catch(() => {});
  res.json({ ok: true, svg, hash });
};

export const postRegister: RequestHandler = async (req, res) => {
  const body = z.object({ svg: z.string().min(1), publicKeyPem: z.string().min(1) }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ ok: false, error: body.error.flatten() });
  const receipt = await registerHanko(body.data.svg, body.data.publicKeyPem);
  const jwt = signJWT({ sub: "hanko.register", receipt: receipt.receipt }, { expiresInSec: 300 });
  res.json({ ok: true, receipt, jwt });
};
