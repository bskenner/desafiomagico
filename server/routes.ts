
import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { createCloudSave, getCloudSave, upsertCloudSave } from "./cloudSave";

// Chaves de localStorage que, juntas, formam TODO o progresso do jogo.
const SAVE_KEYS = [
  "magos-animais-settings",
  "character-store",
  "spells-store",
  "animal-wizards-game",
  "game-resources",
  "animal-wizard-achievements",
  "magos-animais-learning",
  "magos-animais-potions",
] as const;

const CODE_RE = /^[A-Z]+-\d{4}$/;

const saveBodySchema = z.object({
  code: z
    .string()
    .trim()
    .transform((s) => s.toUpperCase())
    .refine((s) => CODE_RE.test(s), "Código inválido")
    .optional(),
  data: z.record(z.string(), z.any()).refine((d) => {
    const keys = Object.keys(d);
    return (
      keys.length > 0 &&
      keys.every((k) => (SAVE_KEYS as readonly string[]).includes(k))
    );
  }, "Dados de progresso inválidos"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/user/:username', async (req, res) => {
    const user = await storage.getUserByUsername(req.params.username);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  });

  // Salvar progresso na nuvem (código mágico, sem login).
  // O middleware global de erro relança o erro, então tratamos tudo aqui.
  app.post('/api/cloud/save', async (req, res) => {
    try {
      const parsed = saveBodySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Dados inválidos" });
        return;
      }
      const { code, data } = parsed.data;
      const saved = code
        ? await upsertCloudSave(code, data)
        : await createCloudSave(data);
      res.json({ code: saved.code, updatedAt: saved.updatedAt });
    } catch (err) {
      console.error("Erro ao salvar na nuvem:", err);
      res.status(500).json({ error: "Erro ao salvar na nuvem" });
    }
  });

  // Carregar progresso pelo código mágico.
  app.get('/api/cloud/save/:code', async (req, res) => {
    try {
      const code = String(req.params.code || "").trim().toUpperCase();
      if (!CODE_RE.test(code)) {
        res.status(400).json({ error: "Código inválido" });
        return;
      }
      const save = await getCloudSave(code);
      if (!save) {
        res.status(404).json({ error: "Código não encontrado" });
        return;
      }
      res.json({ code: save.code, data: save.data, updatedAt: save.updatedAt });
    } catch (err) {
      console.error("Erro ao carregar da nuvem:", err);
      res.status(500).json({ error: "Erro ao carregar da nuvem" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
