import { apiRequest } from "./queryClient";

// Todas as chaves de localStorage que, juntas, formam o progresso completo.
export const SAVE_KEYS = [
  "magos-animais-settings",
  "character-store",
  "spells-store",
  "animal-wizards-game",
  "game-resources",
  "animal-wizard-achievements",
  "magos-animais-learning",
  "magos-animais-potions",
] as const;

// Onde guardamos, localmente, o código deste aparelho.
const CLOUD_CODE_KEY = "magos-animais-cloud-code";

export const CODE_RE = /^[A-Z]+-\d{4}$/;

export function getSavedCode(): string | null {
  try {
    return localStorage.getItem(CLOUD_CODE_KEY);
  } catch {
    return null;
  }
}

// Lê o "envelope" de cada store (o objeto {state, version}) SEM alterar nada,
// para conseguirmos restaurar exatamente igual depois.
function collectSaveData(): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  for (const key of SAVE_KEYS) {
    const raw = localStorage.getItem(key);
    if (raw != null) {
      try {
        data[key] = JSON.parse(raw);
      } catch {
        // Ignora chaves corrompidas.
      }
    }
  }
  return data;
}

// Grava de volta cada envelope EXATAMENTE como veio. Remove as chaves que não
// existiam no save, para não sobrar progresso antigo neste aparelho.
function applySaveData(data: Record<string, unknown>): void {
  for (const key of SAVE_KEYS) {
    const value = data[key];
    if (value != null) {
      localStorage.setItem(key, JSON.stringify(value));
    } else {
      localStorage.removeItem(key);
    }
  }
}

// Salva o progresso na nuvem. Reaproveita o código deste aparelho, se já houver.
export async function saveToCloud(): Promise<string> {
  // Só reaproveita o código local se ele for válido; senão gera um novo.
  const stored = getSavedCode();
  const existing = stored && CODE_RE.test(stored) ? stored : undefined;
  const data = collectSaveData();
  if (Object.keys(data).length === 0) {
    throw new Error("Não há progresso para salvar ainda.");
  }
  const res = await apiRequest("POST", "/api/cloud/save", {
    code: existing,
    data,
  });
  const json = (await res.json()) as { code: string };
  try {
    localStorage.setItem(CLOUD_CODE_KEY, json.code);
  } catch {
    // Sem problema se não der para guardar o código localmente.
  }
  return json.code;
}

// Carrega o progresso de um código e recarrega a página para os stores
// reidratarem a partir do localStorage.
export async function loadFromCloud(code: string): Promise<void> {
  const clean = code.trim().toUpperCase();
  const res = await apiRequest(
    "GET",
    `/api/cloud/save/${encodeURIComponent(clean)}`,
  );
  const json = (await res.json()) as {
    code: string;
    data: Record<string, unknown>;
  };
  applySaveData(json.data);
  try {
    localStorage.setItem(CLOUD_CODE_KEY, json.code);
  } catch {
    // ignore
  }
  window.location.reload();
}
