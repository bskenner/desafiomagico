import { eq } from "drizzle-orm";
import { db } from "./db";
import { cloudSaves, type CloudSave } from "@shared/schema";

// Palavras de animais SEM acento (apenas A-Z) para o "código mágico".
// Fáceis de ler/digitar por pais em qualquer teclado.
const ANIMALS = [
  "GATO", "CACHORRO", "URSO", "LOBO", "SAPO", "PATO", "PEIXE", "CORUJA",
  "RAPOSA", "COELHO", "TIGRE", "LEAO", "ZEBRA", "MACACO", "PANDA", "GIRAFA",
  "CAVALO", "PORCO", "OVELHA", "GALO", "POMBO", "PERU", "GANSO", "CABRA",
  "BURRO", "RATO", "TATU", "LONTRA", "FOCA", "BALEIA", "GOLFINHO", "POLVO",
  "ABELHA", "FORMIGA", "BORBOLETA", "JOANINHA", "ARANHA", "CAMELO", "CANGURU",
  "ELEFANTE",
];

function randomCode(): string {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const digits = Math.floor(1000 + Math.random() * 9000); // 1000-9999
  return `${animal}-${digits}`;
}

export async function getCloudSave(code: string): Promise<CloudSave | undefined> {
  const rows = await db
    .select()
    .from(cloudSaves)
    .where(eq(cloudSaves.code, code))
    .limit(1);
  return rows[0];
}

// Cria um novo save gerando um código único (tenta de novo se houver colisão).
export async function createCloudSave(data: unknown): Promise<CloudSave> {
  for (let i = 0; i < 8; i++) {
    const code = randomCode();
    const rows = await db
      .insert(cloudSaves)
      .values({ code, data, updatedAt: new Date() })
      .onConflictDoNothing()
      .returning();
    if (rows.length > 0) return rows[0];
  }
  throw new Error("Não foi possível gerar um código único.");
}

// Salva usando um código já existente (cria se não existir, atualiza se existir).
export async function upsertCloudSave(
  code: string,
  data: unknown,
): Promise<CloudSave> {
  const rows = await db
    .insert(cloudSaves)
    .values({ code, data, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: cloudSaves.code,
      set: { data, updatedAt: new Date() },
    })
    .returning();
  return rows[0];
}
