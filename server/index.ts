import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleVault } from "./routes/vault";
import { postGenerate, postRegister } from "./routes/hanko";
import { postVaultUpload } from "./routes/vault-upload";
import { postVerify } from "./routes/verify";
import { getAnalytics } from "./routes/analytics";
import { postPayment } from "./routes/payment";
import { ensureSchema } from "./db/client";
import { getUsers } from "./routes/users";
import { getHankos } from "./routes/hankos";
import { requireStackAuth } from "./utils/stack-auth";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
  app.post("/api/vault", handleVault);

  // QuantumDefence backend endpoints
  app.post("/api/hanko/generate", postGenerate);
  app.post("/api/hanko/register", postRegister);
  app.post("/api/vault/upload", postVaultUpload);
  app.post("/api/verify", postVerify);
  app.get("/api/analytics", getAnalytics);
  app.post("/api/payment", postPayment);
  app.get("/api/users", getUsers);
  app.get("/api/hankos", requireStackAuth, getHankos);

  // Ensure DB schema on boot
  ensureSchema().catch(() => {});

  return app;
}
